import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { generateOgImageSvg } from './src/utils/ogImage.ts';
import {
  generateChatPosterSvg,
  isAllowedHeritageFilename,
} from './src/utils/chatVisualGenerator.ts';
import {
  generateIndependentWebChatReply,
  type ChatTurn,
  type RawQuizQuestion,
} from './src/utils/webSearchChatbot.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const QUESTION_BANK_CACHE: Partial<Record<'en' | 'hi', RawQuizQuestion[]>> = {};

function loadServerQuestionBank(lang: 'en' | 'hi'): RawQuizQuestion[] {
  if (QUESTION_BANK_CACHE[lang]) return QUESTION_BANK_CACHE[lang]!;
  try {
    const filePath = path.resolve(__dirname, 'public', 'data', 'questions', `${lang}.json`);
    if (fs.existsSync(filePath)) {
      const parsed = JSON.parse(fs.readFileSync(filePath, 'utf-8')) as RawQuizQuestion[];
      if (Array.isArray(parsed)) {
        QUESTION_BANK_CACHE[lang] = parsed;
        return parsed;
      }
    }
  } catch {
    // Graceful fallback if question bank cannot be read
  }
  return [];
}
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface ChatRequestBody {
  messages?: unknown;
  lang?: unknown;
  stream?: unknown;
  forceImage?: unknown;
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

  app.get('/ads.txt', (_req, res) => {
    const candidates = [
      path.resolve(__dirname, 'public', 'ads.txt'),
      path.resolve(__dirname, 'dist', 'ads.txt'),
    ];
    const target = candidates.find((p) => fs.existsSync(p));
    if (!target) {
      res.status(404).type('text/plain; charset=utf-8').send('ads.txt not found');
      return;
    }
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.status(200).send(fs.readFileSync(target, 'utf-8'));
  });

  app.get('/google9c307559b83dd9c9.html', (_req, res) => {
    const candidates = [
      path.resolve(__dirname, 'public', 'google9c307559b83dd9c9.html'),
      path.resolve(__dirname, 'dist', 'google9c307559b83dd9c9.html'),
    ];
    const target = candidates.find((p) => fs.existsSync(p));
    if (!target) {
      res.status(404).type('text/plain; charset=utf-8').send('Verification file not found');
      return;
    }
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.status(200).send(fs.readFileSync(target, 'utf-8'));
  });

  app.get('/sitemap.xml', (_req, res) => {
    const candidates = [
      path.resolve(__dirname, 'public', 'sitemap.xml'),
      path.resolve(__dirname, 'dist', 'sitemap.xml'),
    ];
    const target = candidates.find((p) => fs.existsSync(p));
    if (!target) {
      res.status(404).type('text/plain; charset=utf-8').send('sitemap.xml not found');
      return;
    }
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.status(200).send(fs.readFileSync(target, 'utf-8').replace(/^\uFEFF/, '').trimStart());
  });

  app.get('/robots.txt', (_req, res) => {
    const candidates = [
      path.resolve(__dirname, 'public', 'robots.txt'),
      path.resolve(__dirname, 'dist', 'robots.txt'),
    ];
    const target = candidates.find((p) => fs.existsSync(p));
    if (!target) {
      res.status(404).type('text/plain; charset=utf-8').send('robots.txt not found');
      return;
    }
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.status(200).send(fs.readFileSync(target, 'utf-8'));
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

      const forceImage = body.forceImage === true;
      const result = await generateIndependentWebChatReply(
        sanitizedMessages,
        lang,
        cleanContext,
        {
          forceImage,
          clientMode: false,
          questions: loadServerQuestionBank(lang),
        },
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
            images: result.images ?? [],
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

  // Key-Free Visual Card / Poster Generator for Web Search Chat
  app.get('/api/chat-image', (req, res) => {
    try {
      const rawPrompt = typeof req.query.prompt === 'string' ? req.query.prompt : 'Incredible India';
      const lang: 'en' | 'hi' = req.query.lang === 'hi' ? 'hi' : 'en';
      const seed = typeof req.query.v === 'string' ? req.query.v : undefined;
      const svg = generateChatPosterSvg(rawPrompt, lang, seed);

      res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.status(200).send(svg);
    } catch (err: unknown) {
      console.error('Chat image generation error:', err);
      res
        .status(500)
        .send(
          '<svg xmlns="http://www.w3.org/2000/svg" width="960" height="600"><rect width="960" height="600" fill="#0F2347"/><text x="480" y="300" font-size="36" fill="#FFFFFF" text-anchor="middle">Bharat QuizVerse</text></svg>',
        );
    }
  });

  // Allowlisted local heritage gallery photos for Web Search Chat (works in both dev and production)
  const heritageImagesDir = path.resolve(__dirname, 'src', 'assets', 'images');
  app.get('/api/heritage-image/:filename', (req, res) => {
    const requested = typeof req.params.filename === 'string' ? path.basename(req.params.filename) : '';
    if (!isAllowedHeritageFilename(requested)) {
      res.status(404).json({ error: 'Image not found.' });
      return;
    }
    const targetPath = path.resolve(heritageImagesDir, requested);
    if (!targetPath.startsWith(heritageImagesDir + path.sep) || !fs.existsSync(targetPath)) {
      res.status(404).json({ error: 'Image not found.' });
      return;
    }
    res.setHeader('Content-Type', 'image/jpeg');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.sendFile(targetPath);
  });

  // Dynamic Open Graph Image Generation Endpoint
  app.get(['/api/og-image', '/api/og-image.svg', '/api/og'], (req, res) => {
    try {
      const { mode, score, total, band, streak, challenger, lang, theme, title } = req.query;
      const svg = generateOgImageSvg({
        mode: typeof mode === 'string' ? mode : undefined,
        score: typeof score === 'string' || typeof score === 'number' ? score : undefined,
        total: typeof total === 'string' || typeof total === 'number' ? total : undefined,
        band: typeof band === 'string' ? band : undefined,
        streak: typeof streak === 'string' || typeof streak === 'number' ? streak : undefined,
        challenger: typeof challenger === 'string' ? challenger : undefined,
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

  interface ManifestEntry {
    lang: 'en' | 'hi';
    title: string;
    description: string;
    keywords: string;
    type: 'website' | 'article';
    image: string;
    publishedTime?: string;
    jsonLd: Record<string, unknown>;
  }

  let seoManifestCache: Record<string, ManifestEntry> | null = null;
  function loadSeoManifest(): Record<string, ManifestEntry> {
    if (seoManifestCache) return seoManifestCache;
    try {
      const manifestPath = path.resolve(__dirname, 'dist', 'seo-manifest.json');
      if (fs.existsSync(manifestPath)) {
        seoManifestCache = JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) as Record<
          string,
          ManifestEntry
        >;
        return seoManifestCache;
      }
    } catch {
      // Ignore missing or unreadable manifest in dev
    }
    seoManifestCache = {};
    return seoManifestCache;
  }

  function escapeAttr(value: string): string {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function injectOgMetadata(html: string, req: express.Request): string {
    const canonicalOrigin = 'https://bharat-quizverse.vercel.app';
    const host = req.get('host') || `localhost:${PORT}`;
    const protocol =
      req.protocol === 'https' || req.get('x-forwarded-proto') === 'https' ? 'https' : 'http';
    const baseUrl = `${protocol}://${host}`;

    const cleanPath = (req.path || '/').replace(/\/+$/, '') || '/';
    const { mode, challenge, score, total, band, streak, challenger, lang } = req.query;
    const isHindi = cleanPath === '/hi' || cleanPath.startsWith('/hi/') || lang === 'hi';
    const currentLang: 'en' | 'hi' = isHindi ? 'hi' : 'en';
    const hasScorePair = typeof score === 'string' && typeof total === 'string';
    const hasChallengeParam = typeof challenge === 'string' && challenge.trim().length > 0;
    const isSharedScoreUrl = hasScorePair || hasChallengeParam;
    const isProfileRoute = cleanPath === '/profile' || cleanPath === '/hi/profile';
    const cleanChallenger =
      typeof challenger === 'string'
        ? challenger.replace(/\s+/g, ' ').trim().slice(0, 28)
        : '';

    const manifest = loadSeoManifest();
    const matched = manifest[cleanPath];

    let ogTitle =
      matched?.title ??
      (isHindi
        ? 'भारत क्विज़वर्स – भारत GK, राज्य और स्मारक क्विज़'
        : 'Bharat QuizVerse – India GK, State & Monument Quizzes');
    let ogDescription =
      matched?.description ??
      (isHindi
        ? 'भारतीय राज्यों, ऐतिहासिक स्मारकों, क्षेत्रीय व्यंजनों और सामान्य ज्ञान पर हिंदी व अंग्रेजी में निःशुल्क इंटरैक्टिव क्विज़ और विस्तृत अध्ययन लेख।'
        : 'Explore India with free English and Hindi GK quizzes, Guess the State, Guess the Monument, Indian Food quizzes, and detailed study guides.');
    const keywords = matched?.keywords;
    const ogType = matched?.type ?? 'website';
    let ogImageUrl = matched?.image
      ? matched.image.startsWith('http')
        ? matched.image
        : `${baseUrl}${matched.image}`
      : `${baseUrl}/api/og-image?lang=${currentLang}`;

    if (isSharedScoreUrl) {
      const pathMode = req.path.includes('/quiz/')
        ? req.path.split('/quiz/')[1]?.split('?')[0]?.split('/')[0]
        : undefined;
      const modeName =
        typeof mode === 'string'
          ? mode
          : typeof challenge === 'string'
            ? challenge
            : pathMode || 'quiz';

      if (hasScorePair) {
        const cleanScore = Number(score) || 0;
        const cleanTotal = Math.max(1, Number(total) || 6);
        const percent = Math.round((cleanScore / cleanTotal) * 100);
        const ogParams = new URLSearchParams({
          mode: modeName,
          score: String(cleanScore),
          total: String(cleanTotal),
          band: String(band || 'master'),
          streak: String(streak || '0'),
          lang: currentLang,
        });
        if (cleanChallenger) ogParams.set('challenger', cleanChallenger);
        ogImageUrl = `${baseUrl}/api/og-image?${ogParams.toString()}`;

        if (isHindi) {
          ogTitle = cleanChallenger
            ? `${cleanChallenger} की चुनौती: ${cleanScore}/${cleanTotal} (${percent}%) – भारत क्विज़वर्स`
            : `क्विज़ स्कोर: ${cleanScore}/${cleanTotal} (${percent}%) – भारत क्विज़वर्स`;
          ogDescription = cleanChallenger
            ? `${cleanChallenger} ने भारत क्विज़वर्स में ${cleanScore}/${cleanTotal} (${percent}%) स्कोर किया! क्या आप उनका रिकॉर्ड तोड़ सकते हैं?`
            : `मैंने भारत क्विज़वर्स में ${cleanScore}/${cleanTotal} (${percent}%) स्कोर किया! क्या आप मेरा स्कोर पीछे छोड़ सकते हैं?`;
        } else {
          ogTitle = cleanChallenger
            ? `${cleanChallenger} Challenged You: ${cleanScore}/${cleanTotal} (${percent}%) – Bharat QuizVerse`
            : `Quiz Score: ${cleanScore}/${cleanTotal} (${percent}%) – Bharat QuizVerse`;
          ogDescription = cleanChallenger
            ? `${cleanChallenger} scored ${cleanScore}/${cleanTotal} (${percent}%) on Bharat QuizVerse! Play now to beat their score.`
            : `I scored ${cleanScore}/${cleanTotal} (${percent}%) on Bharat QuizVerse! Can you beat my score? Test your knowledge now!`;
        }
      } else {
        const ogParams = new URLSearchParams({ mode: modeName, lang: currentLang });
        if (cleanChallenger) ogParams.set('challenger', cleanChallenger);
        ogImageUrl = `${baseUrl}/api/og-image?${ogParams.toString()}`;
        ogTitle = isHindi
          ? `${cleanChallenger || 'मित्र'} ने आपको भारत क्विज़वर्स चुनौती दी है!`
          : `${cleanChallenger || 'A Friend'} Challenged You on Bharat QuizVerse!`;
      }
    } else if (!matched && req.path.includes('/quiz/')) {
      const modeFromPath = req.path.split('/quiz/')[1]?.split('?')[0];
      if (modeFromPath) {
        ogImageUrl = `${baseUrl}/api/og-image?mode=${encodeURIComponent(modeFromPath)}&lang=${currentLang}`;
      }
    }

    const canonicalUrl = `${canonicalOrigin}${cleanPath}`;
    const enPath =
      cleanPath === '/hi' ? '/' : cleanPath.startsWith('/hi/') ? cleanPath.slice(3) : cleanPath;
    const hiPath = enPath === '/' ? '/hi' : `/hi${enPath}`;
    const enAlternate = `${canonicalOrigin}${enPath}`;
    const hiAlternate = `${canonicalOrigin}${hiPath}`;
    const isSvgImage = ogImageUrl.includes('/api/og') || ogImageUrl.endsWith('.svg');

    const robotsValue =
      isSharedScoreUrl || isProfileRoute || (!matched && Object.keys(manifest).length > 0)
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    let nextHtml = html;
    const setMeta = (attr: 'name' | 'property', key: string, value: string) => {
      const escaped = escapeAttr(value);
      const regex = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[\\s\\S]*?"\\s*/?>`, 'i');
      const tag = `<meta ${attr}="${key}" content="${escaped}" />`;
      if (regex.test(nextHtml)) {
        nextHtml = nextHtml.replace(regex, tag);
      } else {
        nextHtml = nextHtml.replace('</head>', `    ${tag}\n  </head>`);
      }
    };
    const setLink = (rel: string, href: string, hreflang?: string) => {
      const escaped = escapeAttr(href);
      const regex = hreflang
        ? new RegExp(`<link\\s+rel="${rel}"\\s+hreflang="${hreflang}"\\s+href="[^"]*"\\s*/?>`, 'i')
        : new RegExp(`<link\\s+rel="${rel}"\\s+href="[^"]*"\\s*/?>`, 'i');
      const tag = hreflang
        ? `<link rel="${rel}" hreflang="${hreflang}" href="${escaped}" />`
        : `<link rel="${rel}" href="${escaped}" />`;
      if (regex.test(nextHtml)) {
        nextHtml = nextHtml.replace(regex, tag);
      } else {
        nextHtml = nextHtml.replace('</head>', `    ${tag}\n  </head>`);
      }
    };

    nextHtml = nextHtml.replace(/<html\s+lang="[^"]*"/i, `<html lang="${currentLang}"`);
    nextHtml = nextHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(ogTitle)}</title>`);

    setLink('canonical', canonicalUrl);
    setLink('alternate', enAlternate, 'en');
    setLink('alternate', hiAlternate, 'hi');
    setLink('alternate', enAlternate, 'x-default');

    setMeta('name', 'description', ogDescription);
    if (keywords) {
      setMeta('name', 'keywords', keywords);
    }
    setMeta('name', 'robots', robotsValue);
    setMeta('property', 'og:type', ogType);
    setMeta('property', 'og:image', ogImageUrl);
    setMeta('property', 'og:image:width', '1200');
    setMeta('property', 'og:image:height', '630');
    setMeta('property', 'og:image:type', isSvgImage ? 'image/svg+xml' : 'image/jpeg');
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:title', ogTitle);
    setMeta('property', 'og:description', ogDescription);
    setMeta('property', 'og:locale', isHindi ? 'hi_IN' : 'en_IN');
    setMeta('property', 'og:locale:alternate', isHindi ? 'en_IN' : 'hi_IN');
    if (ogType === 'article' && matched?.publishedTime) {
      setMeta('property', 'article:published_time', matched.publishedTime);
    }
    setMeta('name', 'twitter:image', ogImageUrl);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', ogTitle);
    setMeta('name', 'twitter:description', ogDescription);

    if (matched?.jsonLd && !isSharedScoreUrl && !isProfileRoute) {
      const safeJsonLd = JSON.stringify(matched.jsonLd).replace(/</g, '\\u003c');
      nextHtml = nextHtml.replace(
        /<script\s+id="bharat-quizverse-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
        `<script id="bharat-quizverse-jsonld" type="application/ld+json">\n      ${safeJsonLd}\n    </script>`,
      );
    }

    return nextHtml;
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
      const isSharedQuiz = Boolean((req.query.score && req.query.total) || req.query.challenge);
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
    app.use(express.static(distDir, { redirect: false, index: false }));
    app.get('*', (req, res) => {
      const cleanPath = (req.path || '/').replace(/\/+$/, '') || '/';
      const prerenderedPath =
        cleanPath === '/'
          ? path.join(distDir, 'index.html')
          : path.join(distDir, cleanPath.slice(1), 'index.html');
      const fallbackPath = path.join(distDir, 'index.html');
      const hasPrerendered =
        prerenderedPath.startsWith(distDir + path.sep) && fs.existsSync(prerenderedPath);
      const targetHtml = hasPrerendered ? prerenderedPath : fallbackPath;

      if (fs.existsSync(targetHtml)) {
        const raw = fs.readFileSync(targetHtml, 'utf-8');
        const isSharedScore = Boolean((req.query.score && req.query.total) || req.query.challenge);
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.send(hasPrerendered && !isSharedScore ? raw : injectOgMetadata(raw, req));
      } else {
        res.status(404).send('Not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Bharat QuizVerse server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
