import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Cookie } from 'lucide-react';
import type { Lang } from '../types/bharat';
import { buildPath } from '../utils/routing';

const COOKIE_NOTICE_KEY = 'bharat_cookie_notice_v1';

interface CookieConsentBannerProps {
  lang: Lang;
  onNavigate: (path: string) => void;
}

export function CookieConsentBanner({ lang, onNavigate }: CookieConsentBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COOKIE_NOTICE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(false);
    }
  }, []);

  const handleChoice = (choice: 'accepted' | 'essential') => {
    try {
      window.localStorage.setItem(COOKIE_NOTICE_KEY, choice);
    } catch {
      // Ignore storage quota errors
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.aside
          key="cookie-consent-banner"
          role="region"
          aria-label={lang === 'hi' ? 'कुकी और गोपनीयता सूचना' : 'Cookie and privacy notice'}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-4 right-4 z-30 rounded-2xl border border-amber-200/90 bg-white/97 p-4 shadow-xl backdrop-blur-md sm:right-auto sm:max-w-md"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-[#D96B12]">
              <Cookie className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1 text-xs leading-relaxed text-slate-600">
              <p className="font-semibold text-[#0F2347]">
                {lang === 'hi' ? 'कुकीज़ एवं गोपनीयता सूचना' : 'Cookies & Privacy Notice'}
              </p>
              <p className="mt-1">
                {lang === 'hi' ? (
                  <>
                    हम क्विज़ प्रगति सहेजने के लिए स्थानीय स्टोरेज और Google AdSense विज्ञापन दिखाने के
                    लिए कुकीज़ का उपयोग कर सकते हैं।{' '}
                  </>
                ) : (
                  <>
                    We use local storage to save your quiz progress and may use Google AdSense
                    cookies to keep this site free.{' '}
                  </>
                )}
                <a
                  href={buildPath('/privacy-policy', lang)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(buildPath('/privacy-policy', lang));
                  }}
                  className="font-semibold text-[#D96B12] underline hover:text-[#B45309]"
                >
                  {lang === 'hi' ? 'गोपनीयता नीति' : 'Privacy Policy'}
                </a>
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleChoice('accepted')}
                  className="btn-3d-navy rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white"
                >
                  {lang === 'hi' ? 'स्वीकार करें' : 'Accept All'}
                </button>
                <button
                  type="button"
                  onClick={() => handleChoice('essential')}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {lang === 'hi' ? 'केवल आवश्यक' : 'Essential Only'}
                </button>
              </div>
            </div>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
