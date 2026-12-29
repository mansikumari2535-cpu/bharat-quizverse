import {
  generateIndependentWebChatReply,
  type ChatTurn,
} from '../src/utils/webSearchChatbot.ts';

interface ServerlessReq {
  method?: string;
  body?: unknown;
}

interface ServerlessRes {
  status: (code: number) => ServerlessRes;
  json: (payload: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: () => void;
}

export default async function handler(req: ServerlessReq, res: ServerlessRes) {
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const rawBody =
    typeof req.body === 'string'
      ? (() => {
          try {
            return JSON.parse(req.body) as Record<string, unknown>;
          } catch {
            return {};
          }
        })()
      : ((req.body ?? {}) as Record<string, unknown>);

  const lang: 'en' | 'hi' = rawBody.lang === 'hi' ? 'hi' : 'en';
  const rawMessages = rawBody.messages;

  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    res.status(400).json({
      error: lang === 'hi' ? 'कृपया अपना प्रश्न या संदेश लिखें।' : 'Please provide at least one message.',
    });
    return;
  }

  const sanitizedMessages: ChatTurn[] = rawMessages
    .filter(
      (m): m is ChatTurn =>
        Boolean(m) &&
        typeof m === 'object' &&
        ((m as ChatTurn).role === 'user' || (m as ChatTurn).role === 'model') &&
        typeof (m as ChatTurn).text === 'string' &&
        (m as ChatTurn).text.trim().length > 0,
    )
    .slice(-12)
    .map((m) => ({
      role: m.role,
      text: m.text.trim().slice(0, 1500),
    }));

  if (
    sanitizedMessages.length === 0 ||
    sanitizedMessages[sanitizedMessages.length - 1].role !== 'user'
  ) {
    res.status(400).json({
      error:
        lang === 'hi'
          ? 'अंतिम संदेश उपयोगकर्ता की ओर से होना चाहिए।'
          : 'The latest message must be a non-empty user prompt.',
    });
    return;
  }

  const rawContext = (rawBody.context ?? {}) as Record<string, unknown>;
  const cleanContext = {
    pageTitle: typeof rawContext.pageTitle === 'string' ? rawContext.pageTitle.slice(0, 120) : undefined,
    quizTitle: typeof rawContext.quizTitle === 'string' ? rawContext.quizTitle.slice(0, 120) : undefined,
    topic: typeof rawContext.topic === 'string' ? rawContext.topic.slice(0, 120) : undefined,
  };

  try {
    const result = await generateIndependentWebChatReply(
      sanitizedMessages,
      lang,
      cleanContext,
      {
        forceImage: rawBody.forceImage === true,
        clientMode: false,
      },
    );
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.status(200).json(result);
  } catch {
    res.status(500).json({
      error:
        lang === 'hi'
          ? 'वेब खोज उत्तर तैयार करने में समस्या आई। कृपया पुनः प्रयास करें।'
          : 'Could not complete the web search response. Please try again.',
    });
  }
}
