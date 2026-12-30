import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Share2 } from 'lucide-react';
import type { Lang } from '../types/bharat';
import {
  buildShareSnippet,
  copyTextToClipboard,
  type QuizScoreSummary,
  type ShareSnippetStyle,
} from '../utils/quizEngine';

interface ShareResultSnippetProps {
  quizTitle: string;
  summary: QuizScoreSummary;
  lang: Lang;
  dateKey: string;
  questionOutcomes?: boolean[];
  streakDays?: number;
  unlockedBadgeTitle?: string;
  shareUrl?: string;
}

export function ShareResultSnippet({
  quizTitle,
  summary,
  lang,
  dateKey,
  questionOutcomes,
  streakDays,
  unlockedBadgeTitle,
  shareUrl,
}: ShareResultSnippetProps) {
  const [snippetStyle, setSnippetStyle] = useState<ShareSnippetStyle>('detailed');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [shareStatus, setShareStatus] = useState<'idle' | 'shared' | 'error'>('idle');

  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const snippetText = useMemo(
    () =>
      buildShareSnippet({
        quizTitle,
        summary,
        lang,
        dateKey,
        style: snippetStyle,
        questionOutcomes,
        streakDays,
        unlockedBadgeTitle,
        shareUrl,
      }),
    [quizTitle, summary, lang, dateKey, snippetStyle, questionOutcomes, streakDays, unlockedBadgeTitle, shareUrl],
  );

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(snippetText);
    setCopyStatus(ok ? 'copied' : 'error');
    window.setTimeout(() => setCopyStatus('idle'), 2600);
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({
        title: `${quizTitle} — Bharat QuizVerse`,
        text: snippetText,
      });
      setShareStatus('shared');
      window.setTimeout(() => setShareStatus('idle'), 2600);
    } catch (err) {
      // User dismissed the native share sheet — stay quiet
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      setShareStatus('error');
      window.setTimeout(() => setShareStatus('idle'), 2800);
    }
  };

  return (
    <section
      aria-labelledby="share-snippet-heading"
      className="mt-6 rounded-2xl border border-amber-200/80 bg-gradient-to-br from-[#FFFBF5] via-white to-[#F0FDFA]/60 p-5 shadow-xs sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3
            id="share-snippet-heading"
            className="text-base font-bold text-[#0F2347] sm:text-lg"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {lang === 'hi' ? 'अपना स्कोर स्निपेट साझा करें' : 'Share Your Score Snippet'}
          </h3>
          <p className="mt-0.5 text-xs text-slate-600">
            {lang === 'hi'
              ? 'कॉपी करने या अपने डिवाइस से सीधे साझा करने के लिए तैयार संदेश।'
              : 'Ready-to-post summary with your score, quiz title, and accuracy row.'}
          </p>
        </div>

        {/* Compact / Detailed toggle with shared sliding pill */}
        <div
          role="group"
          aria-label={lang === 'hi' ? 'स्निपेट प्रारूप चुनें' : 'Choose snippet format'}
          className="relative inline-flex rounded-lg border border-amber-200 bg-white p-0.5 shadow-2xs"
        >
          {(['detailed', 'compact'] as const).map((option) => {
            const active = snippetStyle === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => {
                  setSnippetStyle(option);
                  setCopyStatus('idle');
                }}
                aria-pressed={active}
                className={`relative z-10 rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                  active ? 'text-white' : 'text-slate-600 hover:text-[#0F2347]'
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="share-snippet-style-pill"
                    transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-md bg-gradient-to-r from-[#0F2347] to-[#1E3A8A]"
                  />
                ) : null}
                {option === 'detailed'
                  ? lang === 'hi'
                    ? 'विस्तृत'
                    : 'Detailed'
                  : lang === 'hi'
                    ? 'संक्षिप्त'
                    : 'Compact'}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live neat text snippet preview */}
      <div className="mt-4 rounded-xl border border-slate-200/90 bg-white p-4 shadow-inner">
        <pre
          tabIndex={0}
          aria-label={lang === 'hi' ? 'साझा करने योग्य स्कोर टेक्स्ट' : 'Shareable score text snippet'}
          className="select-all whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[#0F2347] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B12]"
        >
          {snippetText}
        </pre>
      </div>

      {/* Copy & Native Share actions */}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
            copyStatus === 'copied'
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
              : copyStatus === 'error'
                ? 'border-rose-300 bg-rose-50 text-rose-800'
                : 'border-[#0F2347]/20 bg-white text-[#0F2347] hover:border-[#0F2347] hover:bg-slate-50'
          }`}
        >
          {copyStatus === 'copied' ? (
            <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4" aria-hidden="true" />
          )}
          <span>
            {copyStatus === 'copied'
              ? lang === 'hi'
                ? 'कॉपी हो गया!'
                : 'Copied!'
              : copyStatus === 'error'
                ? lang === 'hi'
                  ? 'कॉपी विफल — ऊपर से चुनें'
                  : 'Copy failed — select above'
                : lang === 'hi'
                  ? 'क्लिपबोर्ड पर कॉपी करें'
                  : 'Copy to Clipboard'}
          </span>
        </button>

        {canNativeShare ? (
          <button
            type="button"
            onClick={handleNativeShare}
            className="btn-3d-saffron inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
          >
            {shareStatus === 'shared' ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Share2 className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {shareStatus === 'shared'
                ? lang === 'hi'
                  ? 'साझा किया गया!'
                  : 'Shared!'
                : lang === 'hi'
                  ? 'डिवाइस से साझा करें'
                  : 'Share via Device'}
            </span>
          </button>
        ) : (
          <span className="text-xs text-slate-500">
            {lang === 'hi'
              ? 'यह ब्राउज़र नेटिव शेयर मेनू सपोर्ट नहीं करता — ऊपर से कॉपी करें।'
              : 'Native share menu isn’t available in this browser — use Copy to Clipboard.'}
          </span>
        )}

        <span role="status" aria-live="polite" className="sr-only">
          {copyStatus === 'copied'
            ? lang === 'hi'
              ? 'स्कोर स्निपेट क्लिपबोर्ड पर कॉपी हो गया।'
              : 'Score snippet copied to clipboard.'
            : shareStatus === 'error'
              ? lang === 'hi'
                ? 'शेयर मेनू नहीं खुल सका।'
                : 'Could not open share dialog.'
              : ''}
        </span>
      </div>

      {shareStatus === 'error' ? (
        <p className="mt-2 text-xs font-medium text-rose-700">
          {lang === 'hi'
            ? 'नेटिव शेयर उपलब्ध नहीं हो सका — कृपया कॉपी बटन का उपयोग करें।'
            : 'Couldn’t open the share sheet here — please use Copy to Clipboard instead.'}
        </p>
      ) : null}
    </section>
  );
}
