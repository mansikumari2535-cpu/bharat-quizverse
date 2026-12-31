import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Crown,
  Flame,
  Globe,
  GraduationCap,
  Landmark,
  Library,
  Lock,
  Scroll,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Target,
  Trophy,
  Utensils,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { UI_COPY, t } from '../data/translations';
import type {
  AchievementBadge,
  BadgeCategory,
  BadgeTier,
  Lang,
  UserProgressState,
} from '../types/bharat';
import {
  BADGE_CATEGORY_META,
  BADGE_TIER_COLORS,
  computeBadgeXp,
  evaluateUserBadges,
  getBadgeCelebrationEmoji,
  getBadgeCollectorRank,
  getBadgeTierSummary,
  getNextClosestBadges,
} from '../utils/achievementBadges';
import { emitBadgeCelebration } from '../utils/dailyCheckIn';
import { buildPath } from '../utils/routing';
import { AnimatedNumber, MotionStaggerGrid, MotionStaggerItem } from './MotionPrimitives';
import { Tilt3DCard } from './Tilt3DCard';

interface AchievementBadgeShowcaseProps {
  lang: Lang;
  progress: UserProgressState;
  dateKey: string;
  onNavigate: (path: string) => void;
}

const TIER_ORDER: BadgeTier[] = ['bronze', 'silver', 'gold', 'diamond'];
const CATEGORY_ORDER: BadgeCategory[] = [
  'mastery',
  'streak',
  'knowledge',
  'history',
  'culture',
  'monuments',
  'geography',
  'food',
];

function renderBadgeIcon(iconName: string, className = 'h-6 w-6') {
  switch (iconName) {
    case 'Scroll':
      return <Scroll className={className} aria-hidden="true" />;
    case 'Utensils':
      return <Utensils className={className} aria-hidden="true" />;
    case 'Landmark':
      return <Landmark className={className} aria-hidden="true" />;
    case 'Compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'Sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'Flame':
      return <Flame className={className} aria-hidden="true" />;
    case 'Trophy':
      return <Trophy className={className} aria-hidden="true" />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'GraduationCap':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'BookOpen':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'Library':
      return <Library className={className} aria-hidden="true" />;
    case 'Crown':
      return <Crown className={className} aria-hidden="true" />;
    case 'Globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'Zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'Target':
      return <Target className={className} aria-hidden="true" />;
    case 'Sun':
      return <Sun className={className} aria-hidden="true" />;
    case 'Star':
      return <Star className={className} aria-hidden="true" />;
    default:
      return <Award className={className} aria-hidden="true" />;
  }
}

export function AchievementBadgeShowcase({
  lang,
  progress,
  dateKey,
  onNavigate,
}: AchievementBadgeShowcaseProps) {
  const [statusFilter, setStatusFilter] = useState<'all' | 'unlocked' | 'locked'>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | BadgeCategory>('all');
  const [sortBy, setSortBy] = useState<'progress' | 'tier' | 'recent'>('progress');

  const evaluation = useMemo(() => evaluateUserBadges(progress), [progress]);
  const xpSummary = useMemo(() => computeBadgeXp(evaluation.badges), [evaluation.badges]);
  const tierSummary = useMemo(() => getBadgeTierSummary(evaluation.badges), [evaluation.badges]);
  const nextMilestones = useMemo(() => getNextClosestBadges(evaluation.badges, 3), [evaluation.badges]);
  const collectorRank = useMemo(
    () => getBadgeCollectorRank(evaluation.unlockedCount, evaluation.totalCount),
    [evaluation.unlockedCount, evaluation.totalCount],
  );
  const overallPct =
    evaluation.totalCount > 0
      ? Math.round((evaluation.unlockedCount / evaluation.totalCount) * 100)
      : 0;

  const filteredBadges = useMemo(() => {
    let list = [...evaluation.badges];
    if (statusFilter === 'unlocked') {
      list = list.filter((b) => b.isUnlocked);
    } else if (statusFilter === 'locked') {
      list = list.filter((b) => !b.isUnlocked);
    }
    if (categoryFilter !== 'all') {
      list = list.filter((b) => b.category === categoryFilter);
    }

    list.sort((a, b) => {
      if (sortBy === 'tier') {
        const diff = BADGE_TIER_COLORS[b.tier].rank - BADGE_TIER_COLORS[a.tier].rank;
        if (diff !== 0) return diff;
        return Number(b.isUnlocked) - Number(a.isUnlocked);
      }
      if (sortBy === 'recent') {
        if (a.isUnlocked && b.isUnlocked) {
          return (b.unlockedAt ?? '').localeCompare(a.unlockedAt ?? '');
        }
        return Number(b.isUnlocked) - Number(a.isUnlocked);
      }
      // Default: unlocked first, then highest progress
      if (a.isUnlocked !== b.isUnlocked) return Number(b.isUnlocked) - Number(a.isUnlocked);
      if (b.progress !== a.progress) return b.progress - a.progress;
      return BADGE_TIER_COLORS[a.tier].rank - BADGE_TIER_COLORS[b.tier].rank;
    });

    return list;
  }, [evaluation.badges, statusFilter, categoryFilter, sortBy]);

  const handleOpenBadgePreview = (badge: AchievementBadge) => {
    emitBadgeCelebration([
      {
        id: badge.id,
        title: badge.title,
        description: badge.description,
        tier: badge.tier,
        emoji: badge.emoji ?? getBadgeCelebrationEmoji(badge.iconName),
        xpAwarded: badge.xpReward,
        kind: 'badge-preview',
        unlockedAt: badge.unlockedAt,
        requirementLabel: badge.isUnlocked
          ? {
              en: `Unlocked on ${badge.unlockedAt ? badge.unlockedAt.slice(0, 10) : dateKey}`,
              hi: `अनलॉक तिथि: ${badge.unlockedAt ? badge.unlockedAt.slice(0, 10) : dateKey}`,
            }
          : {
              en: `${t(badge.requirementText, 'en')} (${badge.currentMetric}/${badge.targetMetric})`,
              hi: `${t(badge.requirementText, 'hi')} (${badge.currentMetric}/${badge.targetMetric})`,
            },
      },
    ]);
  };

  const handleGoAction = (e: React.MouseEvent, route?: string) => {
    e.stopPropagation();
    if (!route) return;
    onNavigate(buildPath(route, lang));
  };

  return (
    <section aria-labelledby="achievement-badges-heading" className="mt-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D96B12]">
            <Trophy className="h-4 w-4" aria-hidden="true" />
            <span>{lang === 'hi' ? 'उपलब्धि पदक प्रणाली' : 'Achievement Badge System'}</span>
          </div>
          <h2
            id="achievement-badges-heading"
            className="mt-1 text-2xl font-bold text-[#0F2347]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t(UI_COPY.progress.badgesTitle, lang)}
          </h2>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            {lang === 'hi'
              ? 'क्विज़, दैनिक स्ट्रीक और नॉलेज हब लेख पढ़कर कुल 20 पदक और बोनस XP अर्जित करें। किसी भी पदक पर क्लिक कर उसका विवरण या उत्सव देखें।'
              : 'Earn 20 collectible badges and bonus XP across quizzes, daily streaks, and Knowledge Hub reading. Click any badge to inspect or replay its celebration.'}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-xl border border-amber-300 bg-gradient-to-r from-amber-50 to-orange-50 px-3.5 py-2 text-xs font-bold text-[#9A3412] sm:self-auto">
          <Sparkles className="h-4 w-4 text-[#D96B12]" aria-hidden="true" />
          <span>{t(collectorRank, lang)}</span>
        </div>
      </div>

      {/* Achievement Summary Strip + Tier Breakdown */}
      <div className="mt-5 rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-[#F8FAFC] to-[#FFF7ED]/60 p-5 shadow-xs">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              {lang === 'hi' ? 'कुल अनलॉक पदक' : 'Badges Collected'}
            </div>
            <div className="mt-1 flex items-baseline gap-2 text-2xl font-bold text-[#0F2347] tabular-nums">
              <AnimatedNumber value={evaluation.unlockedCount} />
              <span className="text-sm font-medium text-slate-500">/ {evaluation.totalCount}</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${overallPct}%` }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="h-full bg-gradient-to-r from-[#D96B12] via-amber-500 to-emerald-500"
              />
            </div>
          </div>

          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              {lang === 'hi' ? 'अर्जित बैज XP' : 'Badge XP Earned'}
            </div>
            <div className="mt-1 flex items-baseline gap-2 text-2xl font-bold text-emerald-700 tabular-nums">
              <AnimatedNumber value={xpSummary.earnedXp} />
              <span className="text-sm font-medium text-slate-500">/ {xpSummary.totalXp} XP</span>
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {overallPct}% {lang === 'hi' ? 'संग्रह पूर्ण' : 'collection complete'}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {TIER_ORDER.map((tier) => {
              const style = BADGE_TIER_COLORS[tier];
              const counts = tierSummary[tier];
              return (
                <div
                  key={tier}
                  className={`flex items-center justify-between rounded-xl border px-2.5 py-2 text-xs ${style.border} bg-white`}
                >
                  <span className={`font-bold ${style.text}`}>{t(style.label, lang)}</span>
                  <span className="font-bold text-[#0F2347] tabular-nums">
                    {counts.unlocked}/{counts.total}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Next Milestones Spotlight */}
      {nextMilestones.length > 0 ? (
        <div className="mt-5 rounded-2xl border border-amber-200/80 bg-[#FFFDF9] p-4 sm:p-5">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#9A3412]">
            <Target className="h-4 w-4 text-[#D96B12]" aria-hidden="true" />
            <span>{lang === 'hi' ? 'अनलॉक होने वाले अगले लक्ष्य' : 'Closest Milestones to Unlock'}</span>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {nextMilestones.map((badge) => (
              <div
                key={badge.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-xl"
                    aria-hidden="true"
                  >
                    {badge.emoji ?? getBadgeCelebrationEmoji(badge.iconName)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-bold text-[#0F2347]">
                      {t(badge.title, lang)}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {t(badge.requirementText, lang)}
                    </div>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-[11px] tabular-nums">
                    <span className="font-semibold text-emerald-700">+{badge.xpReward ?? 0} XP</span>
                    <span className="font-bold text-[#0F2347]">
                      {badge.currentMetric}/{badge.targetMetric} ({badge.progress}%)
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-[#D96B12]"
                      style={{ width: `${badge.progress}%` }}
                    />
                  </div>
                  {badge.actionRoute && badge.actionLabel ? (
                    <button
                      type="button"
                      onClick={(e) => handleGoAction(e, badge.actionRoute)}
                      className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-[#0F2347] hover:text-[#D96B12]"
                    >
                      <span>{t(badge.actionLabel, lang)}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* Controls: Status Tabs + Sort + Category Filter */}
      <div className="mt-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1 shadow-xs">
            <button
              type="button"
              onClick={() => setStatusFilter('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                statusFilter === 'all'
                  ? 'bg-[#0F2347] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t(UI_COPY.progress.badgeFilterAll, lang)} ({evaluation.totalCount})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('unlocked')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                statusFilter === 'unlocked'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t(UI_COPY.progress.badgeFilterUnlocked, lang)} ({evaluation.unlockedCount})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('locked')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                statusFilter === 'locked'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t(UI_COPY.progress.badgeFilterLocked, lang)} (
              {evaluation.totalCount - evaluation.unlockedCount})
            </button>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="badge-sort-select" className="text-xs font-semibold text-slate-600">
              {lang === 'hi' ? 'क्रम:' : 'Sort:'}
            </label>
            <select
              id="badge-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'progress' | 'tier' | 'recent')}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2347] focus:border-[#D96B12] focus:outline-none"
            >
              <option value="progress">
                {lang === 'hi' ? 'अनलॉक व प्रगति' : 'Unlocked & Progress'}
              </option>
              <option value="tier">{lang === 'hi' ? 'श्रेणी (हीरक पहले)' : 'Tier (Diamond First)'}</option>
              <option value="recent">{lang === 'hi' ? 'हाल ही में अनलॉक' : 'Recently Unlocked'}</option>
            </select>
          </div>
        </div>

        {/* Category Filter Row */}
        <div
          role="group"
          aria-label={lang === 'hi' ? 'पदक श्रेणी फ़िल्टर' : 'Badge category filter'}
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
              categoryFilter === 'all'
                ? 'border-[#0F2347] bg-[#0F2347] text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-[#0F2347]'
            }`}
          >
            {lang === 'hi' ? 'सभी श्रेणियां' : 'All Categories'}
          </button>
          {CATEGORY_ORDER.map((cat) => {
            const meta = BADGE_CATEGORY_META[cat];
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#D96B12] bg-amber-50 text-[#9A3412] shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                }`}
              >
                <span aria-hidden="true">{meta.emoji}</span>
                <span>{t(meta.label, lang)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Badges Grid */}
      {filteredBadges.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-600">
          {lang === 'hi'
            ? 'इस फ़िल्टर में अभी कोई पदक उपलब्ध नहीं है।'
            : 'No badges match the selected filter yet.'}
        </div>
      ) : (
        <MotionStaggerGrid className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBadges.map((badge) => {
            const tierStyle = BADGE_TIER_COLORS[badge.tier];
            const catMeta = BADGE_CATEGORY_META[badge.category];
            const isUnlocked = badge.isUnlocked;

            return (
              <MotionStaggerItem key={badge.id}>
                <Tilt3DCard className="h-full rounded-2xl">
                  <article
                    role="button"
                    tabIndex={0}
                    data-sound="custom"
                    onClick={() => handleOpenBadgePreview(badge)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleOpenBadgePreview(badge);
                      }
                    }}
                    className={`card-3d-elevated flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border ${
                      isUnlocked
                        ? `${tierStyle.border} ${
                            badge.tier === 'gold' || badge.tier === 'diamond'
                              ? 'card-shine-effect'
                              : ''
                          } bg-white`
                        : 'border-slate-200 bg-slate-50/70 hover:border-amber-300'
                    } p-5 text-left transition-all`}
                  >
                    <div>
                      {/* Header: Tier, XP, & Lock Status */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                              isUnlocked ? tierStyle.badgeBg : 'bg-slate-200 text-slate-600'
                            }`}
                          >
                            {t(tierStyle.label, lang)}
                          </span>
                          {badge.xpReward ? (
                            <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800 tabular-nums">
                              +{badge.xpReward} XP
                            </span>
                          ) : null}
                        </div>

                        {isUnlocked ? (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            <span>{lang === 'hi' ? 'अनलॉक' : 'Unlocked'}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400">
                            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t(UI_COPY.progress.lockedBadge, lang)}</span>
                          </span>
                        )}
                      </div>

                      {/* Icon & Title */}
                      <div className="mt-4 flex items-center gap-3.5">
                        <motion.div
                          whileHover={isUnlocked ? { rotate: [0, -8, 8, 0], scale: 1.08 } : undefined}
                          transition={{ duration: 0.35 }}
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform ${
                            isUnlocked
                              ? `bg-gradient-to-br ${tierStyle.bg} ${tierStyle.text} shadow-md`
                              : 'bg-slate-200/80 text-slate-400'
                          }`}
                        >
                          {renderBadgeIcon(badge.iconName)}
                        </motion.div>
                        <div className="min-w-0">
                          <div className="text-[11px] font-semibold text-slate-500">
                            {catMeta.emoji} {t(catMeta.label, lang)}
                          </div>
                          <h3 className="truncate text-base font-bold text-[#0F2347]">
                            {t(badge.title, lang)}
                          </h3>
                        </div>
                      </div>

                      <p className="mt-2 text-xs font-semibold text-slate-700">
                        {t(badge.requirementText, lang)}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {t(badge.description, lang)}
                      </p>
                    </div>

                    {/* Footer: Progress Meter or Unlock Date + CTA */}
                    <div className="mt-5 border-t border-slate-100 pt-3">
                      {isUnlocked ? (
                        <div className="flex items-center justify-between text-[11px] text-slate-500">
                          <span>{t(UI_COPY.progress.unlockedOn, lang)}</span>
                          <span className="font-semibold text-slate-700 tabular-nums">
                            {badge.unlockedAt ? badge.unlockedAt.slice(0, 10) : dateKey}
                          </span>
                        </div>
                      ) : (
                        <div>
                          <div className="flex items-center justify-between text-[11px] text-slate-500">
                            <span>{t(badge.metricLabel, lang)}</span>
                            <span className="font-bold text-[#0F2347] tabular-nums">
                              {badge.currentMetric} / {badge.targetMetric}
                            </span>
                          </div>
                          <div
                            role="progressbar"
                            aria-valuenow={badge.progress}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200"
                          >
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${badge.progress}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                              className="h-full bg-gradient-to-r from-amber-500 to-[#D96B12]"
                            />
                          </div>
                          {badge.actionRoute && badge.actionLabel ? (
                            <button
                              type="button"
                              onClick={(e) => handleGoAction(e, badge.actionRoute)}
                              className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#0F2347] hover:text-[#D96B12]"
                            >
                              <span>{t(badge.actionLabel, lang)}</span>
                              <ArrowRight className="h-3 w-3" aria-hidden="true" />
                            </button>
                          ) : null}
                        </div>
                      )}
                    </div>
                  </article>
                </Tilt3DCard>
              </MotionStaggerItem>
            );
          })}
        </MotionStaggerGrid>
      )}
    </section>
  );
}
