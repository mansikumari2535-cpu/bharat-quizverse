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
  emoji: string;
  xpReward: number;
  actionRoute: string;
  actionLabel: LocalizedText;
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
    rank: number;
    label: LocalizedText;
  }
> = {
  bronze: {
    border: 'border-amber-700/30',
    bg: 'from-amber-50 to-orange-50',
    badgeBg: 'bg-amber-700 text-white',
    text: 'text-amber-800',
    glow: 'shadow-amber-900/10',
    rank: 1,
    label: { en: 'Bronze', hi: 'कांस्य' },
  },
  silver: {
    border: 'border-slate-300',
    bg: 'from-slate-50 to-zinc-100',
    badgeBg: 'bg-slate-600 text-white',
    text: 'text-slate-700',
    glow: 'shadow-slate-500/10',
    rank: 2,
    label: { en: 'Silver', hi: 'रजत' },
  },
  gold: {
    border: 'border-amber-400',
    bg: 'from-amber-50/80 via-yellow-50 to-amber-100/50',
    badgeBg: 'bg-gradient-to-r from-amber-500 to-yellow-600 text-white',
    text: 'text-amber-900',
    glow: 'shadow-amber-500/20 ring-1 ring-amber-400/30',
    rank: 3,
    label: { en: 'Gold', hi: 'स्वर्ण' },
  },
  diamond: {
    border: 'border-cyan-300',
    bg: 'from-cyan-50 via-sky-50 to-indigo-50',
    badgeBg: 'bg-gradient-to-r from-cyan-600 via-sky-600 to-indigo-600 text-white',
    text: 'text-cyan-950',
    glow: 'shadow-cyan-500/25 ring-2 ring-cyan-400/40',
    rank: 4,
    label: { en: 'Diamond', hi: 'हीरक' },
  },
};

export const BADGE_CATEGORY_META: Record<
  BadgeCategory,
  { label: LocalizedText; emoji: string; chipBg: string }
> = {
  mastery: {
    label: { en: 'Mastery', hi: 'निपुणता' },
    emoji: '🏆',
    chipBg: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  },
  streak: {
    label: { en: 'Streaks', hi: 'दैनिक स्ट्रीक' },
    emoji: '🔥',
    chipBg: 'bg-orange-50 text-orange-800 border-orange-200',
  },
  knowledge: {
    label: { en: 'Knowledge', hi: 'ज्ञान अध्ययन' },
    emoji: '📚',
    chipBg: 'bg-teal-50 text-teal-800 border-teal-200',
  },
  history: {
    label: { en: 'History & GK', hi: 'इतिहास व GK' },
    emoji: '📜',
    chipBg: 'bg-blue-50 text-blue-800 border-blue-200',
  },
  culture: {
    label: { en: 'Culture', hi: 'संस्कृति' },
    emoji: '✨',
    chipBg: 'bg-violet-50 text-violet-800 border-violet-200',
  },
  monuments: {
    label: { en: 'Monuments', hi: 'स्मारक' },
    emoji: '🏛️',
    chipBg: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  geography: {
    label: { en: 'States & Geo', hi: 'राज्य व भूगोल' },
    emoji: '🧭',
    chipBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  food: {
    label: { en: 'Cuisine', hi: 'व्यंजन' },
    emoji: '🍛',
    chipBg: 'bg-rose-50 text-rose-800 border-rose-200',
  },
};

export const ALL_PLAYABLE_MODES: QuizMode[] = [
  'daily',
  'india-gk',
  'guess-monument',
  'guess-state',
  'indian-food',
  'indian-culture',
];

export const TOTAL_KNOWLEDGE_ARTICLES = 8;

export function getBadgeCelebrationEmoji(iconName: string): string {
  switch (iconName) {
    case 'Scroll':
      return '📜';
    case 'Utensils':
      return '🍛';
    case 'Landmark':
      return '🏛️';
    case 'Compass':
      return '🧭';
    case 'Flame':
      return '🔥';
    case 'Trophy':
      return '🏆';
    case 'ShieldCheck':
      return '🛡️';
    case 'GraduationCap':
      return '🎓';
    case 'Sparkles':
      return '✨';
    case 'BookOpen':
      return '📖';
    case 'Library':
      return '📚';
    case 'Crown':
      return '👑';
    case 'Globe':
      return '🌏';
    case 'Zap':
      return '⚡';
    case 'Target':
      return '🎯';
    case 'Sun':
      return '🪔';
    case 'Star':
      return '🌟';
    case 'Award':
    default:
      return '🏅';
  }
}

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
    emoji: '🏅',
    xpReward: 25,
    actionRoute: '/quiz',
    actionLabel: { en: 'Play a Quiz', hi: 'क्विज़ खेलें' },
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
    emoji: '📜',
    xpReward: 100,
    actionRoute: '/quiz/india-gk',
    actionLabel: { en: 'Play India GK', hi: 'इंडिया GK खेलें' },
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
    emoji: '🍛',
    xpReward: 100,
    actionRoute: '/quiz/indian-food',
    actionLabel: { en: 'Play Food Quiz', hi: 'व्यंजन क्विज़ खेलें' },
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
    emoji: '🏛️',
    xpReward: 60,
    actionRoute: '/quiz/guess-monument',
    actionLabel: { en: 'Play Monument Quiz', hi: 'स्मारक क्विज़ खेलें' },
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
    emoji: '🧭',
    xpReward: 60,
    actionRoute: '/quiz/guess-state',
    actionLabel: { en: 'Play States Quiz', hi: 'राज्य क्विज़ खेलें' },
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
    emoji: '✨',
    xpReward: 100,
    actionRoute: '/quiz/indian-culture',
    actionLabel: { en: 'Play Culture Quiz', hi: 'संस्कृति क्विज़ खेलें' },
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
    id: 'daily-spark',
    title: { en: 'Daily Spark', hi: 'दैनिक चिंगारी' },
    description: {
      en: 'Completed your first Daily India Challenge and lit the streak lamp.',
      hi: 'अपना पहला दैनिक भारत चैलेंज पूरा कर निरंतर अभ्यास की शुरुआत की।',
    },
    requirementText: {
      en: 'Complete 1 Daily Challenge',
      hi: '1 दैनिक चैलेंज पूर्ण करें',
    },
    category: 'streak',
    tier: 'bronze',
    iconName: 'Sun',
    emoji: '🪔',
    xpReward: 30,
    actionRoute: '/quiz/daily',
    actionLabel: { en: 'Daily Challenge', hi: 'दैनिक चैलेंज' },
    metricLabel: { en: 'Daily Runs', hi: 'दैनिक प्रयास' },
    targetMetric: 1,
    evaluator: (state) => {
      const count = Math.max(
        state.dailyStreak.completedDates.length,
        state.modeStats.daily?.attempts ?? 0,
      );
      const isUnlocked = count >= 1;
      return {
        isUnlocked,
        currentMetric: Math.min(1, count),
        progress: isUnlocked ? 100 : 0,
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
    emoji: '🔥',
    xpReward: 80,
    actionRoute: '/quiz/daily',
    actionLabel: { en: 'Keep Streak Alive', hi: 'स्ट्रीक जारी रखें' },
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
    id: 'week-warrior',
    title: { en: 'Week Warrior', hi: 'सप्ताह योद्धा' },
    description: {
      en: 'Sustained a full 7-day Daily Challenge streak without missing a beat.',
      hi: 'बिना एक भी दिन चूके पूरे 7 दिनों तक दैनिक चैलेंज पूरा किया।',
    },
    requirementText: {
      en: 'Achieve a 7-day Daily Streak',
      hi: '7-दिन की दैनिक स्ट्रीक बनाएं',
    },
    category: 'streak',
    tier: 'silver',
    iconName: 'Star',
    emoji: '🌟',
    xpReward: 120,
    actionRoute: '/quiz/daily',
    actionLabel: { en: 'Daily Challenge', hi: 'दैनिक चैलेंज' },
    metricLabel: { en: 'Consecutive Days', hi: 'लगातार दिन' },
    targetMetric: 7,
    evaluator: (state) => {
      const streak = Math.max(state.dailyStreak.current, state.dailyStreak.longest);
      const isUnlocked = streak >= 7;
      return {
        isUnlocked,
        currentMetric: Math.min(streak, 7),
        progress: Math.min(100, Math.round((streak / 7) * 100)),
      };
    },
  },
  {
    id: 'fortnight-sage',
    title: { en: 'Fortnight Sage', hi: 'पाक्षिक ऋषि' },
    description: {
      en: 'Achieved an extraordinary 14-day Daily Challenge streak.',
      hi: 'लगातार 14 दिनों तक दैनिक भारत चैलेंज पूरा कर अद्वितीय अनुशासन दिखाया।',
    },
    requirementText: {
      en: 'Achieve a 14-day Daily Streak',
      hi: '14-दिन की दैनिक स्ट्रीक बनाएं',
    },
    category: 'streak',
    tier: 'diamond',
    iconName: 'Crown',
    emoji: '👑',
    xpReward: 250,
    actionRoute: '/quiz/daily',
    actionLabel: { en: 'Daily Challenge', hi: 'दैनिक चैलेंज' },
    metricLabel: { en: 'Consecutive Days', hi: 'लगातार दिन' },
    targetMetric: 14,
    evaluator: (state) => {
      const streak = Math.max(state.dailyStreak.current, state.dailyStreak.longest);
      const isUnlocked = streak >= 14;
      return {
        isUnlocked,
        currentMetric: Math.min(streak, 14),
        progress: Math.min(100, Math.round((streak / 14) * 100)),
      };
    },
  },
  {
    id: 'knowledge-seeker',
    title: { en: 'Knowledge Seeker', hi: 'ज्ञान जिज्ञासु' },
    description: {
      en: 'Finished reading your first in-depth guide in the Knowledge Hub.',
      hi: 'नॉलेज हब में अपनी पहली विस्तृत ज्ञान मार्गदर्शिका पूरी पढ़ी।',
    },
    requirementText: {
      en: 'Read 1 Knowledge Hub article',
      hi: 'नॉलेज हब का 1 लेख पढ़ें',
    },
    category: 'knowledge',
    tier: 'bronze',
    iconName: 'BookOpen',
    emoji: '📖',
    xpReward: 30,
    actionRoute: '/knowledge',
    actionLabel: { en: 'Open Knowledge Hub', hi: 'नॉलेज हब खोलें' },
    metricLabel: { en: 'Articles Read', hi: 'पढ़े गए लेख' },
    targetMetric: 1,
    evaluator: (state) => {
      const count = new Set(state.readArticleSlugs ?? []).size;
      const isUnlocked = count >= 1;
      return {
        isUnlocked,
        currentMetric: Math.min(1, count),
        progress: isUnlocked ? 100 : 0,
      };
    },
  },
  {
    id: 'avid-reader',
    title: { en: 'Avid Reader', hi: 'नियमित पाठक' },
    description: {
      en: 'Read half of Bharat QuizVerse’s comprehensive bilingual study guides.',
      hi: 'भारत क्विज़वर्स के आधे विस्तृत द्विभाषी अध्ययन लेख सफलतापूर्वक पढ़े।',
    },
    requirementText: {
      en: 'Read 4 Knowledge Hub articles',
      hi: 'नॉलेज हब के 4 लेख पढ़ें',
    },
    category: 'knowledge',
    tier: 'silver',
    iconName: 'BookOpen',
    emoji: '📘',
    xpReward: 75,
    actionRoute: '/knowledge',
    actionLabel: { en: 'Browse Guides', hi: 'लेख देखें' },
    metricLabel: { en: 'Articles Read', hi: 'पढ़े गए लेख' },
    targetMetric: 4,
    evaluator: (state) => {
      const count = new Set(state.readArticleSlugs ?? []).size;
      const isUnlocked = count >= 4;
      return {
        isUnlocked,
        currentMetric: Math.min(count, 4),
        progress: Math.min(100, Math.round((count / 4) * 100)),
      };
    },
  },
  {
    id: 'encyclopedia-master',
    title: { en: 'Heritage Librarian', hi: 'विरासत ग्रंथपाल' },
    description: {
      en: 'Completed every single long-form guide across states, history, culture, and science.',
      hi: 'राज्यों, इतिहास, संस्कृति, भूगोल, व्यंजन और विज्ञान के सभी 8 विस्तृत लेख पूर्ण पढ़े।',
    },
    requirementText: {
      en: `Read all ${TOTAL_KNOWLEDGE_ARTICLES} Knowledge Hub articles`,
      hi: `सभी ${TOTAL_KNOWLEDGE_ARTICLES} नॉलेज हब लेख पढ़ें`,
    },
    category: 'knowledge',
    tier: 'gold',
    iconName: 'Library',
    emoji: '📚',
    xpReward: 150,
    actionRoute: '/knowledge',
    actionLabel: { en: 'Finish Reading', hi: 'पढ़ना जारी रखें' },
    metricLabel: { en: 'Articles Read', hi: 'पढ़े गए लेख' },
    targetMetric: TOTAL_KNOWLEDGE_ARTICLES,
    evaluator: (state) => {
      const count = new Set(state.readArticleSlugs ?? []).size;
      const isUnlocked = count >= TOTAL_KNOWLEDGE_ARTICLES;
      return {
        isUnlocked,
        currentMetric: Math.min(count, TOTAL_KNOWLEDGE_ARTICLES),
        progress: Math.min(100, Math.round((count / TOTAL_KNOWLEDGE_ARTICLES) * 100)),
      };
    },
  },
  {
    id: 'polymath-explorer',
    title: { en: 'Multi-Arena Explorer', hi: 'बहु-विधा अन्वेषक' },
    description: {
      en: 'Ventured across four distinct quiz arenas to broaden your view of India.',
      hi: 'भारत को विविध कोणों से जानने हेतु 4 अलग-अलग क्विज़ श्रेणियां खेलीं।',
    },
    requirementText: {
      en: 'Play at least 4 different quiz modes',
      hi: 'कम से कम 4 अलग-अलग क्विज़ मोड खेलें',
    },
    category: 'mastery',
    tier: 'silver',
    iconName: 'Globe',
    emoji: '🌏',
    xpReward: 70,
    actionRoute: '/quiz',
    actionLabel: { en: 'Explore Arenas', hi: 'श्रेणियां देखें' },
    metricLabel: { en: 'Arenas Played', hi: 'खेली गई श्रेणियां' },
    targetMetric: 4,
    evaluator: (state) => {
      const played = ALL_PLAYABLE_MODES.filter((m) => (state.modeStats[m]?.attempts ?? 0) > 0).length;
      const isUnlocked = played >= 4;
      return {
        isUnlocked,
        currentMetric: Math.min(played, 4),
        progress: Math.min(100, Math.round((played / 4) * 100)),
      };
    },
  },
  {
    id: 'all-rounder',
    title: { en: 'Bharat All-Rounder', hi: 'भारत ऑल-राउंडर' },
    description: {
      en: 'Completed every single quiz arena on Bharat QuizVerse at least once.',
      hi: 'भारत क्विज़वर्स की सभी 6 क्विज़ श्रेणियों में कम से कम एक बार भाग लिया।',
    },
    requirementText: {
      en: 'Complete all 6 quiz modes',
      hi: 'सभी 6 क्विज़ मोड पूर्ण करें',
    },
    category: 'mastery',
    tier: 'gold',
    iconName: 'Target',
    emoji: '🎯',
    xpReward: 140,
    actionRoute: '/quiz',
    actionLabel: { en: 'See All Modes', hi: 'सभी मोड देखें' },
    metricLabel: { en: 'Arenas Completed', hi: 'पूर्ण श्रेणियां' },
    targetMetric: ALL_PLAYABLE_MODES.length,
    evaluator: (state) => {
      const played = ALL_PLAYABLE_MODES.filter((m) => (state.modeStats[m]?.attempts ?? 0) > 0).length;
      const isUnlocked = played >= ALL_PLAYABLE_MODES.length;
      return {
        isUnlocked,
        currentMetric: played,
        progress: Math.min(100, Math.round((played / ALL_PLAYABLE_MODES.length) * 100)),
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
    emoji: '🏆',
    xpReward: 180,
    actionRoute: '/quiz',
    actionLabel: { en: 'Aim for 100%', hi: '100% का प्रयास करें' },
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
    emoji: '🛡️',
    xpReward: 150,
    actionRoute: '/quiz',
    actionLabel: { en: 'Practice Quizzes', hi: 'अभ्यास जारी रखें' },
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
    id: 'double-century',
    title: { en: 'Century Master', hi: 'महा-शतकवीर' },
    description: {
      en: 'Reached 100 verified correct answers across Bharat QuizVerse.',
      hi: 'भारत क्विज़वर्स पर कुल 100 सही उत्तर दर्ज किए।',
    },
    requirementText: {
      en: 'Reach 100 total correct answers',
      hi: 'कुल 100 सही उत्तर दें',
    },
    category: 'mastery',
    tier: 'gold',
    iconName: 'Zap',
    emoji: '⚡',
    xpReward: 200,
    actionRoute: '/quiz',
    actionLabel: { en: 'Play Next Quiz', hi: 'अगला क्विज़ खेलें' },
    metricLabel: { en: 'Correct Answers', hi: 'सही उत्तर' },
    targetMetric: 100,
    evaluator: (state) => {
      const current = state.totalCorrectAnswers;
      const isUnlocked = current >= 100;
      return {
        isUnlocked,
        currentMetric: Math.min(current, 100),
        progress: Math.min(100, Math.round((current / 100) * 100)),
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
    emoji: '🎓',
    xpReward: 130,
    actionRoute: '/quiz',
    actionLabel: { en: 'Boost Accuracy', hi: 'सटीकता बढ़ाएं' },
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
  {
    id: 'grand-master',
    title: { en: 'QuizVerse Veteran', hi: 'क्विज़वर्स दिग्गज' },
    description: {
      en: 'Completed 15 or more quiz sessions across India’s heritage arenas.',
      hi: 'भारत की विरासत श्रेणियों में 15 या अधिक क्विज़ सत्र पूर्ण किए।',
    },
    requirementText: {
      en: 'Complete 15 quizzes in total',
      hi: 'कुल 15 क्विज़ पूर्ण करें',
    },
    category: 'mastery',
    tier: 'diamond',
    iconName: 'Crown',
    emoji: '💎',
    xpReward: 220,
    actionRoute: '/quiz',
    actionLabel: { en: 'Play Another Run', hi: 'एक और क्विज़ खेलें' },
    metricLabel: { en: 'Quizzes Completed', hi: 'पूर्ण क्विज़' },
    targetMetric: 15,
    evaluator: (state) => {
      const count = state.totalQuizzesCompleted;
      const isUnlocked = count >= 15;
      return {
        isUnlocked,
        currentMetric: Math.min(count, 15),
        progress: Math.min(100, Math.round((count / 15) * 100)),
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
      emoji: def.emoji,
      xpReward: def.xpReward,
      actionRoute: def.actionRoute,
      actionLabel: def.actionLabel,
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

export function computeBadgeXp(badges: AchievementBadge[]): {
  earnedXp: number;
  totalXp: number;
} {
  let earnedXp = 0;
  let totalXp = 0;
  for (const b of badges) {
    const xp = b.xpReward ?? 0;
    totalXp += xp;
    if (b.isUnlocked) {
      earnedXp += xp;
    }
  }
  return { earnedXp, totalXp };
}

export function getBadgeTierSummary(
  badges: AchievementBadge[],
): Record<BadgeTier, { unlocked: number; total: number }> {
  const summary: Record<BadgeTier, { unlocked: number; total: number }> = {
    bronze: { unlocked: 0, total: 0 },
    silver: { unlocked: 0, total: 0 },
    gold: { unlocked: 0, total: 0 },
    diamond: { unlocked: 0, total: 0 },
  };
  for (const b of badges) {
    summary[b.tier].total += 1;
    if (b.isUnlocked) {
      summary[b.tier].unlocked += 1;
    }
  }
  return summary;
}

export function getNextClosestBadges(
  badges: AchievementBadge[],
  limit = 3,
): AchievementBadge[] {
  return badges
    .filter((b) => !b.isUnlocked)
    .sort((a, b) => {
      if (b.progress !== a.progress) return b.progress - a.progress;
      return BADGE_TIER_COLORS[a.tier].rank - BADGE_TIER_COLORS[b.tier].rank;
    })
    .slice(0, limit);
}

export function getBadgeCollectorRank(unlockedCount: number, totalCount: number): LocalizedText {
  if (totalCount === 0) return { en: 'New Explorer', hi: 'नए अन्वेषक' };
  const pct = (unlockedCount / totalCount) * 100;
  if (pct >= 85) return { en: 'Grand Archivist', hi: 'महा-विरासत संरक्षक' };
  if (pct >= 60) return { en: 'Heritage Keeper', hi: 'विरासत रक्षक' };
  if (pct >= 30) return { en: 'Rising Scholar', hi: 'उभरते विद्वान' };
  if (unlockedCount >= 1) return { en: 'Active Explorer', hi: 'सक्रिय अन्वेषक' };
  return { en: 'New Explorer', hi: 'नए अन्वेषक' };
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
