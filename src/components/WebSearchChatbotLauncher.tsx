import { Suspense, lazy, useState } from 'react';
import { Search } from 'lucide-react';
import type { Lang } from '../types/bharat';
import { playMenuOpenSound } from '../utils/soundEffects';

interface WebSearchChatbotLauncherProps {
  lang: Lang;
  pageTitle?: string;
  quizTitle?: string;
  onNavigate?: (path: string) => void;
}

const LazyWebSearchChatbot = lazy(() =>
  import('./WebSearchChatbot').then((m) => ({ default: m.WebSearchChatbot })),
);

/**
 * Ultra-lightweight floating chat trigger that keeps WebSearchChatbot,
 * assistantTools, and offline article/festival lookup indexes completely
 * out of the initial page bundle until the visitor opens the assistant.
 */
export function WebSearchChatbotLauncher({
  lang,
  pageTitle,
  quizTitle,
  onNavigate,
}: WebSearchChatbotLauncherProps) {
  const [activated, setActivated] = useState(false);

  if (activated) {
    return (
      <Suspense fallback={null}>
        <LazyWebSearchChatbot
          lang={lang}
          pageTitle={pageTitle}
          quizTitle={quizTitle}
          onNavigate={onNavigate}
          initialOpen
        />
      </Suspense>
    );
  }

  const title = 'Bharat WebBot';
  const triggerLabel = lang === 'hi' ? 'वेब सर्च चैट' : 'Web Search Chat';

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      <button
        type="button"
        data-sound="custom"
        onClick={() => {
          playMenuOpenSound();
          setActivated(true);
        }}
        aria-label={title}
        className="btn-3d-teal animate-pulse-ring inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-3 text-xs font-semibold text-white whitespace-nowrap transition-transform hover:scale-105 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2347]"
      >
        <Search className="h-4 w-4 text-amber-200" aria-hidden="true" />
        <span>{triggerLabel}</span>
      </button>
    </div>
  );
}
