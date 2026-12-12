import { useEffect, useRef, useState } from 'react';
import { Bot, Send, Trash2, X } from 'lucide-react';
import type { Lang } from '../types/bharat';
import { answerFromLocalStudyKnowledge } from '../utils/localStudyHelper';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface AiAssistantWidgetProps {
  lang: Lang;
  pageTitle?: string;
  quizTitle?: string;
}

const STARTER_PROMPTS: Record<Lang, string[]> = {
  en: [
    'Where is the Taj Mahal and why are its minarets tilted?',
    'Give me a memory trick for India’s 28 states & capitals',
    'Tell me about India’s 8 classical dance forms',
  ],
  hi: [
    'ताजमहल कहाँ स्थित है और इसकी मीनारें क्यों झुकी हैं?',
    'भारत के 28 राज्यों और राजधानियों को याद रखने की ट्रिक बताएं',
    'भारत के 8 शास्त्रीय नृत्यों के बारे में बताएं',
  ],
};

export function AiAssistantWidget({ lang, pageTitle, quizTitle }: AiAssistantWidgetProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const listEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open, loading]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setErrorMsg(null);
    setLoading(true);

    try {
      // Probe /api/health cleanly so static hosts (returning HTML) or keyless environments
      // use the curated local study assistant without triggering 404/503 network console errors.
      const healthRes = await fetch('/api/health', {
        headers: { Accept: 'application/json' },
      });
      const healthType = healthRes.headers.get('content-type') || '';
      const healthText = await healthRes.text();
      let hasLiveGemini = false;
      if (healthRes.ok && !healthType.includes('text/html') && !healthText.trim().startsWith('<')) {
        try {
          const parsed = JSON.parse(healthText) as { hasGeminiKey?: boolean };
          hasLiveGemini = parsed.hasGeminiKey === true;
        } catch {
          hasLiveGemini = false;
        }
      }

      if (!hasLiveGemini) {
        const localReply = answerFromLocalStudyKnowledge(trimmed, lang, {
          pageTitle,
          quizTitle,
        });
        setMessages((prev) => [
          ...prev,
          {
            id: `m-${Date.now()}`,
            role: 'model',
            text: localReply,
          },
        ]);
        return;
      }

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lang,
          context: {
            pageTitle,
            quizTitle,
          },
          messages: nextHistory.map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const rawBody = await response.text();
      const trimmedBody = rawBody.trim();
      const looksLikeHtml =
        trimmedBody.startsWith('<!') ||
        trimmedBody.startsWith('<html') ||
        contentType.includes('text/html');

      let data: { reply?: string; error?: string } | null = null;
      if (!looksLikeHtml && trimmedBody.length > 0) {
        try {
          data = JSON.parse(trimmedBody) as { reply?: string; error?: string };
        } catch {
          data = null;
        }
      }

      if (response.ok && data?.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `m-${Date.now()}`,
            role: 'model',
            text: data.reply!,
          },
        ]);
        return;
      }

      if (looksLikeHtml || response.status === 503 || response.status === 404 || !data) {
        const localReply = answerFromLocalStudyKnowledge(trimmed, lang, {
          pageTitle,
          quizTitle,
        });
        setMessages((prev) => [
          ...prev,
          {
            id: `m-${Date.now()}`,
            role: 'model',
            text: localReply,
          },
        ]);
        return;
      }

      throw new Error(
        data.error ||
          (lang === 'hi'
            ? 'उत्तर प्राप्त करने में त्रुटि हुई।'
            : 'Could not get a response right now.'),
      );
    } catch (err: unknown) {
      if (err instanceof TypeError) {
        const localReply = answerFromLocalStudyKnowledge(trimmed, lang, {
          pageTitle,
          quizTitle,
        });
        setMessages((prev) => [
          ...prev,
          {
            id: `m-${Date.now()}`,
            role: 'model',
            text: localReply,
          },
        ]);
      } else {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : lang === 'hi'
              ? 'कनेक्शन में समस्या आई।'
              : 'Failed to reach assistant.',
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const title = lang === 'hi' ? 'भारत मित्र · AI अध्ययन सहायक' : 'Bharat Mitra · AI Study Helper';
  const welcomeText =
    lang === 'hi'
      ? 'नमस्ते! मैं भारत मित्र हूँ। भारतीय राज्यों, स्मारकों, इतिहास, व्यंजनों या किसी भी क्विज़ संकेत के बारे में पूछें।'
      : 'Namaste! I am Bharat Mitra. Ask for quiz hints, state capital tricks, monument history, or Indian cuisine facts.';

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {open ? (
        <section
          aria-label={title}
          className="flex h-[460px] max-h-[78vh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-indigo-200 bg-white shadow-2xl sm:w-[380px]"
        >
          {/* Colorful Gradient Header */}
          <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-[#0F2347] via-[#1E3A8A] to-[#D96B12] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15">
                <Bot className="h-4 w-4 text-amber-300" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-sm font-bold">{title}</h2>
                {(quizTitle || pageTitle) ? (
                  <p className="truncate text-[11px] text-amber-100">
                    {quizTitle || pageTitle}
                  </p>
                ) : null}
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    setMessages([]);
                    setErrorMsg(null);
                  }}
                  aria-label={lang === 'hi' ? 'चैट साफ करें' : 'Clear chat'}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/80 hover:bg-white/15 hover:text-white"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={lang === 'hi' ? 'सहायक बंद करें' : 'Close assistant'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/85 hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#FAFAF8] p-4">
            <div className="rounded-xl border border-indigo-100 bg-white p-3 text-xs leading-relaxed text-[#0F2347] shadow-xs">
              {welcomeText}
            </div>

            {messages.length === 0 ? (
              <div className="space-y-2 pt-1">
                <p className="text-[11px] font-semibold text-slate-500">
                  {lang === 'hi' ? 'सुझाए गए प्रश्न:' : 'Try asking:'}
                </p>
                <div className="flex flex-col gap-1.5">
                  {STARTER_PROMPTS[lang].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="rounded-lg border border-amber-200 bg-[#FFF7ED] px-3 py-2 text-left text-xs font-medium text-[#7C2D12] transition-colors hover:border-[#D96B12] hover:bg-amber-100/70"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-br from-[#0F2347] to-[#1E3A8A] text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-800 shadow-xs'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading ? (
              <div className="flex justify-start">
                <div className="rounded-xl border border-amber-200 bg-[#FFF7ED] px-3.5 py-2 text-xs font-medium text-[#B85408]">
                  {lang === 'hi' ? 'सोच रहा हूँ...' : 'Thinking...'}
                </div>
              </div>
            ) : null}

            {errorMsg ? (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-900"
              >
                {errorMsg}
              </div>
            ) : null}

            <div ref={listEndRef} />
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
          >
            <label htmlFor="bharat-ai-input" className="sr-only">
              {lang === 'hi' ? 'अपना प्रश्न लिखें' : 'Ask a question'}
            </label>
            <input
              id="bharat-ai-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === 'hi' ? 'भारत या क्विज़ के बारे में पूछें...' : 'Ask about India or a quiz hint...'
              }
              className="flex-1 rounded-lg border border-slate-300 bg-[#FAFAF8] px-3 py-2 text-xs text-[#0F2347] placeholder:text-slate-400 focus:border-[#D96B12] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label={lang === 'hi' ? 'भेजें' : 'Send'}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D96B12] text-white transition-colors hover:bg-[#B85408] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={title}
          className="btn-3d-navy inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-semibold text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B12]"
        >
          <Bot className="h-4 w-4 text-amber-300" aria-hidden="true" />
          <span>{lang === 'hi' ? 'AI अध्ययन सहायक' : 'AI Study Helper'}</span>
        </button>
      )}
    </div>
  );
}
