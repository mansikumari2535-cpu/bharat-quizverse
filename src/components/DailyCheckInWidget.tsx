import { useEffect, useMemo, useState } from 'react';
import { Check, Flame, Gift, Lock, Sparkles, Trophy } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { t } from '../data/translations';
import type { Lang } from '../types/bharat';
import { BADGE_TIER_COLORS } from '../utils/achievementBadges';
import {
  claimAndSaveDailyCheckIn,
  emitBadgeCelebration,
  getCheckInSummary,
  loadCheckInState,
  subscribeToCheckIn,
  type BadgeCelebrationItem,
  type CheckInState,
} from '../utils/dailyCheckIn';
import { getLocalDateKey } from '../utils/quizEngine';

interface DailyCheckInWidgetProps {
  lang: Lang;
  compact?: boolean;
  onClaimed?: () => void;
}

export function DailyCheckInWidget({ lang, compact = false, onClaimed }: DailyCheckInWidgetProps) {
  const prefersReduced = useReducedMotion();
  const [checkInState, setCheckInState] = useState<CheckInState>(() => loadCheckInState());
  const todayKey = getLocalDateKey();

  useEffect(() => {
    return subscribeToCheckIn(() => {
      setCheckInState(loadCheckInState());
    });
  }, []);

  const summary = useMemo(
    () => getCheckInSummary(checkInState, todayKey),
    [checkInState, todayKey],
  );

  const handleClaim = () => {
    if (!summary.canCheckInToday) return;
    const result = claimAndSaveDailyCheckIn(todayKey);
    if (!result.claimed) return;

    setCheckInState(result.state);
    const items: BadgeCelebrationItem[] = [];

    if (result.newlyUnlockedBadges.length > 0) {
      for (const badge of result.newlyUnlockedBadges) {
        items.push({
          id: badge.id,
          title: badge.title,
          description: badge.description,
          tier: badge.tier,
          emoji: badge.emoji,
          xpAwarded: badge.id === result.newlyUnlockedBadges[0].id ? result.totalXpAwarded : badge.bonusXp,
          streakCount: result.state.currentStreak,
          kind: 'badge',
          unlockedAt: new Date().toISOString(),
        });
      }
    } else {
      items.push({
        id: `checkin-day-${result.reward.day}-${todayKey}`,
        title: {
          en: `Day ${result.reward.day}: ${result.reward.label.en}`,
          hi: `दिन ${result.reward.day}: ${result.reward.label.hi}`,
        },
        description: {
          en: 'Awesome consistency! Come back tomorrow to keep your streak burning and unlock bigger rewards.',
          hi: 'शानदार नियमितता! अपनी स्ट्रीक बनाए रखने और बड़े पुरस्कार पाने के लिए कल फिर लौटें।',
        },
        tier: result.reward.isGrandPrize ? 'gold' : 'silver',
        emoji: result.reward.emoji,
        xpAwarded: result.totalXpAwarded,
        streakCount: result.state.currentStreak,
        kind: 'check-in',
        unlockedAt: new Date().toISOString(),
      });
    }

    emitBadgeCelebration(items);
    onClaimed?.();
  };

  const handleInspectBadge = (badge: CheckInBadgeView) => {
    emitBadgeCelebration([
      {
        id: badge.id,
        title: badge.title,
        description: badge.description,
        tier: badge.tier,
        emoji: badge.emoji,
        xpAwarded: badge.bonusXp,
        streakCount: badge.isUnlocked ? badge.streakRequired : undefined,
        kind: 'badge-preview',
        unlockedAt: badge.isUnlocked ? badge.unlockedAt ?? new Date().toISOString() : null,
        requirementLabel: {
          en: badge.isUnlocked
            ? `Unlocked at ${badge.streakRequired}-day streak · +${badge.bonusXp} XP Bonus`
            : `Reach a ${badge.streakRequired}-day check-in streak to unlock (+${badge.bonusXp} XP)`,
          hi: badge.isUnlocked
            ? `${badge.streakRequired}-दिन की स्ट्रीक पर अनलॉक · +${badge.bonusXp} XP बोनस`
            : `अनलॉक करने के लिए ${badge.streakRequired}-दिन की स्ट्रीक बनाएं (+${badge.bonusXp} XP)`,
        },
      },
    ]);
  };

  type CheckInBadgeView = (typeof summary.badges)[number];

  return (
    <section
      aria-label={lang === 'hi' ? 'दैनिक चेक-इन स्ट्रीक पुरस्कार' : 'Daily Check-In Streak Rewards'}
      className={`overflow-hidden rounded-3xl border-2 border-amber-300/80 bg-gradient-to-br from-[#FFFDF9] via-[#FFF7ED] to-[#F0FDFA] shadow-lg ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F97316] via-[#EC4899] to-[#8B5CF6] text-white shadow-md">
            <Gift className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h2
              className="text-lg font-bold text-[#0F2347] sm:text-xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {lang === 'hi' ? 'दैनिक चेक-इन पुरस्कार' : 'Daily Check-In Rewards'}
            </h2>
            <p className="text-xs text-slate-600">
              {lang === 'hi'
                ? 'प्रतिदिन आएं, XP कमाएं और स्ट्रीक बैज अनलॉक करें!'
                : 'Check in daily to grow your streak, earn XP & unlock milestone badges!'}
            </p>
          </div>
        </div>

        {/* Streak & XP Counters */}
        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-white/95 px-3 py-1.5 text-xs font-bold text-[#9A3412] shadow-xs">
            <Flame className="animate-flame-pulse h-4 w-4 text-[#D96B12]" aria-hidden="true" />
            <span className="tabular-nums">{summary.activeStreak}</span>
            <span>{lang === 'hi' ? 'दिन' : summary.activeStreak === 1 ? 'day' : 'days'}</span>
          </div>
          <div className="inline-flex items-center gap-1 rounded-xl border border-emerald-300 bg-white/95 px-3 py-1.5 text-xs font-bold text-emerald-800 shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            <span className="tabular-nums">{summary.totalXp} XP</span>
          </div>
        </div>
      </div>

      {/* 7-Day Visual Reward Track */}
      <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-7">
        {summary.slots.map((slot) => {
          const isToday = slot.status === 'today';
          const isClaimed = slot.status === 'claimed';
          return (
            <motion.div
              key={slot.reward.day}
              whileHover={prefersReduced ? undefined : { y: -3, scale: 1.04 }}
              transition={{ duration: 0.18 }}
              className={`relative flex flex-col items-center justify-between rounded-2xl border-2 px-1.5 py-2.5 text-center transition-colors ${
                isClaimed
                  ? 'border-emerald-300 bg-gradient-to-b from-emerald-50 to-teal-50 text-emerald-900'
                  : isToday
                    ? 'border-[#F97316] bg-gradient-to-b from-amber-50 to-orange-100 text-[#9A3412] shadow-[0_0_0_3px_rgba(249,115,22,0.18)]'
                    : slot.reward.isGrandPrize
                      ? 'border-purple-300 bg-gradient-to-b from-purple-50 to-amber-50 text-[#0F2347]'
                      : 'border-slate-200 bg-white/85 text-slate-600'
              } ${slot.reward.isGrandPrize ? 'col-span-2 sm:col-span-1' : ''}`}
            >
              <span className="text-[10px] font-bold uppercase tracking-wide">
                {lang === 'hi' ? `दिन ${slot.reward.day}` : `Day ${slot.reward.day}`}
              </span>
              <span className="my-1 text-2xl leading-none" aria-hidden="true">
                {isClaimed ? (
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-white">
                    <Check className="h-4 w-4" />
                  </span>
                ) : (
                  slot.reward.emoji
                )}
              </span>
              <span className="text-[11px] font-bold tabular-nums">+{slot.reward.xp} XP</span>
            </motion.div>
          );
        })}
      </div>

      {/* Claim Action Row */}
      <div className="mt-4 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <div className="text-xs font-medium text-slate-700">
          {summary.checkedInToday ? (
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
              <Check className="h-4 w-4" aria-hidden="true" />
              {lang === 'hi'
                ? 'आज का पुरस्कार मिल गया! अपनी स्ट्रीक बढ़ाने के लिए कल वापस आएं।'
                : "Today's reward claimed! Return tomorrow to keep your streak growing."}
            </span>
          ) : (
            <span>
              {lang === 'hi'
                ? `आज का पुरस्कार: ${summary.todayReward.emoji} ${summary.todayReward.label.hi} (+${summary.todayReward.xp} XP)`
                : `Today's Reward: ${summary.todayReward.emoji} ${summary.todayReward.label.en} (+${summary.todayReward.xp} XP)`}
            </span>
          )}
        </div>

        <button
          type="button"
          data-sound="custom"
          disabled={!summary.canCheckInToday}
          onClick={handleClaim}
          className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white transition-all ${
            summary.canCheckInToday
              ? 'btn-3d-saffron cursor-pointer'
              : 'cursor-not-allowed border border-emerald-300 bg-emerald-600/85 opacity-90'
          }`}
        >
          {summary.canCheckInToday ? (
            <>
              <Gift className="h-4 w-4" aria-hidden="true" />
              <span>
                {lang === 'hi'
                  ? `दिन ${summary.todayReward.day} पुरस्कार लें`
                  : `Claim Day ${summary.todayReward.day} (+${summary.todayReward.xp} XP)`}
              </span>
            </>
          ) : (
            <>
              <Trophy className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'hi' ? 'आज चेक-इन पूर्ण' : 'Checked In Today'}</span>
            </>
          )}
        </button>
      </div>

      {/* Interactive Check-In Milestone Badges Strip */}
      <div className="mt-4 border-t border-amber-200/80 pt-3.5">
        <p className="mb-2 text-[11px] font-bold tracking-wide text-slate-600 uppercase">
          {lang === 'hi'
            ? 'चेक-इन माइलस्टोन बैज (विवरण के लिए टैप करें)'
            : 'Streak Milestone Badges (tap any badge)'}
        </p>
        <div className="flex flex-wrap gap-2">
          {summary.badges.map((badge) => {
            const tierStyle = BADGE_TIER_COLORS[badge.tier];
            return (
              <motion.button
                key={badge.id}
                type="button"
                whileHover={prefersReduced ? undefined : { scale: 1.06, y: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                onClick={() => handleInspectBadge(badge)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-left text-xs font-semibold transition-all ${
                  badge.isUnlocked
                    ? `bg-gradient-to-r shadow-xs ${tierStyle.border} ${tierStyle.bg} ${tierStyle.text}`
                    : 'border-slate-200 bg-white/75 text-slate-500 hover:border-amber-300'
                }`}
              >
                <span className={badge.isUnlocked ? 'text-base' : 'text-base grayscale opacity-60'} aria-hidden="true">
                  {badge.emoji}
                </span>
                <span>{t(badge.title, lang)}</span>
                {badge.isUnlocked ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Lock className="h-3 w-3 text-slate-400" aria-hidden="true" />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
