import { useEffect, useState } from 'react';
import { Award, ChevronRight, Flame, Lock, PartyPopper, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { t } from '../data/translations';
import type { Lang } from '../types/bharat';
import { BADGE_TIER_COLORS } from '../utils/achievementBadges';
import {
  subscribeToBadgeCelebrations,
  type BadgeCelebrationItem,
} from '../utils/dailyCheckIn';
import { triggerFestiveCelebration } from '../utils/festiveConfetti';
import {
  isStreakMilestoneCount,
  playBadgeUnlockSound,
  playCheckInSound,
  playStreakMilestoneSound,
} from '../utils/soundEffects';

interface BadgeUnlockPopupProps {
  lang: Lang;
  initialQueue?: BadgeCelebrationItem[];
}

function playCelebrationAudioForItem(item: BadgeCelebrationItem | undefined): void {
  if (!item) return;
  if (item.kind === 'badge') {
    playBadgeUnlockSound();
  } else if (item.kind === 'check-in') {
    if (typeof item.streakCount === 'number' && isStreakMilestoneCount(item.streakCount)) {
      playStreakMilestoneSound();
    } else {
      playCheckInSound();
    }
  }
}

export function BadgeUnlockPopup({ lang, initialQueue = [] }: BadgeUnlockPopupProps) {
  const prefersReduced = useReducedMotion();
  const [queue, setQueue] = useState<BadgeCelebrationItem[]>(initialQueue);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (initialQueue.length > 0) {
      const first = initialQueue[0];
      playCelebrationAudioForItem(first);
      if (first?.kind === 'badge') {
        triggerFestiveCelebration(0.5, 0.38, 85);
      } else if (first?.kind === 'check-in') {
        triggerFestiveCelebration(0.5, 0.4, 60);
      }
    }
  }, []);

  useEffect(() => {
    return subscribeToBadgeCelebrations((items) => {
      setQueue(items);
      setIndex(0);
      const first = items[0];
      playCelebrationAudioForItem(first);
      if (first?.kind === 'badge') {
        triggerFestiveCelebration(0.5, 0.38, 85);
      } else if (first?.kind === 'check-in') {
        triggerFestiveCelebration(0.5, 0.4, 60);
      }
    });
  }, []);

  const active = queue[index] ?? null;

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQueue([]);
        setIndex(0);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [active]);

  const handleClose = () => {
    setQueue([]);
    setIndex(0);
  };

  const handleNext = () => {
    if (index + 1 < queue.length) {
      const nextItem = queue[index + 1];
      setIndex(index + 1);
      playCelebrationAudioForItem(nextItem);
      if (nextItem.kind === 'badge') {
        triggerFestiveCelebration(0.5, 0.38, 80);
      } else if (nextItem.kind === 'check-in') {
        triggerFestiveCelebration(0.5, 0.4, 55);
      }
    } else {
      handleClose();
    }
  };

  const handleReplay = () => {
    if (!active) return;
    if (active.kind === 'check-in' || active.kind === 'badge') {
      playCelebrationAudioForItem(active);
    } else {
      playBadgeUnlockSound();
    }
    triggerFestiveCelebration(0.5, 0.4, 80);
  };

  const tierStyle = active ? BADGE_TIER_COLORS[active.tier] : null;
  const isLockedPreview = active?.kind === 'badge-preview' && !active.unlockedAt;

  return (
    <AnimatePresence>
      {active && tierStyle ? (
        <motion.div
          key="badge-popup-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={handleClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#091730]/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="badge-celebration-title"
        >
          <motion.div
            key={`${active.id}-${index}`}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.72, y: 28, rotate: -3 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 18 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm overflow-hidden rounded-3xl border-2 border-amber-300/90 bg-gradient-to-b from-[#FFFDF9] via-white to-[#FFF7ED] p-6 text-center shadow-[0_28px_70px_-16px_rgba(9,23,48,0.55)]"
          >
            {/* Rotating Radiant Celebration Rays */}
            {!isLockedPreview && !prefersReduced ? (
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full opacity-35"
                style={{
                  background:
                    'repeating-conic-gradient(from 0deg, rgba(245,158,11,0.55) 0deg 14deg, transparent 14deg 30deg)',
                }}
              />
            ) : null}

            {/* Close button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label={lang === 'hi' ? 'बंद करें' : 'Close popup'}
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-600 shadow-xs hover:bg-slate-100"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Header eyebrow */}
            <div className="relative z-10 mb-3 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F97316] via-[#EC4899] to-[#8B5CF6] px-3 py-1 text-[11px] font-bold tracking-wide text-white uppercase shadow-sm">
              {isLockedPreview ? (
                <Lock className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Sparkles className="h-3 w-3" aria-hidden="true" />
              )}
              <span>
                {active.kind === 'check-in'
                  ? lang === 'hi'
                    ? 'दैनिक पुरस्कार प्राप्त!'
                    : 'Daily Reward Claimed!'
                  : isLockedPreview
                    ? lang === 'hi'
                      ? 'अनलॉक होने वाला बैज'
                      : 'Locked Milestone Badge'
                    : lang === 'hi'
                      ? 'नया बैज अनलॉक!'
                      : 'Badge Unlocked!'}
              </span>
            </div>

            {/* Interactive 3D Medallion */}
            <motion.div
              whileHover={prefersReduced ? undefined : { scale: 1.12, rotate: [0, -8, 8, 0] }}
              whileTap={prefersReduced ? undefined : { scale: 0.94 }}
              transition={{ duration: 0.35 }}
              onClick={handleReplay}
              data-sound="custom"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleReplay();
                }
              }}
              aria-label={lang === 'hi' ? 'उत्सव फिर चलाएं' : 'Replay celebration'}
              className={`relative z-10 mx-auto my-3 flex h-28 w-28 cursor-pointer items-center justify-center rounded-full border-4 bg-gradient-to-br shadow-xl ${tierStyle.border} ${tierStyle.bg} ${tierStyle.glow} ${
                isLockedPreview ? 'grayscale opacity-75' : ''
              }`}
            >
              <span className="text-5xl select-none" aria-hidden="true">
                {active.emoji}
              </span>
              {!isLockedPreview ? (
                <motion.span
                  aria-hidden="true"
                  animate={prefersReduced ? undefined : { scale: [1, 1.35, 1], opacity: [0.9, 0.4, 0.9] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  className="pointer-events-none absolute -right-1 -top-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-400 text-white shadow-md"
                >
                  <Award className="h-4 w-4" />
                </motion.span>
              ) : null}
            </motion.div>

            {/* Tier chip */}
            <div className="relative z-10 mb-2 flex flex-wrap items-center justify-center gap-2">
              <span className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-[11px] font-bold uppercase ${tierStyle.badgeBg}`}>
                {t(tierStyle.label, lang)}
              </span>
              {typeof active.xpAwarded === 'number' && active.xpAwarded > 0 ? (
                <span className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                  +{active.xpAwarded} XP
                </span>
              ) : null}
              {typeof active.streakCount === 'number' && active.streakCount > 0 ? (
                <span className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-[#9A3412]">
                  <Flame className="h-3 w-3 text-[#D96B12]" aria-hidden="true" />
                  <span>
                    {active.streakCount}{' '}
                    {lang === 'hi' ? 'दिन की स्ट्रीक' : 'Day Streak'}
                  </span>
                </span>
              ) : null}
            </div>

            <h2
              id="badge-celebration-title"
              className="relative z-10 text-2xl font-bold text-[#0F2347]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(active.title, lang)}
            </h2>
            <p className="relative z-10 mt-2 text-sm leading-relaxed text-slate-600">
              {t(active.description, lang)}
            </p>
            {active.requirementLabel ? (
              <p className="relative z-10 mt-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700">
                {t(active.requirementLabel, lang)}
              </p>
            ) : null}

            {/* Actions */}
            <div className="relative z-10 mt-5 flex flex-wrap items-center justify-center gap-2.5">
              {!isLockedPreview ? (
                <button
                  type="button"
                  data-sound="custom"
                  onClick={handleReplay}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-bold text-[#9A3412] hover:bg-amber-100"
                >
                  <PartyPopper className="h-4 w-4" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'फिर जश्न मनाएं' : 'Celebrate!'}</span>
                </button>
              ) : null}
              <button
                type="button"
                onClick={handleNext}
                className="btn-3d-saffron inline-flex min-h-11 items-center gap-1.5 rounded-xl px-5 py-2 text-xs font-bold text-white"
              >
                <span>
                  {index + 1 < queue.length
                    ? lang === 'hi'
                      ? `अगला बैज (${index + 1}/${queue.length})`
                      : `Next Badge (${index + 1}/${queue.length})`
                    : lang === 'hi'
                      ? 'शानदार!'
                      : 'Awesome!'}
                </span>
                {index + 1 < queue.length ? (
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                ) : null}
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
