import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Send, Sparkles, Trash2, X } from 'lucide-react';
import type { Lang } from '../types/bharat';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface GeminiChatbotProps {
  lang: Lang;
  pageTitle?: string;
  quizTitle?: string;
}

const STARTER_PROMPTS: Record<Lang, string[]> = {
  en: [
    'Which Indian festival opens 5 days before its main date next?',
    'Give me a memory trick for India’s 28 states & capitals',
    'Tell me about India’s 8 classical dance forms',
  ],
  hi: [
    'अगला कौन सा भारतीय त्योहार मुख्य तिथि से 5 दिन पहले शुरू होता है?',
    'भारत के 28 राज्यों और राजधानियों को याद रखने की ट्रिक बताएं',
    'भारत के 8 शास्त्रीय नृत्यों के बारे में बताएं',
  ],
};

export function GeminiChatbot({ lang, pageTitle, quizTitle }: GeminiChatbotProps) {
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
              ? `Gemini चैटबॉट से कनेक्ट नहीं हो सका (${response.status})।`
              : `Could not reach Gemini Chatbot (${response.status}).`),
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

            let eventPayload: { delta?: string; error?: string; done?: boolean };
            try {
              eventPayload = JSON.parse(jsonText) as {
                delta?: string;
                error?: string;
                done?: boolean;
              };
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
          }
        }

        if (!accumulated.trim()) {
          setMessages((prev) => prev.filter((msg) => msg.id !== modelMsgId));
          throw new Error(
            lang === 'hi'
              ? 'Gemini से कोई उत्तर प्राप्त नहीं हुआ। कृपया पुनः प्रयास करें।'
              : 'No reply was returned by Gemini. Please try again.',
          );
        }
        return;
      }

      const rawBody = await response.text();
      let data: { reply?: string; error?: string } | null = null;
      try {
        data = JSON.parse(rawBody) as { reply?: string; error?: string };
      } catch {
        data = null;
      }

      if (data?.reply) {
        setMessages((prev) => [
          ...prev,
          { id: modelMsgId, role: 'model', text: data.reply! },
        ]);
        return;
      }

      throw new Error(
        data?.error ||
          (lang === 'hi'
            ? 'Gemini से उत्तर प्राप्त करने में त्रुटि हुई।'
            : 'Could not get a response from Gemini.'),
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
            ? 'Gemini चैटबॉट से कनेक्ट करने में समस्या आई।'
            : 'Failed to reach Gemini Chatbot.',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const title = lang === 'hi' ? 'Gemini चैटबॉट' : 'Gemini Chatbot';
  const triggerLabel = lang === 'hi' ? 'Gemini चैट' : 'Gemini Chat';
  const welcomeText =
    lang === 'hi'
      ? 'नमस्ते! मैं Gemini चैटबॉट हूँ। भारत के त्योहारों, राज्यों व राजधानियों, स्मारकों, इतिहास, व्यंजनों या किसी भी क्विज़ संकेत के बारे में पूछें।'
      : 'Namaste! I am the Gemini Chatbot. Ask me about Indian festivals, states & capitals, UNESCO monuments, regional food, or quiz clues.';

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {open ? (
        <section
          aria-label={title}
          className="flex h-[480px] max-h-[80vh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-indigo-200 bg-white shadow-2xl sm:w-[390px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-[#0F2347] via-[#1E3A8A] to-[#D96B12] px-4 py-3 text-white">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15">
                <Sparkles className="h-4 w-4 text-amber-300" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-sm font-bold">{title}</h2>
                {quizTitle || pageTitle ? (
                  <p className="truncate text-[11px] text-amber-100">{quizTitle || pageTitle}</p>
                ) : null}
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
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#FAFAF8] p-4">
            <div className="rounded-xl border border-indigo-100 bg-white p-3 text-xs leading-relaxed text-[#0F2347] shadow-xs">
              {welcomeText}
            </div>

            {messages.length === 0 ? (
              <div className="space-y-2 pt-1">
                <p className="text-[11px] font-semibold text-slate-600">
                  {lang === 'hi' ? 'सुझाए गए प्रश्न:' : 'Try asking:'}
                </p>
                <div className="flex flex-col gap-1.5">
                  {STARTER_PROMPTS[lang].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="min-h-10 rounded-lg border border-amber-200 bg-[#FFF7ED] px-3 py-2 text-left text-xs font-medium text-[#7C2D12] transition-colors hover:border-[#D96B12] hover:bg-amber-100/70 focus-visible:outline-2 focus-visible:outline-[#D96B12]"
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
                  {msg.text || (loading ? (lang === 'hi' ? 'लिख रहा है...' : 'Writing...') : '')}
                </div>
              </div>
            ))}

            {loading && messages[messages.length - 1]?.role === 'user' ? (
              <div className="flex justify-start">
                <div className="rounded-xl border border-amber-200 bg-[#FFF7ED] px-3.5 py-2 text-xs font-medium text-[#B85408]">
                  {lang === 'hi' ? 'Gemini सोच रहा है...' : 'Gemini is thinking...'}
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
            <label htmlFor="gemini-chat-input" className="sr-only">
              {lang === 'hi' ? 'Gemini से प्रश्न पूछें' : 'Ask Gemini Chatbot'}
            </label>
            <input
              id="gemini-chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'Gemini से भारत या क्विज़ के बारे में पूछें...'
                  : 'Ask Gemini about India or a quiz clue...'
              }
              className="min-h-10 flex-1 rounded-lg border border-slate-300 bg-[#FAFAF8] px-3 py-2 text-xs text-[#0F2347] placeholder:text-slate-500 focus:border-[#D96B12] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label={lang === 'hi' ? 'भेजें' : 'Send'}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D96B12] text-white transition-colors hover:bg-[#B85408] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2347] disabled:cursor-not-allowed disabled:opacity-50"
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
          className="btn-3d-navy inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-3 text-xs font-semibold text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B12]"
        >
          <Sparkles className="h-4 w-4 text-amber-300" aria-hidden="true" />
          <span>{triggerLabel}</span>
        </button>
      )}
    </div>
  );
}
