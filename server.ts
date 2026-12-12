import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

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
  context?: {
    pageTitle?: unknown;
    quizTitle?: unknown;
    topic?: unknown;
  };
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim() || process.env.API_KEY?.trim();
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
      'आप "भारत मित्र" हैं — Bharat QuizVerse के लिए एक संक्षिप्त, मैत्रीपूर्ण और तथ्यपरक द्विभाषी भारतीय ज्ञान सहायक।',
      'आप भारतीय राज्यों व राजधानियों, प्रसिद्ध स्मारकों, भूगोल, इतिहास, संस्कृति, त्योहारों और क्षेत्रीय व्यंजनों को समझने में सहायता करते हैं।',
      'यदि उपयोगकर्ता किसी सक्रिय क्विज़ के बीच में है, तो पहले रोचक संकेत (hint) और संदर्भ समझाएं; जब तक उपयोगकर्ता सीधे उत्तर न पूछे, तब तक उत्तर तुरंत उजागर न करें।',
      'उत्तर स्पष्ट, सटीक, हिंदी में (या उपयोगकर्ता द्वारा चुनी भाषा में) और संक्षिप्त (3-5 वाक्यों या छोटे बिंदुओं में) रखें।',
      contextLine,
    ].join(' ');
  }

  return [
    'You are "Bharat Mitra", a warm, accurate bilingual study assistant for Bharat QuizVerse.',
    'You help learners explore Indian states and capitals, UNESCO monuments, geography, history, festivals, classical arts, and regional cuisine.',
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
      hasGeminiKey: Boolean(process.env.GEMINI_API_KEY?.trim() || process.env.API_KEY?.trim()),
    });
  });

  app.post('/api/chat', async (req, res) => {
    try {
      const body = (req.body ?? {}) as ChatRequestBody;
      const lang: 'en' | 'hi' = body.lang === 'hi' ? 'hi' : 'en';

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

      if (sanitizedMessages.length === 0 || sanitizedMessages[sanitizedMessages.length - 1].role !== 'user') {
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
        res.status(503).json({
          error:
            lang === 'hi'
              ? 'AI सहायक अभी उपलब्ध नहीं है क्योंकि सर्वर पर GEMINI_API_KEY सेट नहीं है।'
              : 'AI assistant is currently unavailable because GEMINI_API_KEY is not configured on the server.',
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

      const contents = sanitizedMessages.map((turn) => ({
        role: turn.role,
        parts: [{ text: turn.text }],
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: buildSystemInstruction(lang, cleanContext),
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({
          error:
            lang === 'hi'
              ? 'AI से कोई उत्तर प्राप्त नहीं हुआ। कृपया पुनः प्रयास करें।'
              : 'No reply was returned by the AI model. Please try again.',
        });
        return;
      }

      res.json({ reply: replyText });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unexpected server error';
      console.error('Gemini /api/chat error:', err);
      const status =
        typeof (err as { status?: unknown })?.status === 'number'
          ? (err as { status: number }).status
          : 500;
      res.status(status >= 400 && status < 600 ? status : 500).json({
        error: message,
      });
    }
  });

  app.all('/api/*', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Bharat QuizVerse server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
