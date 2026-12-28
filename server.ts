import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { GoogleGenAI } from '@google/genai';
import { generateOgImageSvg } from './src/utils/ogImage.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

interface ChatRequestBody {
  messages?: unknown;
  lang?: unknown;
  stream?: unknown;
  context?: {
    pageTitle?: unknown;
    quizTitle?: unknown;
    topic?: unknown;
  };
}

function getConfiguredApiKey(): string | null {
  const key =
    process.env.GEMINI_API_KEY?.trim() ||
    process.env.GOOGLE_API_KEY?.trim() ||
    process.env.API_KEY?.trim();
  return key || null;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = getConfiguredApiKey();
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function extractErrorStatus(err: unknown): number {
  const status = (err as { status?: unknown; code?: unknown })?.status;
  if (typeof status === 'number' && status >= 400 && status < 600) {
    return status;
  }
  const msg = err instanceof Error ? err.message : '';
  if (/PERMISSION_DENIED|403/.test(msg)) return 403;
  if (/API_KEY_INVALID|INVALID_ARGUMENT|400/.test(msg)) return 400;
  if (/RESOURCE_EXHAUSTED|429/.test(msg)) return 429;
  if (/NOT_FOUND|404/.test(msg)) return 404;
  return 500;
}

function mapGeminiErrorMessage(err: unknown, lang: 'en' | 'hi'): string {
  const status = extractErrorStatus(err);
  const raw = err instanceof Error ? err.message : '';

  if (status === 400 || status === 403 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(raw)) {
    return lang === 'hi'
      ? 'Gemini चैटबॉट सेवा अभी अनुपलब्ध है। कृपया थोड़ी देर बाद पुनः प्रयास करें।'
      : 'Gemini Chatbot service is currently unavailable. Please try again later.';
  }
  if (status === 429 || /RESOURCE_EXHAUSTED/i.test(raw)) {
    return lang === 'hi'
      ? 'अभी बहुत अधिक अनुरोध प्राप्त हो रहे हैं। कृपया थोड़ी देर बाद पुनः प्रयास करें।'
      : 'Gemini Chatbot is receiving too many requests right now. Please try again shortly.';
  }
  if (status === 404) {
    return lang === 'hi'
      ? 'Gemini मॉडल अभी उपलब्ध नहीं है। कृपया पुनः प्रयास करें।'
      : 'The requested Gemini model was not found. Please try again.';
  }
  return (
    raw ||
    (lang === 'hi'
      ? 'Gemini चैटबॉट से उत्तर प्राप्त करने में त्रुटि हुई।'
      : 'Unexpected error communicating with Gemini Chatbot.')
  );
}

async function withRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let attempt = 0;
  while (true) {
    try {
      return await fn();
    } catch (err) {
      const status = extractErrorStatus(err);
      const isTransient = status === 429 || status >= 500;
      if (!isTransient || attempt >= maxRetries) {
        throw err;
      }
      attempt += 1;
      await new Promise((resolve) => setTimeout(resolve, 350 * 2 ** (attempt - 1)));
    }
  }
}

function buildConversationInput(messages: ChatTurn[]): string {
  if (messages.length === 1) {
    return messages[0].text;
  }
  return messages
    .map((m) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.text}`)
    .join('\n\n');
}

function buildSystemInstruction(
  lang: 'en' | 'hi',
  context?: { pageTitle?: string; quizTitle?: string; topic?: string },
): string {
  const contextLine = context?.quizTitle
    ? `Current user screen: Quiz "${context.quizTitle}".`
    : context?.pageTitle
      ? `Current user screen: "${context.pageTitle}".`
      : 'Current user screen: Bharat QuizVerse.';

  if (lang === 'hi') {
    return [
      'आप "Gemini चैटबॉट" हैं — Bharat QuizVerse का आधिकारिक द्विभाषी AI चैटबॉट।',
      'आप भारतीय राज्यों व राजधानियों, UNESCO स्मारकों, भूगोल, इतिहास, संस्कृति, 31 भारतीय त्योहारों व उत्सवों (जो मुख्य तिथि से 5 दिन पहले सक्रिय होते हैं) और क्षेत्रीय व्यंजनों को समझने में सहायता करते हैं।',
      'यदि उपयोगकर्ता किसी सक्रिय क्विज़ के बीच में है, तो पहले रोचक संकेत (hint) और संदर्भ समझाएं; जब तक उपयोगकर्ता सीधे उत्तर न पूछे, तब तक उत्तर तुरंत उजागर न करें।',
      'उत्तर स्पष्ट, सटीक, हिंदी में (या उपयोगकर्ता द्वारा चुनी भाषा में) और संक्षिप्त (3-5 वाक्यों या छोटे बिंदुओं में) रखें।',
      contextLine,
    ].join(' ');
  }

  return [
    'You are the "Gemini Chatbot", the official bilingual assistant for Bharat QuizVerse.',
    'You help learners explore Indian states and capitals, UNESCO monuments, geography, history, 31 Indian festivals and New Year events (which start 5 days before each event date), classical arts, and regional cuisine.',
    'If the learner appears to be solving a quiz, offer helpful cultural or historical clues first rather than immediately spoiling the answer unless they explicitly ask for it.',
    'Keep replies concise, clear, and well-structured (around 3–5 crisp sentences or short bullet takeaways), matching English or Hindi as requested.',
    contextLine,
  ].join(' ');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      hasGeminiKey: Boolean(getConfiguredApiKey()),
    });
  });

  app.post('/api/chat', async (req, res) => {
    const body = (req.body ?? {}) as ChatRequestBody;
    const lang: 'en' | 'hi' = body.lang === 'hi' ? 'hi' : 'en';
    const useStream = body.stream !== false;

    try {
      if (!Array.isArray(body.messages) || body.messages.length === 0) {
        res.status(400).json({
          error:
            lang === 'hi'
              ? 'कृपया अपना प्रश्न या संदेश लिखें।'
              : 'Please provide at least one message.',
        });
        return;
      }

      const sanitizedMessages: ChatTurn[] = body.messages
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

      const ai = getGeminiClient();
      if (!ai) {
        console.error('Gemini /api/chat failed: GEMINI_API_KEY is not set in server environment.');
        res.status(503).json({
          error:
            lang === 'hi'
              ? 'Gemini चैटबॉट सेवा अभी उपलब्ध नहीं है। कृपया बाद में पुनः प्रयास करें।'
              : 'Gemini Chatbot service is currently unavailable. Please try again later.',
        });
        return;
      }

      const cleanContext = {
        pageTitle:
          typeof body.context?.pageTitle === 'string'
            ? body.context.pageTitle.slice(0, 120)
            : undefined,
        quizTitle:
          typeof body.context?.quizTitle === 'string'
            ? body.context.quizTitle.slice(0, 120)
            : undefined,
        topic:
          typeof body.context?.topic === 'string'
            ? body.context.topic.slice(0, 120)
            : undefined,
      };

      const systemInstruction = buildSystemInstruction(lang, cleanContext);
      const conversationInput = buildConversationInput(sanitizedMessages);

      if (useStream) {
        const stream = await withRetry(() =>
          ai.interactions.create({
            model: 'gemini-helium',
            input: conversationInput,
            system_instruction: systemInstruction,
            generation_config: { thinking_level: 'low' },
            stream: true,
            store: false,
          }),
        );

        res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
        res.setHeader('Cache-Control', 'no-cache, no-transform');
        res.setHeader('Connection', 'keep-alive');
        res.flushHeaders?.();

        let emittedText = false;
        try {
          for await (const event of stream) {
            if (event.event_type === 'step.delta' && event.delta?.type === 'text') {
              const deltaText = event.delta.text;
              if (deltaText) {
                emittedText = true;
                res.write(`data: ${JSON.stringify({ delta: deltaText })}\n\n`);
              }
            }
          }

          if (!emittedText) {
            const emptyMsg =
              lang === 'hi'
                ? 'Gemini से कोई उत्तर प्राप्त नहीं हुआ। कृपया पुनः प्रयास करें।'
                : 'No reply was returned by Gemini. Please try again.';
            res.write(`data: ${JSON.stringify({ error: emptyMsg })}\n\n`);
          } else {
            res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
          }
        } catch (streamErr: unknown) {
          console.error('Gemini SSE stream error:', streamErr);
          res.write(
            `data: ${JSON.stringify({ error: mapGeminiErrorMessage(streamErr, lang) })}\n\n`,
          );
        } finally {
          res.end();
        }
        return;
      }

      const interaction = await withRetry(() =>
        ai.interactions.create({
          model: 'gemini-helium',
          input: conversationInput,
          system_instruction: systemInstruction,
          generation_config: { thinking_level: 'low' },
          store: false,
        }),
      );

      const replyText = interaction.output_text?.trim();
      if (!replyText) {
        res.status(502).json({
          error:
            lang === 'hi'
              ? 'Gemini से कोई उत्तर प्राप्त नहीं हुआ। कृपया पुनः प्रयास करें।'
              : 'No reply was returned by Gemini. Please try again.',
        });
        return;
      }

      res.json({ reply: replyText });
    } catch (err: unknown) {
      console.error('Gemini /api/chat error:', err);
      const status = extractErrorStatus(err);
      const message = mapGeminiErrorMessage(err, lang);
      if (res.headersSent) {
        res.write(`data: ${JSON.stringify({ error: message })}\n\n`);
        res.end();
      } else {
        res.status(status).json({ error: message });
      }
    }
  });

  // Dynamic Open Graph Image Generation Endpoint
  app.get(['/api/og-image', '/api/og-image.svg', '/api/og'], (req, res) => {
    try {
      const { mode, score, total, band, streak, lang, theme, title } = req.query;
      const svg = generateOgImageSvg({
        mode: typeof mode === 'string' ? mode : undefined,
        score: typeof score === 'string' || typeof score === 'number' ? score : undefined,
        total: typeof total === 'string' || typeof total === 'number' ? total : undefined,
        band: typeof band === 'string' ? band : undefined,
        streak: typeof streak === 'string' || typeof streak === 'number' ? streak : undefined,
        lang: lang === 'hi' ? 'hi' : 'en',
        theme:
          theme === 'peacock' || theme === 'royal' || theme === 'saffron' || theme === 'festive'
            ? theme
            : 'saffron',
        title: typeof title === 'string' ? title : undefined,
      });

      res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=86400');
      res.status(200).send(svg);
    } catch (err: unknown) {
      console.error('OG image generation error:', err);
      res
        .status(500)
        .send(
          '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#0F2347"/><text x="600" y="315" font-size="40" fill="#FFFFFF" text-anchor="middle">Bharat QuizVerse</text></svg>',
        );
    }
  });

  app.all('/api/*', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  function injectOgMetadata(html: string, req: express.Request): string {
    const host = req.get('host') || `localhost:${PORT}`;
    const protocol =
      req.protocol === 'https' || req.get('x-forwarded-proto') === 'https' ? 'https' : 'http';
    const baseUrl = `${protocol}://${host}`;

    const { mode, score, total, band, streak, lang } = req.query;
    const isHindi = req.path.startsWith('/hi') || lang === 'hi';
    const currentLang = isHindi ? 'hi' : 'en';

    let ogImageUrl = `${baseUrl}/api/og-image`;
    let ogTitle = isHindi
      ? 'भारत क्विज़वर्स – भारत को जानें। अपना ज्ञान परखें।'
      : 'Bharat QuizVerse – Explore India. Test Your Knowledge.';
    let ogDescription = isHindi
      ? 'भारतीय राज्यों, ऐतिहासिक स्मारकों, व्यंजनों, इतिहास और संस्कृति पर आधारित द्विभाषी क्विज़ एवं ज्ञान केंद्र।'
      : 'Interactive bilingual quizzes on Indian states, heritage monuments, regional cuisine, and history.';

    if (typeof score === 'string' && typeof total === 'string') {
      const cleanScore = Number(score) || 0;
      const cleanTotal = Number(total) || 6;
      const percent = Math.round((cleanScore / cleanTotal) * 100);
      const pathMode = req.path.includes('/quiz/')
        ? req.path.split('/quiz/')[1]?.split('?')[0]?.split('/')[0]
        : undefined;
      const modeName = typeof mode === 'string' ? mode : pathMode || 'quiz';

      ogImageUrl = `${baseUrl}/api/og-image?mode=${encodeURIComponent(modeName)}&score=${cleanScore}&total=${cleanTotal}&band=${encodeURIComponent(String(band || 'master'))}&streak=${encodeURIComponent(String(streak || '0'))}&lang=${currentLang}`;

      if (isHindi) {
        ogTitle = `क्विज़ स्कोर: ${cleanScore}/${cleanTotal} (${percent}%) – भारत क्विज़वर्स`;
        ogDescription = `मैंने भारत क्विज़वर्स में ${cleanScore}/${cleanTotal} (${percent}%) स्कोर किया! क्या आप मेरा स्कोर पीछे छोड़ सकते हैं?`;
      } else {
        ogTitle = `Quiz Score: ${cleanScore}/${cleanTotal} (${percent}%) – Bharat QuizVerse`;
        ogDescription = `I scored ${cleanScore}/${cleanTotal} (${percent}%) on Bharat QuizVerse! Can you beat my score? Test your knowledge now!`;
      }
    } else if (req.path.includes('/quiz/')) {
      const modeFromPath = req.path.split('/quiz/')[1]?.split('?')[0];
      if (modeFromPath) {
        ogImageUrl = `${baseUrl}/api/og-image?mode=${encodeURIComponent(modeFromPath)}&lang=${currentLang}`;
      }
    }

    const currentUrl = `${baseUrl}${req.originalUrl}`;
    const tags = [
      `<meta property="og:image" content="${ogImageUrl}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta property="og:image:type" content="image/svg+xml" />',
      `<meta property="og:url" content="${currentUrl}" />`,
      `<meta property="og:title" content="${ogTitle}" />`,
      `<meta property="og:description" content="${ogDescription}" />`,
      `<meta name="twitter:image" content="${ogImageUrl}" />`,
      '<meta name="twitter:card" content="summary_large_image" />',
      `<meta name="twitter:title" content="${ogTitle}" />`,
      `<meta name="twitter:description" content="${ogDescription}" />`,
    ].join('\n    ');

    return html.replace('</head>', `    ${tags}\n  </head>`);
  }

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    // Intercept crawler or shared quiz requests in dev for previewing OG metadata
    app.use(async (req, res, next) => {
      const isBot =
        /bot|crawler|spider|facebookexternalhit|twitterbot|whatsapp|telegrambot|linkedinbot|slackbot|discordbot/i.test(
          req.headers['user-agent'] || '',
        );
      const isSharedQuiz = Boolean(req.query.score && req.query.total);
      if ((isBot || isSharedQuiz) && req.accepts('html') && !req.path.startsWith('/api')) {
        try {
          const indexPath = path.resolve(__dirname, 'index.html');
          const rawHtml = fs.readFileSync(indexPath, 'utf-8');
          const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.status(200).send(injectOgMetadata(transformed, req));
          return;
        } catch {
          // Fall through to vite middlewares
        }
      }
      next();
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res) => {
      const htmlPath = path.join(distDir, 'index.html');
      if (fs.existsSync(htmlPath)) {
        const raw = fs.readFileSync(htmlPath, 'utf-8');
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.send(injectOgMetadata(raw, req));
      } else {
        res.sendFile(htmlPath);
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Bharat QuizVerse server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
