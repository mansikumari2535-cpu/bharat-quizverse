import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { generateOgImageSvg } from './src/utils/ogImage.ts';
import {
  generateIndependentWebChatReply,
  type ChatTurn,
} from './src/utils/webSearchChatbot.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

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

function splitForStreaming(text: string): string[] {
  const chunks: string[] = [];
  const words = text.split(/(\s+)/);
  let current = '';
  for (const token of words) {
    current += token;
    if (current.length >= 24) {
      chunks.push(current);
      current = '';
    }
  }
  if (current) {
    chunks.push(current);
  }
  return chunks.length > 0 ? chunks : [text];
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      mode: 'independent-web-search',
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

      const result = await generateIndependentWebChatReply(
        sanitizedMessages,
        lang,
        cleanContext,
      );

      if (useStream) {
        res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
        res.setHeader('Cache-Control', 'no-cache, no-transform');
        res.setHeader('Connection', 'keep-alive');
        res.flushHeaders?.();

        const pieces = splitForStreaming(result.reply);
        for (const piece of pieces) {
          res.write(`data: ${JSON.stringify({ delta: piece })}\n\n`);
        }
        res.write(
          `data: ${JSON.stringify({
            done: true,
            sources: result.sources,
            analyzed: result.analyzed,
          })}\n\n`,
        );
        res.end();
        return;
      }

      res.json(result);
    } catch (err: unknown) {
      console.error('Independent /api/chat error:', err);
      const fallbackMessage =
        lang === 'hi'
          ? 'वेब खोज उत्तर तैयार करने में समस्या आई। कृपया पुनः प्रयास करें।'
          : 'Could not complete the web search response. Please try again.';
      if (res.headersSent) {
        res.write(`data: ${JSON.stringify({ error: fallbackMessage })}\n\n`);
        res.end();
      } else {
        res.status(500).json({ error: fallbackMessage });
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
