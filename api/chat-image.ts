import { generateChatPosterSvg } from '../src/utils/chatVisualGenerator.ts';

interface ServerlessReq {
  query?: Record<string, string | string[] | undefined>;
}

interface ServerlessRes {
  status: (code: number) => ServerlessRes;
  send: (body: string) => void;
  setHeader: (name: string, value: string) => void;
}

export default function handler(req: ServerlessReq, res: ServerlessRes) {
  const promptParam = req.query?.prompt;
  const langParam = req.query?.lang;
  const seedParam = req.query?.v;

  const rawPrompt = typeof promptParam === 'string' ? promptParam : 'Incredible India';
  const lang: 'en' | 'hi' = langParam === 'hi' ? 'hi' : 'en';
  const seed = typeof seedParam === 'string' ? seedParam : undefined;

  const svg = generateChatPosterSvg(rawPrompt, lang, seed);
  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.status(200).send(svg);
}
