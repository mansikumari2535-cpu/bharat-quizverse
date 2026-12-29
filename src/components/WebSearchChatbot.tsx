import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Globe, RotateCcw, Search, Send, Sparkles, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Lang } from '../types/bharat';

interface ChatSourceLink {
  title: string;
  url: string;
  kind: 'web' | 'guide';
  domain?: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  sources?: ChatSourceLink[];
  searchedWeb?: boolean;
}

interface WebSearchChatbotProps {
  lang: Lang;
  pageTitle?: string;
  quizTitle?: string;
  onNavigate?: (path: string) => void;
}

const STARTER_PROMPTS: Record<Lang, string[]> = {
  en: [
    'Which Indian festival opens 5 days before its main date next?',
    'Tell me about Konark Sun Temple',
    'What are India’s 8 classical dances?',
  ],
  hi: [
    'अगला कौन सा भारतीय त्योहार मुख्य तिथि से 5 दिन पहले शुरू होता है?',
    'कोणार्क सूर्य मंदिर के बारे में बताएं',
    'भारत के 8 शास्त्रीय नृत्य कौन से हैं?',
  ],
};

function isSafeExternalHref(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function WebSearchChatbot({ lang, pageTitle, quizTitle, onNavigate }: WebSearchChatbotProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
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

    setMessages(baseHistory);
    if (!reuseLastUserTurn) {
      setInput('');
    }
    setErrorMsg(null);
    setLastFailedPrompt(null);
    setLoading(true);

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const modelMsgId = `m-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          lang,
          stream: true,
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

      const contentType = (response.headers.get('content-type') || '').toLowerCase();

      if (!response.ok) {
        const rawErr = await response.text();
        let parsedError: string | undefined;
        if (!contentType.includes('text/html') && !rawErr.trim().startsWith('<')) {
          try {
            const errJson = JSON.parse(rawErr) as { error?: string };
            parsedError = errJson.error;
          } catch {
            parsedError = undefined;
          }
        }
        throw new Error(
          parsedError ||
            (lang === 'hi'
              ? `वेब सर्च चैटबॉट से कनेक्ट नहीं हो सका (${response.status})।`
              : `Could not reach Web Search Chatbot (${response.status}).`),
        );
      }

      if (contentType.includes('text/html')) {
        throw new Error(
          lang === 'hi'
            ? 'चैट सेवा अभी उपलब्ध नहीं है। कृपया सर्वर स्थिति जांचें।'
            : 'Chat service endpoint returned an unexpected HTML response.',
        );
      }

      if (contentType.includes('text/event-stream') && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let accumulated = '';
        let finalSources: ChatSourceLink[] = [];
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
              ? { ...msg, text: accumulated, sources: finalSources, searchedWeb }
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

  const title = lang === 'hi' ? 'Bharat WebBot · वेब खोज' : 'Bharat WebBot · Web Search';
  const triggerLabel = lang === 'hi' ? 'वेब सर्च चैट' : 'Web Search Chat';
  const welcomeText =
    lang === 'hi'
      ? 'नमस्ते! मैं Bharat WebBot हूँ — एक स्वतंत्र चैटबॉट। मैं आपके प्रश्न की जाँच करके भारत के ज्ञान भंडार और लाइव वेब सर्च (Wikipedia एवं DuckDuckGo) से तुरंत उत्तर व स्रोत लिंक देता हूँ।'
      : 'Namaste! I am Bharat WebBot — an independent chatbot. I check your request, search Bharat QuizVerse knowledge & our 5-day festival calendar, and run live web searches (Wikipedia & DuckDuckGo) to reply with verified links.';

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
                    (lang === 'hi' ? 'अनुरोध जाँच + लाइव वेब सर्च' : 'Request Check + Live Web Search')}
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
                onClick={() => setOpen(false)}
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
                  {msg.text || (loading ? (lang === 'hi' ? 'वेब खोज रहा है...' : 'Searching...') : '')}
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
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
          >
            <label htmlFor="web-search-chat-input" className="sr-only">
              {lang === 'hi' ? 'वेब पर खोजें और प्रश्न पूछें' : 'Search the web and ask a question'}
            </label>
            <input
              id="web-search-chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'प्रश्न लिखें — वेब व ज्ञान खोजें...'
                  : 'Ask anything — searches the web...'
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
          onClick={() => setOpen(true)}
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
