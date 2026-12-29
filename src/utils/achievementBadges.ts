import type {
  AchievementBadge,
  BadgeCategory,
  BadgeTier,
  LocalizedText,
  QuizAttemptRecord,
  QuizMode,
  UserProgressState,
} from '../types/bharat';

export interface BadgeDefinition {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  requirementText: LocalizedText;
  category: BadgeCategory;
  tier: BadgeTier;
  iconName: string;
  metricLabel: LocalizedText;
  targetMetric: number;
  evaluator: (state: UserProgressState) => {
    isUnlocked: boolean;
    currentMetric: number;
    progress: number; // 0 to 100
  };
}

export const BADGE_TIER_COLORS: Record<
  BadgeTier,
  {
    border: string;
    bg: string;
    badgeBg: string;
    text: string;
    glow: string;
    label: LocalizedText;
  }
> = {
  bronze: {
    border: 'border-amber-700/30',
    bg: 'from-amber-50 to-orange-50',
    badgeBg: 'bg-amber-700 text-white',
    text: 'text-amber-800',
    glow: 'shadow-amber-900/10',
    label: { en: 'Bronze', hi: 'कांस्य' },
  },
  silver: {
    border: 'border-slate-300',
    bg: 'from-slate-50 to-zinc-100',
    badgeBg: 'bg-slate-600 text-white',
    text: 'text-slate-700',
    glow: 'shadow-slate-500/10',
    label: { en: 'Silver', hi: 'रजत' },
  },
  gold: {
    border: 'border-amber-400',
    bg: 'from-amber-50/80 via-yellow-50 to-amber-100/50',
    badgeBg: 'bg-gradient-to-r from-amber-500 to-yellow-600 text-white',
    text: 'text-amber-900',
    glow: 'shadow-amber-500/20 ring-1 ring-amber-400/30',
    label: { en: 'Gold', hi: 'स्वर्ण' },
  },
  diamond: {
    border: 'border-cyan-300',
    bg: 'from-cyan-50 via-sky-50 to-indigo-50',
    badgeBg: 'bg-gradient-to-r from-cyan-600 via-sky-600 to-indigo-600 text-white',
    text: 'text-cyan-950',
    glow: 'shadow-cyan-500/25 ring-2 ring-cyan-400/40',
    label: { en: 'Diamond', hi: 'हीरक' },
  },
};

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'first-step',
    title: { en: 'First Step', hi: 'प्रथम चरण' },
    description: {
      en: 'Completed your very first quiz on Bharat QuizVerse.',
      hi: 'भारत क्विज़वर्स पर अपना पहला क्विज़ सफलतापूर्वक पूरा किया।',
    },
    requirementText: {
      en: 'Complete 1 quiz in any arena',
      hi: 'किसी भी श्रेणी में 1 क्विज़ पूर्ण करें',
    },
    category: 'mastery',
    tier: 'bronze',
    iconName: 'Award',
    metricLabel: { en: 'Quizzes Completed', hi: 'पूर्ण क्विज़' },
    targetMetric: 1,
    evaluator: (state) => {
      const currentMetric = Math.min(1, state.totalQuizzesCompleted);
      const isUnlocked = state.totalQuizzesCompleted >= 1;
      return {
        isUnlocked,
        currentMetric,
        progress: isUnlocked ? 100 : 0,
      };
    },
  },
  {
    id: 'history-buff',
    title: { en: 'History Buff', hi: 'इतिहास मर्मज्ञ' },
    description: {
      en: 'Mastered Indian history, freedom struggle, and constitutional heritage.',
      hi: 'भारतीय इतिहास, स्वतंत्रता संग्राम और संवैधानिक ज्ञान में निपुणता।',
    },
    requirementText: {
      en: 'Score 80%+ on India GK Quiz',
      hi: 'भारत सामान्य ज्ञान क्विज़ में 80%+ स्कोर करें',
    },
    category: 'history',
    tier: 'gold',
    iconName: 'Scroll',
    metricLabel: { en: 'Best Score %', hi: 'सर्वश्रेष्ठ स्कोर %' },
    targetMetric: 80,
    evaluator: (state) => {
      const stat = state.modeStats['india-gk'];
      const best = stat ? stat.bestPercentage : 0;
      const isUnlocked = best >= 80;
      const progress = Math.min(100, Math.round((best / 80) * 100));
      return {
        isUnlocked,
        currentMetric: best,
        progress,
      };
    },
  },
  {
    id: 'foodie-expert',
    title: { en: 'Foodie Explorer', hi: 'व्यंजन अन्वेषक' },
    description: {
      en: 'Uncovered the diverse flavors and regional culinary heritage of India.',
      hi: 'भारत की समृद्ध पाक परंपराओं और क्षेत्रीय व्यंजनों की गहरी समझ।',
    },
    requirementText: {
      en: 'Score 80%+ on Indian Food Quiz',
      hi: 'भारतीय व्यंजन क्विज़ में 80%+ स्कोर करें',
    },
    category: 'food',
    tier: 'gold',
    iconName: 'Utensils',
    metricLabel: { en: 'Best Score %', hi: 'सर्वश्रेष्ठ स्कोर %' },
    targetMetric: 80,
    evaluator: (state) => {
      const stat = state.modeStats['indian-food'];
      const best = stat ? stat.bestPercentage : 0;
      const isUnlocked = best >= 80;
      const progress = Math.min(100, Math.round((best / 80) * 100));
      return {
        isUnlocked,
        currentMetric: best,
        progress,
      };
    },
  },
  {
    id: 'monument-explorer',
    title: { en: 'Monument Explorer', hi: 'स्मारक अन्वेषक' },
    description: {
      en: 'Recognized India’s rock-cut caves, forts, and UNESCO heritage sites.',
      hi: 'भारत की शैलकर्तित गुफाओं, ऐतिहासिक किलों और यूनेस्को स्मारकों की सटीक पहचान।',
    },
    requirementText: {
      en: 'Score 80%+ on Guess the Monument Quiz',
      hi: 'स्मारक पहचानो क्विज़ में 80%+ स्कोर करें',
    },
    category: 'monuments',
    tier: 'silver',
    iconName: 'Landmark',
    metricLabel: { en: 'Best Score %', hi: 'सर्वश्रेष्ठ स्कोर %' },
    targetMetric: 80,
    evaluator: (state) => {
      const stat = state.modeStats['guess-monument'];
      const best = stat ? stat.bestPercentage : 0;
      const isUnlocked = best >= 80;
      const progress = Math.min(100, Math.round((best / 80) * 100));
      return {
        isUnlocked,
        currentMetric: best,
        progress,
      };
    },
  },
  {
    id: 'state-navigator',
    title: { en: 'State Navigator', hi: 'राज्य पथप्रदर्शक' },
    description: {
      en: 'Mastered all 28 Indian states, union territories, and geographical landmarks.',
      hi: 'सभी 28 राज्यों, केंद्र शासित प्रदेशों और भौगोलिक तथ्यों में प्रवीणता।',
    },
    requirementText: {
      en: 'Score 80%+ on Guess the State Quiz',
      hi: 'राज्य पहचानो क्विज़ में 80%+ स्कोर करें',
    },
    category: 'geography',
    tier: 'silver',
    iconName: 'Compass',
    metricLabel: { en: 'Best Score %', hi: 'सर्वश्रेष्ठ स्कोर %' },
    targetMetric: 80,
    evaluator: (state) => {
      const stat = state.modeStats['guess-state'];
      const best = stat ? stat.bestPercentage : 0;
      const isUnlocked = best >= 80;
      const progress = Math.min(100, Math.round((best / 80) * 100));
      return {
        isUnlocked,
        currentMetric: best,
        progress,
      };
    },
  },
  {
    id: 'culture-connoisseur',
    title: { en: 'Culture Connoisseur', hi: 'संस्कृति मर्मज्ञ' },
    description: {
      en: 'Explored classical dance forms, musical lineages, and living cultural traditions.',
      hi: 'शास्त्रीय नृत्य शैलियों, संगीत घरानों और सांस्कृतिक परंपराओं का अध्ययन।',
    },
    requirementText: {
      en: 'Score 80%+ on Indian Culture Quiz',
      hi: 'भारतीय संस्कृति क्विज़ में 80%+ स्कोर करें',
    },
    category: 'culture',
    tier: 'gold',
    iconName: 'Sparkles',
    metricLabel: { en: 'Best Score %', hi: 'सर्वश्रेष्ठ स्कोर %' },
    targetMetric: 80,
    evaluator: (state) => {
      const stat = state.modeStats['indian-culture'];
      const best = stat ? stat.bestPercentage : 0;
      const isUnlocked = best >= 80;
      const progress = Math.min(100, Math.round((best / 80) * 100));
      return {
        isUnlocked,
        currentMetric: best,
        progress,
      };
    },
  },
  {
    id: 'daily-devotee',
    title: { en: 'Daily Devotee', hi: 'दैनिक साधक' },
    description: {
      en: 'Maintained a consistent 3-day Daily Challenge streak.',
      hi: 'लगातार 3 दिन तक दैनिक भारत चैलेंज पूरा किया।',
    },
    requirementText: {
      en: 'Achieve a 3-day Daily Streak',
      hi: '3-दिन की दैनिक स्ट्रीक बनाएं',
    },
    category: 'streak',
    tier: 'gold',
    iconName: 'Flame',
    metricLabel: { en: 'Consecutive Days', hi: 'लगातार दिन' },
    targetMetric: 3,
    evaluator: (state) => {
      const streak = Math.max(state.dailyStreak.current, state.dailyStreak.longest);
      const isUnlocked = streak >= 3;
      const progress = Math.min(100, Math.round((streak / 3) * 100));
      return {
        isUnlocked,
        currentMetric: streak,
        progress,
      };
    },
  },
  {
    id: 'perfect-harmony',
    title: { en: 'Perfect Harmony', hi: 'शत-प्रतिशत' },
    description: {
      en: 'Achieved a flawless 100% score on any quiz challenge.',
      hi: 'किसी भी क्विज़ में 100% सही उत्तरों के साथ पूर्ण अंक प्राप्त किए।',
    },
    requirementText: {
      en: 'Score 100% in any quiz arena',
      hi: 'किसी भी क्विज़ में 100% अंक प्राप्त करें',
    },
    category: 'mastery',
    tier: 'diamond',
    iconName: 'Trophy',
    metricLabel: { en: 'Max Accuracy %', hi: 'अधिकतम सटीकता %' },
    targetMetric: 100,
    evaluator: (state) => {
      let maxScore = 0;
      for (const stat of Object.values(state.modeStats)) {
        if (stat && stat.bestPercentage > maxScore) {
          maxScore = stat.bestPercentage;
        }
      }
      for (const record of state.recentHistory) {
        if (record.percentage > maxScore) {
          maxScore = record.percentage;
        }
      }
      const isUnlocked = maxScore === 100;
      return {
        isUnlocked,
        currentMetric: maxScore,
        progress: maxScore,
      };
    },
  },
  {
    id: 'centurion',
    title: { en: 'Centurion', hi: 'शतकवीर' },
    description: {
      en: 'Answered 50 or more quiz questions correctly across all arenas.',
      hi: 'सभी क्विज़ में 50 या अधिक प्रश्नों के सही उत्तर दिए।',
    },
    requirementText: {
      en: 'Reach 50 total correct answers',
      hi: 'कुल 50 सही उत्तर दें',
    },
    category: 'mastery',
    tier: 'diamond',
    iconName: 'ShieldCheck',
    metricLabel: { en: 'Correct Answers', hi: 'सही उत्तर' },
    targetMetric: 50,
    evaluator: (state) => {
      const current = state.totalCorrectAnswers;
      const isUnlocked = current >= 50;
      const progress = Math.min(100, Math.round((current / 50) * 100));
      return {
        isUnlocked,
        currentMetric: current,
        progress,
      };
    },
  },
  {
    id: 'scholar-of-bharat',
    title: { en: 'Scholar of Bharat', hi: 'भारत विद्वान' },
    description: {
      en: 'Demonstrated extensive knowledge with 5+ quizzes and 70%+ overall average accuracy.',
      hi: '5+ क्विज़ पूर्ण कर 70%+ औसत सटीकता के साथ ज्ञान का प्रदर्शन किया।',
    },
    requirementText: {
      en: 'Complete 5+ quizzes with 70%+ average score',
      hi: '70%+ औसत स्कोर के साथ 5+ क्विज़ पूरे करें',
    },
    category: 'mastery',
    tier: 'gold',
    iconName: 'GraduationCap',
    metricLabel: { en: 'Quizzes (with 70%+ avg)', hi: 'क्विज़ (70%+ औसत के साथ)' },
    targetMetric: 5,
    evaluator: (state) => {
      const avgAccuracy =
        state.totalQuestionsAnswered > 0
          ? Math.round((state.totalCorrectAnswers / state.totalQuestionsAnswered) * 100)
          : 0;
      const hasCount = state.totalQuizzesCompleted >= 5;
      const hasAvg = avgAccuracy >= 70;
      const isUnlocked = hasCount && hasAvg;
      const countProgress = Math.min(1, state.totalQuizzesCompleted / 5);
      const avgProgress = Math.min(1, avgAccuracy / 70);
      const progress = isUnlocked ? 100 : Math.round(((countProgress + avgProgress) / 2) * 100);
      return {
        isUnlocked,
        currentMetric: isUnlocked ? state.totalQuizzesCompleted : Math.min(state.totalQuizzesCompleted, 5),
        progress,
      };
    },
  },
];

/**
 * Evaluates all achievement badges against current UserProgressState.
 * Automatically synchronizes unlock timestamps and preserves existing unlock dates.
 */
export function evaluateUserBadges(state: UserProgressState): {
  badges: AchievementBadge[];
  unlockedCount: number;
  totalCount: number;
  newlyUnlockedIds: string[];
} {
  const existingUnlocked = state.unlockedBadges ?? {};
  const newlyUnlockedIds: string[] = [];

  const badges: AchievementBadge[] = BADGE_DEFINITIONS.map((def) => {
    const { isUnlocked, currentMetric, progress } = def.evaluator(state);
    let unlockedAt = existingUnlocked[def.id] ?? null;

    if (isUnlocked && !unlockedAt) {
      unlockedAt = new Date().toISOString();
      newlyUnlockedIds.push(def.id);
    }

    return {
      id: def.id,
      title: def.title,
      description: def.description,
      requirementText: def.requirementText,
      category: def.category,
      tier: def.tier,
      iconName: def.iconName,
      isUnlocked,
      unlockedAt,
      progress,
      currentMetric,
      targetMetric: def.targetMetric,
      metricLabel: def.metricLabel,
    };
  });

  const unlockedCount = badges.filter((b) => b.isUnlocked).length;

  return {
    badges,
    unlockedCount,
    totalCount: badges.length,
    newlyUnlockedIds,
  };
}

/**
 * Computes average quiz score and accuracy for profile display.
 */
export function computeProfileStats(state: UserProgressState): {
  totalQuizzes: number;
  averageAccuracy: number;
  totalAnswered: number;
  totalCorrect: number;
  averageScoreOutOfSix: number;
} {
  const totalQuizzes = state.totalQuizzesCompleted;
  const totalAnswered = state.totalQuestionsAnswered;
  const totalCorrect = state.totalCorrectAnswers;
  const averageAccuracy =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  const averageScoreOutOfSix =
    totalQuizzes > 0 ? Math.round((averageAccuracy / 100) * 6 * 10) / 10 : 0;

  return {
    totalQuizzes,
    averageAccuracy,
    totalAnswered,
    totalCorrect,
    averageScoreOutOfSix,
  };
}

export interface HistoricalStatsSummary {
  bestAttempt: QuizAttemptRecord | null;
  mostPlayedMode: { mode: QuizMode; attempts: number } | null;
  activeDaysCount: number;
  bandCounts: {
    master: number;
    explorer: number;
    learner: number;
  };
  recentTrendDelta: number | null;
  chronologicalTrend: QuizAttemptRecord[];
}

/**
 * Computes rich historical quiz performance stats, band counts, active calendar days,
 * and chronological score trend from local storage progress.
 */
export function computeHistoricalStats(state: UserProgressState): HistoricalStatsSummary {
  const history = state.recentHistory ?? [];
  let bestAttempt: QuizAttemptRecord | null = null;
  const bandCounts = { master: 0, explorer: 0, learner: 0 };

  for (const record of history) {
    if (record.band === 'master') bandCounts.master += 1;
    else if (record.band === 'explorer') bandCounts.explorer += 1;
    else bandCounts.learner += 1;

    if (
      !bestAttempt ||
      record.percentage > bestAttempt.percentage ||
      (record.percentage === bestAttempt.percentage &&
        record.correctCount > bestAttempt.correctCount)
    ) {
      bestAttempt = record;
    }
  }

  let mostPlayedMode: { mode: QuizMode; attempts: number } | null = null;
  for (const [mode, stat] of Object.entries(state.modeStats ?? {})) {
    if (stat && stat.attempts > 0) {
      if (!mostPlayedMode || stat.attempts > mostPlayedMode.attempts) {
        mostPlayedMode = { mode: mode as QuizMode, attempts: stat.attempts };
      }
    }
  }

  const activeDaySet = new Set<string>(state.dailyStreak?.completedDates ?? []);
  for (const record of history) {
    if (record.dateKey) {
      activeDaySet.add(record.dateKey);
    }
  }

  let recentTrendDelta: number | null = null;
  if (history.length >= 4) {
    const recentSlice = history.slice(0, 3);
    const priorSlice = history.slice(3, 6);
    const recentAvg =
      recentSlice.reduce((sum, item) => sum + item.percentage, 0) / recentSlice.length;
    const priorAvg =
      priorSlice.reduce((sum, item) => sum + item.percentage, 0) / priorSlice.length;
    recentTrendDelta = Math.round(recentAvg - priorAvg);
  }

  const chronologicalTrend = [...history.slice(0, 12)].reverse();

  return {
    bestAttempt,
    mostPlayedMode,
    activeDaysCount: activeDaySet.size,
    bandCounts,
    recentTrendDelta,
    chronologicalTrend,
  };
}

export const USER_TITLES: Record<string, LocalizedText> = {
  explorer: { en: 'Heritage Explorer', hi: 'विरासत अन्वेषक' },
  historian: { en: 'History Connoisseur', hi: 'इतिहास पारखी' },
  connoisseur: { en: 'Culture Enthusiast', hi: 'संस्कृति प्रेमी' },
  scholar: { en: 'Bharat Scholar', hi: 'भारत विद्वान' },
};

export const USER_AVATARS = [
  { id: 'peacock', emoji: '🦚', label: { en: 'Royal Peacock', hi: 'शाही मयूर' } },
  { id: 'tiger', emoji: '🐅', label: { en: 'Bengal Tiger', hi: 'रॉयल बंगाल टाइगर' } },
  { id: 'lotus', emoji: '🪷', label: { en: 'Sacred Lotus', hi: 'पवित्र कमल' } },
  { id: 'elephant', emoji: '🐘', label: { en: 'Heritage Elephant', hi: 'विरासत गजराज' } },
  { id: 'chakra', emoji: '☸️', label: { en: 'Ashoka Chakra', hi: 'अशोक चक्र' } },
  { id: 'diya', emoji: '🪔', label: { en: 'Festive Diya', hi: 'मंगल दीप' } },
];
