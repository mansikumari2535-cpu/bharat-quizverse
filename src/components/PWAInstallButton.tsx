import { useState } from 'react';
import { Download, Share, Smartphone, WifiOff, X } from 'lucide-react';
import type { Lang } from '../types/bharat';
import { useOnlineStatus, usePWAInstall } from '../utils/usePWAInstall';

interface PWAInstallButtonProps {
  lang: Lang;
  compact?: boolean;
  className?: string;
}

export function PWAInstallButton({
  lang,
  compact = false,
  className = '',
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => {
          void install();
        }}
        title={lang === 'hi' ? 'ऑफ़लाइन ऐप इंस्टॉल करें' : 'Install Bharat QuizVerse App'}
        aria-label={lang === 'hi' ? 'ऑफ़लाइन ऐप इंस्टॉल करें' : 'Install Bharat QuizVerse App'}
        className={`inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#0F2347] to-[#1E3A8A] px-3 py-2 text-xs font-bold text-white shadow-xs transition-all hover:from-[#163161] hover:to-[#1D4ED8] ${className}`}
      >
        <Download className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
        <span className={compact ? 'hidden sm:inline' : ''}>
          {lang === 'hi' ? 'ऐप इंस्टॉल करें' : 'Install App'}
        </span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          title={lang === 'hi' ? 'iPhone / iPad पर जोड़ें' : 'Install on iPhone / iPad'}
          aria-label={lang === 'hi' ? 'iPhone / iPad पर जोड़ें' : 'Install on iPhone / iPad'}
          className={`inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50/90 px-3 py-2 text-xs font-bold text-[#0F2347] shadow-xs transition-colors hover:bg-amber-100 ${className}`}
        >
          <Smartphone className="h-3.5 w-3.5 shrink-0 text-[#D96B12]" aria-hidden="true" />
          <span className={compact ? 'hidden sm:inline' : ''}>
            {lang === 'hi' ? 'ऐप जोड़ें' : 'Get App'}
          </span>
        </button>

        {showIOSGuide ? (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#091730]/60 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-pwa-install-title"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-2xl border border-amber-200 bg-white p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-[#D96B12]">
                    <Smartphone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3
                    id="ios-pwa-install-title"
                    className="text-base font-bold text-[#0F2347]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {lang === 'hi'
                      ? 'iPhone / iPad पर इंस्टॉल करें'
                      : 'Install on iPhone / iPad'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={lang === 'hi' ? 'बंद करें' : 'Close'}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F2347] text-[11px] font-bold text-white">
                    1
                  </span>
                  <span>
                    {lang === 'hi' ? (
                      <>
                        Safari टूलबार में{' '}
                        <strong className="inline-flex items-center gap-1 text-[#0F2347]">
                          <Share className="h-3.5 w-3.5" aria-hidden="true" /> Share
                        </strong>{' '}
                        बटन दबाएं।
                      </>
                    ) : (
                      <>
                        Tap the{' '}
                        <strong className="inline-flex items-center gap-1 text-[#0F2347]">
                          <Share className="h-3.5 w-3.5" aria-hidden="true" /> Share
                        </strong>{' '}
                        button in Safari’s toolbar.
                      </>
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D96B12] text-[11px] font-bold text-white">
                    2
                  </span>
                  <span>
                    {lang === 'hi' ? (
                      <>
                        नीचे स्क्रॉल करें और{' '}
                        <strong className="text-[#0F2347]">Add to Home Screen</strong> चुनें।
                      </>
                    ) : (
                      <>
                        Scroll down and tap{' '}
                        <strong className="text-[#0F2347]">Add to Home Screen</strong>.
                      </>
                    )}
                  </span>
                </li>
              </ol>

              <p className="mt-3 rounded-lg bg-amber-50/70 px-3 py-2 text-xs text-slate-600">
                {lang === 'hi'
                  ? 'इंस्टॉल के बाद ज्ञान केंद्र गाइड और क्विज़ ऑफ़लाइन भी खुलेंगे।'
                  : 'Once installed, Knowledge Hub study guides and downloaded quizzes remain accessible offline.'}
              </p>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="btn-3d-navy mt-4 w-full rounded-xl py-2.5 text-sm font-bold text-white"
              >
                {lang === 'hi' ? 'समझ गया' : 'Got it'}
              </button>
            </div>
          </div>
        ) : null}
      </>
    );
  }

  return null;
}

export function OfflineIndicator({ lang }: { lang: Lang }) {
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl border border-amber-300 bg-[#0F2347] px-3.5 py-2 text-xs font-semibold text-white shadow-lg"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
      <span>
        {lang === 'hi'
          ? 'ऑफ़लाइन मोड — कैश्ड अध्ययन और क्विज़ उपलब्ध हैं'
          : 'Offline Mode — Cached study guides & quizzes ready'}
      </span>
    </div>
  );
}
