export type Lang = 'en' | 'hi';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export type QuizLevelFilter = 'all' | DifficultyLevel;

export type QuizMode =
  | 'daily'
  | 'india-gk'
  | 'guess-state'
  | 'guess-monument'
  | 'indian-food'
  | 'indian-culture';

export type ArticleCategory =
  | 'states'
  | 'monuments'
  | 'festivals'
  | 'culture'
  | 'geography'
  | 'history'
  | 'food';

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface LocalizedList {
  en: string[];
  hi: string[];
}

export type VisualMotif =
  | 'taj-mahal'
  | 'hawa-mahal'
  | 'konark'
  | 'masala-dosa'
  | 'biryani'
  | 'india-heritage'
  | 'state-rajasthan'
  | 'state-kerala'
  | 'state-assam'
  | 'state-gujarat'
  | 'state-maharashtra'
  | 'state-himachal'
  | 'monument-qutub'
  | 'monument-ajanta'
  | 'monument-brihadisvara'
  | 'food-dhokla'
  | 'food-litti'
  | 'food-rogan'
  | 'food-mishti'
  | 'gk-constitution'
  | 'gk-space'
  | 'gk-rivers'
  | 'gk-dance'
  | 'gk-awards'
  | 'gk-heritage';

export interface LocalizedQuizQuestion {
  id: string;
  mode: Exclude<QuizMode, 'daily'>;
  category: ArticleCategory;
  level: DifficultyLevel;
  image?: string;
  imageAlt?: string;
  motif: VisualMotif;
  clue?: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  metaLabel?: string;
  factHighlight?: string;
  relatedArticleSlug?: string;
}

export interface QuizModeMeta {
  id: QuizMode;
  title: LocalizedText;
  shortTitle: LocalizedText;
  description: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  motif: VisualMotif;
  image?: string;
  imageAlt?: LocalizedText;
}

export interface ArticleTable {
  caption: LocalizedText;
  headers: LocalizedList;
  rows: LocalizedList[];
}

export interface ArticleSubSection {
  h3: LocalizedText;
  paragraphs: LocalizedList;
}

export interface ArticleSection {
  h2: LocalizedText;
  paragraphs: LocalizedList;
  subsections?: ArticleSubSection[];
  bullets?: LocalizedList;
  table?: ArticleTable;
}

export interface ArticleQuickCheck {
  question: LocalizedText;
  options: LocalizedList;
  correctIndex: number;
  explanation: LocalizedText;
}

export interface ArticleFaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export type KnowledgeArticleSummary = Omit<
  KnowledgeArticle,
  'keyFacts' | 'sections' | 'quickCheck' | 'faqs'
> & {
  sectionCount: number;
};

export interface KnowledgeArticle {
  slug: string;
  category: ArticleCategory;
  level: DifficultyLevel;
  categoryLabel: LocalizedText;
  publishedDate: string;
  readMinutes: number;
  image?: string;
  imageAlt: LocalizedText;
  motif: VisualMotif;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  intro: LocalizedText;
  keyFacts: LocalizedList;
  sections: ArticleSection[];
  quickCheck?: ArticleQuickCheck;
  faqs?: ArticleFaqItem[];
  relatedQuizMode: QuizMode;
  relatedArticleSlugs: string[];
}

export interface CultureKeyTerm {
  term: LocalizedText;
  meaning: LocalizedText;
}

export interface CultureStudyModule {
  id: string;
  level: DifficultyLevel;
  region: LocalizedText;
  stateFocus?: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  detailedNotes: LocalizedList;
  keyTerms: CultureKeyTerm[];
  deepInsight: LocalizedText;
  recallPrompt: LocalizedText;
  recallAnswer: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  relatedArticleSlug: string;
}

export interface QuizAttemptRecord {
  id: string;
  mode: QuizMode;
  dateKey: string;
  timestamp: string;
  correctCount: number;
  totalQuestions: number;
  percentage: number;
  band: 'master' | 'explorer' | 'learner';
}

export interface ModeProgressStats {
  attempts: number;
  bestScore: number;
  bestTotal: number;
  bestPercentage: number;
  lastScore: number;
  lastTotal: number;
  lastPlayedAt: string;
}

export interface DailyStreakState {
  current: number;
  longest: number;
  lastCompletedDate: string | null;
  completedDates: string[];
}

export type BadgeTier = 'bronze' | 'silver' | 'gold' | 'diamond';

export type BadgeCategory =
  | 'history'
  | 'food'
  | 'monuments'
  | 'geography'
  | 'culture'
  | 'streak'
  | 'knowledge'
  | 'mastery';

export interface AchievementBadge {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  requirementText: LocalizedText;
  category: BadgeCategory;
  tier: BadgeTier;
  iconName: string;
  emoji?: string;
  xpReward?: number;
  actionRoute?: string;
  actionLabel?: LocalizedText;
  isUnlocked: boolean;
  unlockedAt: string | null;
  progress: number; // 0 to 100 percentage
  currentMetric: number;
  targetMetric: number;
  metricLabel: LocalizedText;
}

export interface WeeklyStatsState {
  weekKey: string; // ISO YYYY-Www
  quizzesCompleted: number;
  correctAnswers: number;
  xpEarned: number;
}

export interface UserProfileCustomization {
  displayName: string;
  titleKey: 'explorer' | 'historian' | 'connoisseur' | 'scholar';
  avatarId: string;
  regionTag?: string;
}

export interface UserProgressState {
  version: 1;
  totalQuizzesCompleted: number;
  totalQuestionsAnswered: number;
  totalCorrectAnswers: number;
  dailyStreak: DailyStreakState;
  modeStats: Partial<Record<QuizMode, ModeProgressStats>>;
  recentHistory: QuizAttemptRecord[];
  unlockedBadges?: Record<string, string>; // badgeId -> ISO string
  readArticleSlugs?: string[]; // slugs of completed Knowledge Hub guides
  profile?: UserProfileCustomization;
  weeklyStats?: WeeklyStatsState;
}

export type RouteMatch =
  | { page: 'home'; lang: Lang }
  | { page: 'quiz-hub'; lang: Lang }
  | { page: 'quiz-play'; lang: Lang; mode: string }
  | { page: 'knowledge-hub'; lang: Lang }
  | { page: 'culture-study'; lang: Lang }
  | { page: 'article'; lang: Lang; slug: string }
  | { page: 'categories'; lang: Lang }
  | { page: 'events'; lang: Lang }
  | { page: 'profile'; lang: Lang }
  | { page: 'about'; lang: Lang }
  | { page: 'contact'; lang: Lang }
  | { page: 'privacy-policy'; lang: Lang }
  | { page: 'disclaimer'; lang: Lang }
  | { page: 'terms'; lang: Lang }
  | { page: 'licenses'; lang: Lang }
  | { page: 'not-found'; lang: Lang; pathname: string };
