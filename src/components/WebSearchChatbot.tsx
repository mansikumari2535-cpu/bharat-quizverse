import { useEffect, useRef, useState } from 'react';
import {
  Download,
  ExternalLink,
  Globe,
  ImagePlus,
  RotateCcw,
  Search,
  Send,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Lang } from '../types/bharat';
import {
  playMenuCloseSound,
  playMenuOpenSound,
  playSendMessageSound,
} from '../utils/soundEffects';
import { generateIndependentWebChatReply } from '../utils/webSearchChatbot';

interface ChatSourceLink {
  title: string;
  url: string;
  kind: 'web' | 'guide';
  domain?: string;
}

interface ChatImageItem {
  url: string;
  alt: string;
  kind: 'poster' | 'web-photo' | 'gallery';
  label: string;
  downloadName?: string;
  sourceUrl?: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  sources?: ChatSourceLink[];
  images?: ChatImageItem[];
  searchedWeb?: boolean;
}

interface WebSearchChatbotProps {
  lang: Lang;
  pageTitle?: string;
  quizTitle?: string;
  onNavigate?: (path: string) => void;
  initialOpen?: boolean;
}

const STARTER_PROMPTS: Record<Lang, string[]> = {
  en: [
    'Who is the President of India?',
    'Who is the CEO of OpenAI?',
    'Weather in Mumbai',
    'Calculate 25% of 480',
    'Create an image of Diwali night skyline',
  ],
  hi: [
    'भारत के राष्ट्रपति कौन हैं?',
    'OpenAI के CEO कौन हैं?',
    'मुंबई का मौसम',
    '480 का 25% क्या है?',
    'दिवाली की रात का चित्र बनाओ',
  ],
};

function renderFormattedInline(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*|_[^_\n]+_)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={`b-${keyIdx++}`} className="font-bold text-[#0F2347]">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={`c-${keyIdx++}`}
          className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[11px] text-[#0F766E]"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else {
      nodes.push(
        <em key={`i-${keyIdx++}`} className="italic text-slate-600">
          {token.slice(1, -1)}
        </em>,
      );
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

function isSafeExternalHref(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function isSafeImageSrc(rawUrl: string): boolean {
  if (rawUrl.startsWith('/') && !rawUrl.startsWith('//')) return true;
  if (rawUrl.startsWith('data:image/svg+xml;charset=utf-8,')) return true;
  return isSafeExternalHref(rawUrl);
}

async function downloadPosterAsPng(imageUrl: string, fileName: string) {
  try {
    let svgText = '';
    if (imageUrl.startsWith('data:image/svg+xml;charset=utf-8,')) {
      svgText = decodeURIComponent(imageUrl.slice('data:image/svg+xml;charset=utf-8,'.length));
    } else {
      const res = await fetch(imageUrl);
      if (!res.ok) return;
      svgText = await res.text();
    }
    const svgBlob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
    const blobUrl = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('SVG load failed'));
      img.src = blobUrl;
    });

    const canvas = document.createElement('canvas');
    canvas.width = 960;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(img, 0, 0, 960, 600);
      const pngUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = pngUrl;
      link.download = fileName.replace(/\.svg$/i, '.png');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
    URL.revokeObjectURL(blobUrl);
  } catch {
    // Fallback to direct SVG link download
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

export function WebSearchChatbot({
  lang,
  pageTitle,
  quizTitle,
  onNavigate,
  initialOpen = false,
}: WebSearchChatbotProps) {
  const [open, setOpen] = useState(initialOpen);
  const [input, setInput] = useState('');
  const [imageMode, setImageMode] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const listEndRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (open) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open, loading]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const sendMessage = async (rawText: string, reuseLastUserTurn = false) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const baseHistory =
      reuseLastUserTurn && messages.length > 0 && messages[messages.length - 1].role === 'user'
        ? messages
        : [
            ...messages,
            {
              id: `u-${Date.now()}`,
              role: 'user' as const,
              text: trimmed,
            },
          ];

    const requestImage = imageMode;
    setMessages(baseHistory);
    if (!reuseLastUserTurn) {
      playSendMessageSound();
      setInput('');
      setImageMode(false);
    }
    setErrorMsg(null);
    setLastFailedPrompt(null);
    setLoading(true);

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const modelMsgId = `m-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

    const runClientFallback = async () => {
      const result = await generateIndependentWebChatReply(
        baseHistory.map((m) => ({ role: m.role, text: m.text })),
        lang,
        { pageTitle, quizTitle },
        {
          forceImage: requestImage,
          clientMode: true,
          inlinePosterDataUri: true,
        },
      );
      setMessages((prev) => [
        ...prev,
        {
          id: modelMsgId,
          role: 'model',
          text: result.reply,
          sources: result.sources,
          images: result.images ?? [],
          searchedWeb: result.analyzed.searchedWeb,
        },
      ]);
    };

    try {
      let response: Response;
      try {
        response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            lang,
            stream: true,
            forceImage: requestImage,
            context: {
              pageTitle,
              quizTitle,
            },
            messages: baseHistory.map((m) => ({
              role: m.role,
              text: m.text,
            })),
          }),
        });
      } catch (networkErr: unknown) {
        if ((networkErr as { name?: string })?.name === 'AbortError') {
          throw networkErr;
        }
        await runClientFallback();
        return;
      }

      const contentType = (response.headers.get('content-type') || '').toLowerCase();

      // Static deployments (e.g. Vercel SPA without serverless /api/chat) return 404/405 or index.html
      if (
        response.status === 404 ||
        response.status === 405 ||
        response.status === 501 ||
        contentType.includes('text/html')
      ) {
        await runClientFallback();
        return;
      }

      if (!response.ok) {
        const rawErr = await response.text();
        if (rawErr.trim().startsWith('<')) {
          await runClientFallback();
          return;
        }
        let parsedError: string | undefined;
        try {
          const errJson = JSON.parse(rawErr) as { error?: string };
          parsedError = errJson.error;
        } catch {
          parsedError = undefined;
        }
        throw new Error(
          parsedError ||
            (lang === 'hi'
              ? `वेब सर्च चैटबॉट से कनेक्ट नहीं हो सका (${response.status})।`
              : `Could not reach Web Search Chatbot (${response.status}).`),
        );
      }

      if (contentType.includes('text/event-stream') && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let accumulated = '';
        let finalSources: ChatSourceLink[] = [];
        let finalImages: ChatImageItem[] = [];
        let searchedWeb = false;

        setMessages((prev) => [...prev, { id: modelMsgId, role: 'model', text: '' }]);

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() ?? '';

          for (const rawLine of lines) {
            const line = rawLine.trim();
            if (!line.startsWith('data:')) continue;
            const jsonText = line.slice(5).trim();
            if (!jsonText) continue;

            let eventPayload: {
              delta?: string;
              error?: string;
              done?: boolean;
              sources?: ChatSourceLink[];
              images?: ChatImageItem[];
              analyzed?: { searchedWeb?: boolean };
            };
            try {
              eventPayload = JSON.parse(jsonText) as typeof eventPayload;
            } catch {
              continue;
            }

            if (eventPayload.error) {
              throw new Error(eventPayload.error);
            }

            if (eventPayload.delta) {
              accumulated += eventPayload.delta;
              setMessages((prev) =>
                prev.map((msg) => (msg.id === modelMsgId ? { ...msg, text: accumulated } : msg)),
              );
            }

            if (eventPayload.done) {
              finalSources = Array.isArray(eventPayload.sources) ? eventPayload.sources : [];
              finalImages = Array.isArray(eventPayload.images) ? eventPayload.images : [];
              searchedWeb = Boolean(eventPayload.analyzed?.searchedWeb);
            }
          }
        }

        if (!accumulated.trim()) {
          setMessages((prev) => prev.filter((msg) => msg.id !== modelMsgId));
          throw new Error(
            lang === 'hi'
              ? 'कोई उत्तर प्राप्त नहीं हुआ। कृपया पुनः प्रयास करें।'
              : 'No reply was returned. Please try again.',
          );
        }

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === modelMsgId
              ? {
                  ...msg,
                  text: accumulated,
                  sources: finalSources,
                  images: finalImages,
                  searchedWeb,
                }
              : msg,
          ),
        );
        return;
      }

      const rawBody = await response.text();
      interface ChatJsonPayload {
        reply?: string;
        error?: string;
        sources?: ChatSourceLink[];
        images?: ChatImageItem[];
        analyzed?: { searchedWeb?: boolean };
      }
      const parseJson = (text: string): ChatJsonPayload | null => {
        try {
          return JSON.parse(text) as ChatJsonPayload;
        } catch {
          return null;
        }
      };
      const data = parseJson(rawBody);

      if (data?.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: modelMsgId,
            role: 'model',
            text: data.reply as string,
            sources: Array.isArray(data.sources) ? data.sources : [],
            images: Array.isArray(data.images) ? data.images : [],
            searchedWeb: Boolean(data.analyzed?.searchedWeb),
          },
        ]);
        return;
      }

      throw new Error(
        data?.error ||
          (lang === 'hi'
            ? 'उत्तर प्राप्त करने में त्रुटि हुई।'
            : 'Could not get a search response.'),
      );
    } catch (err: unknown) {
      if ((err as { name?: string })?.name === 'AbortError') {
        return;
      }
      setMessages((prev) => prev.filter((msg) => !(msg.id === modelMsgId && msg.text === '')));
      setLastFailedPrompt(trimmed);
      setErrorMsg(
        err instanceof Error
          ? err.message
          : lang === 'hi'
            ? 'वेब सर्च चैटबॉट से कनेक्ट करने में समस्या आई।'
            : 'Failed to reach Web Search Chatbot.',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const title = lang === 'hi' ? 'Bharat WebBot' : 'Bharat WebBot';
  const triggerLabel = lang === 'hi' ? 'वेब सर्च चैट' : 'Web Search Chat';
  const welcomeText =
    lang === 'hi'
      ? 'नमस्ते! मैं Bharat WebBot हूँ — कुछ भी पूछें: वर्तमान तथ्य (राष्ट्रपति, CEO, राजधानी), लाइव मौसम व 5-दिन का पूर्वानुमान, गणित व इकाई/मुद्रा रूपांतरण, समय, शब्दकोश, वेब सर्च और डाउनलोड योग्य चित्र कार्ड।'
      : 'Namaste! I am Bharat WebBot — ask me anything: live facts (Presidents, CEOs, capitals, populations), real-time weather & 5-day forecasts, calculations, unit & currency conversions, world clock, dictionary, web search links, and downloadable poster cards.';

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      <AnimatePresence mode="wait">
        {open ? (
          <motion.section
            key="chat-open"
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            aria-label={title}
            className="flex h-[500px] max-h-[82vh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-teal-300 bg-white shadow-2xl sm:w-[400px]"
          >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-[#0F2347] via-[#0D9488] to-[#D96B12] px-4 py-3 text-white">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15">
                <Globe className="h-4 w-4 text-amber-200" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-sm font-bold">{title}</h2>
                <p className="truncate text-[11px] text-amber-100">
                  {quizTitle ||
                    pageTitle ||
                    (lang === 'hi'
                      ? 'तथ्य · मौसम · गणित · वेब सर्च'
                      : 'Facts · Weather · Math · Web Search')}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              {messages.length > 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    abortControllerRef.current?.abort();
                    setMessages([]);
                    setErrorMsg(null);
                    setLastFailedPrompt(null);
                    setLoading(false);
                  }}
                  aria-label={lang === 'hi' ? 'चैट साफ करें' : 'Clear chat'}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
              <button
                type="button"
                data-sound="custom"
                onClick={() => {
                  playMenuCloseSound();
                  setOpen(false);
                }}
                aria-label={lang === 'hi' ? 'चैटबॉट बंद करें' : 'Close chatbot'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-gradient-to-b from-[#F0FDFA]/70 via-white to-[#FFF7ED]/50 p-4">
            <div className="rounded-xl border border-teal-200 bg-gradient-to-r from-[#F0FDFA] to-[#FFF7ED] p-3 text-xs leading-relaxed text-[#0F2347] shadow-xs">
              {welcomeText}
            </div>

            {messages.length === 0 ? (
              <div className="space-y-2 pt-1">
                <p className="text-[11px] font-semibold text-slate-600">
                  {lang === 'hi' ? 'सुझाए गए प्रश्न:' : 'Try searching & asking:'}
                </p>
                <div className="flex flex-col gap-1.5">
                  {STARTER_PROMPTS[lang].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="min-h-10 rounded-lg border border-teal-200 bg-[#F0FDFA]/80 px-3 py-2 text-left text-xs font-medium text-[#0F2347] transition-colors hover:border-[#0D9488] hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-[#0D9488]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-br from-[#0F2347] to-[#1E3A8A] text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-800 shadow-xs'
                  }`}
                >
                  {msg.role === 'model' && msg.searchedWeb ? (
                    <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold tracking-wide text-[#0D9488] uppercase">
                      <Search className="h-3 w-3" aria-hidden="true" />
                      <span>
                        {lang === 'hi' ? 'वेब व ज्ञान स्रोत जाँचे गए' : 'Web & Knowledge Checked'}
                      </span>
                    </div>
                  ) : null}
                  {msg.text
                    ? msg.role === 'model'
                      ? renderFormattedInline(msg.text)
                      : msg.text
                    : loading
                      ? lang === 'hi'
                        ? 'खोज रहा है...'
                        : 'Searching...'
                      : ''}
                  {msg.role === 'model' && msg.images && msg.images.length > 0 ? (
                    <div className="mt-2.5 space-y-2">
                      {msg.images
                        .filter((img) => isSafeImageSrc(img.url))
                        .map((img) => (
                          <motion.div
                            key={`${msg.id}-${img.url}`}
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-xs"
                          >
                            <img
                              src={img.url}
                              alt={img.alt}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              className="w-full aspect-[16/10] object-cover bg-slate-100"
                            />
                            <div className="flex flex-wrap items-center justify-between gap-2 px-2.5 py-2 text-[10px]">
                              <span className="font-bold text-[#0F2347]">{img.label}</span>
                              {img.kind === 'poster' ? (
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void downloadPosterAsPng(
                                        img.url,
                                        img.downloadName || 'bharat-webbot-card.svg',
                                      )
                                    }
                                    className="inline-flex items-center gap-1 rounded-md bg-[#0D9488] px-2 py-1 font-bold text-white hover:bg-[#0F766E]"
                                  >
                                    <Download className="h-3 w-3" aria-hidden="true" />
                                    <span>PNG</span>
                                  </button>
                                  <a
                                    href={img.url}
                                    download={img.downloadName || 'bharat-webbot-card.svg'}
                                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 font-bold text-[#0F2347] hover:bg-slate-100"
                                  >
                                    <span>SVG</span>
                                  </a>
                                </div>
                              ) : img.sourceUrl && isSafeExternalHref(img.sourceUrl) ? (
                                <a
                                  href={img.sourceUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-semibold text-[#0F766E] hover:underline"
                                >
                                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                                  <span>{lang === 'hi' ? 'स्रोत' : 'Source'}</span>
                                </a>
                              ) : null}
                            </div>
                          </motion.div>
                        ))}
                    </div>
                  ) : null}
                  {msg.role === 'model' && msg.sources && msg.sources.length > 0 ? (
                    <div className="mt-2.5 space-y-1 border-t border-slate-100 pt-2">
                      <div className="text-[10px] font-bold text-slate-500 uppercase">
                        {lang === 'hi' ? 'स्रोत लिंक:' : 'Sources:'}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.sources.map((src) => {
                          if (src.kind === 'guide' && src.url.startsWith('/')) {
                            return (
                              <a
                                key={`${src.kind}-${src.url}-${src.title}`}
                                href={src.url}
                                onClick={(e) => {
                                  if (onNavigate) {
                                    e.preventDefault();
                                    onNavigate(src.url);
                                  }
                                }}
                                className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2 py-1 text-[11px] font-semibold text-[#9A3412] hover:bg-amber-100"
                              >
                                <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                                <span className="max-w-[200px] truncate">{src.title}</span>
                              </a>
                            );
                          }
                          if (isSafeExternalHref(src.url)) {
                            return (
                              <a
                                key={`${src.kind}-${src.url}-${src.title}`}
                                href={src.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-md border border-teal-200 bg-teal-50 px-2 py-1 text-[11px] font-semibold text-[#0F766E] hover:bg-teal-100"
                              >
                                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                                <span className="max-w-[200px] truncate">{src.title}</span>
                              </a>
                            );
                          }
                          return null;
                        })}
                      </div>
                    </div>
                  ) : null}
                </div>
              </motion.div>
            ))}

            {loading && messages[messages.length - 1]?.role === 'user' ? (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-[#F0FDFA] px-3.5 py-2 text-xs font-medium text-[#0F766E]">
                  <Search className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
                  <span>
                    {lang === 'hi'
                      ? 'अनुरोध की जाँच व वेब सर्च जारी है...'
                      : 'Checking your request & searching the web...'}
                  </span>
                </div>
              </div>
            ) : null}

            {errorMsg ? (
              <div
                role="alert"
                className="space-y-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-900"
              >
                <p>{errorMsg}</p>
                {lastFailedPrompt ? (
                  <button
                    type="button"
                    onClick={() => void sendMessage(lastFailedPrompt, true)}
                    className="inline-flex items-center gap-1.5 font-semibold text-red-800 underline hover:text-red-950"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'पुनः प्रयास करें' : 'Try again'}</span>
                  </button>
                ) : null}
              </div>
            ) : null}

            <div ref={listEndRef} />
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-slate-200 bg-white p-3 space-y-2"
          >
            {imageMode ? (
              <div className="flex items-center justify-between rounded-lg bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-[#9A3412] border border-amber-200">
                <span className="inline-flex items-center gap-1.5">
                  <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {lang === 'hi'
                      ? 'चित्र कार्ड मोड चालू — विषय लिखें'
                      : 'Image Card Mode ON — describe your scene'}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setImageMode(false)}
                  className="text-[#9A3412] hover:underline"
                >
                  {lang === 'hi' ? 'बंद करें' : 'Cancel'}
                </button>
              </div>
            ) : null}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setImageMode((prev) => !prev)}
                aria-pressed={imageMode}
                title={lang === 'hi' ? 'चित्र कार्ड बनाएं' : 'Create visual card'}
                aria-label={lang === 'hi' ? 'चित्र कार्ड मोड बदलें' : 'Toggle image card mode'}
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2347] ${
                  imageMode
                    ? 'border-[#D96B12] bg-[#D96B12] text-white'
                    : 'border-slate-300 bg-[#FAFAF8] text-[#0F2347] hover:border-[#D96B12] hover:text-[#D96B12]'
                }`}
              >
                <ImagePlus className="h-4 w-4" aria-hidden="true" />
              </button>
              <label htmlFor="web-search-chat-input" className="sr-only">
                {lang === 'hi' ? 'वेब पर खोजें और प्रश्न पूछें' : 'Search the web and ask a question'}
              </label>
              <input
                id="web-search-chat-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  imageMode
                    ? lang === 'hi'
                      ? 'जैसे: दिवाली की रात, ताजमहल सूर्यास्त...'
                      : 'e.g. Diwali skyline, Taj Mahal sunset...'
                    : lang === 'hi'
                      ? 'प्रश्न लिखें या चित्र कार्ड बनाएं...'
                      : 'Ask or create a visual card...'
                }
                className="min-h-10 flex-1 rounded-lg border border-slate-300 bg-[#FAFAF8] px-3 py-2 text-xs text-[#0F2347] placeholder:text-slate-500 focus:border-[#0D9488] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label={lang === 'hi' ? 'खोजें और भेजें' : 'Search and send'}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0D9488] text-white transition-colors hover:bg-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2347] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </motion.section>
      ) : (
        <motion.button
          key="chat-trigger"
          type="button"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.88 }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.96 }}
          data-sound="custom"
          onClick={() => {
            playMenuOpenSound();
            setOpen(true);
          }}
          aria-label={title}
          className="btn-3d-teal animate-pulse-ring inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-3 text-xs font-semibold text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2347]"
        >
          <Search className="h-4 w-4 text-amber-200" aria-hidden="true" />
          <span>{triggerLabel}</span>
        </motion.button>
      )}
      </AnimatePresence>
    </div>
  );
}
