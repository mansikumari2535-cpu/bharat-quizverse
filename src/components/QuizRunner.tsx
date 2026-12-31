import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Flame,
  RotateCcw,
  RotateCw,
  Share2,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { KNOWLEDGE_ARTICLE_SUMMARIES } from '../data/articleSummaries';
import { QUIZ_MODES } from '../data/quizzes';
import { UI_COPY, t } from '../data/translations';
import type {
  Lang,
  LocalizedQuizQuestion,
  QuizMode,
  UserProgressState,
} from '../types/bharat';
import {
  buildShareSnippet,
  copyTextToClipboard,
  evaluateQuizAnswers,
  getQuizSessionProgress,
  OFFICIAL_SITE_ORIGIN,
  type QuizSessionProgress,
} from '../utils/quizEngine';
import { buildPath } from '../utils/routing';
import { LEVEL_ACCENTS, MODE_PALETTES } from '../utils/themeColors';
import {
  BADGE_TIER_COLORS,
  evaluateUserBadges,
  getBadgeCelebrationEmoji,
} from '../utils/achievementBadges';
import { emitBadgeCelebration, type BadgeCelebrationItem } from '../utils/dailyCheckIn';
import { openGlobalLeaderboard } from '../utils/leaderboard';
import {
  loadLocalLeaderboard,
  qualifiesForTopTen,
  sanitizeInitials,
  saveLocalScoreAndNotify,
} from '../utils/localLeaderboard';
import {
  isStreakMilestoneCount,
  playCorrectSound,
  playStreakMilestoneSound,
  playVictorySound,
  playWrongSound,
} from '../utils/soundEffects';
import {
  getDisplayStreak,
  loadUserProgress,
  recordCompletionWithHighlights,
} from '../utils/userProgress';
import { triggerFestiveCelebration } from '../utils/festiveConfetti';
import { HeritageVisual } from './HeritageVisual';
import { AnimatedNumber } from './MotionPrimitives';
import { ScoreCardGenerator } from './ScoreCardGenerator';
import { ShareResultSnippet } from './ShareResultSnippet';

interface QuizRunnerProps {
  mode: QuizMode;
  lang: Lang;
  questions: LocalizedQuizQuestion[];
  dateKey: string;
  onNavigate: (path: string) => void;
  onDailyCompleted?: (scoreText: string) => void;
  onProgressChange?: (progress: QuizSessionProgress) => void;
}

const OPTION_LETTERS_EN = ['A', 'B', 'C', 'D'];
const OPTION_LETTERS_HI = ['अ', 'ब', 'स', 'द'];

const OPTION_BADGE_COLORS = [
  'bg-blue-50 text-blue-700 border-blue-200',
  'bg-amber-50 text-amber-800 border-amber-200',
  'bg-teal-50 text-teal-800 border-teal-200',
  'bg-pink-50 text-pink-800 border-pink-200',
];



export function QuizRunner({
  mode,
  lang,
  questions,
  dateKey,
  onNavigate,
  onDailyCompleted,
  onProgressChange,
}: QuizRunnerProps) {
  const modeMeta = useMemo(() => QUIZ_MODES.find((m) => m.id === mode)!, [mode]);
  const palette = MODE_PALETTES[mode];
  const prefersReduced = useReducedMotion();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [isTrophyFlipped, setIsTrophyFlipped] = useState(false);
  const [userProgress, setUserProgress] = useState<UserProgressState>(() => loadUserProgress());
  const [runHighlights, setRunHighlights] = useState<{
    isNewHighScore: boolean;
    previousBestPercentage: number | null;
    newlyUnlockedBadgeIds: string[];
  } | null>(null);
  const [initialsInput, setInitialsInput] = useState<string>(() => {
    const profileName = loadUserProgress().profile?.displayName ?? '';
    return sanitizeInitials(profileName.replace(/[^A-Za-z0-9]/g, '').slice(0, 3));
  });
  const [localSaveState, setLocalSaveState] = useState<{
    saved: boolean;
    rank: number | null;
    initials: string;
    error: string | null;
  }>({ saved: false, rank: null, initials: '', error: null });

  const recordedRunRef = useRef(false);
  const answerStreakRef = useRef(0);
  const onProgressChangeRef = useRef(onProgressChange);
  onProgressChangeRef.current = onProgressChange;

  useEffect(() => {
    answerStreakRef.current = 0;
  }, [mode, questions]);

  const currentQuestion = questions[currentIndex];
  const selectedOption = currentQuestion ? selectedAnswers[currentQuestion.id] : undefined;
  const hasAnswered = selectedOption !== undefined;

  const sessionProgress = useMemo(
    () => getQuizSessionProgress(questions, currentIndex, selectedAnswers, showResults),
    [questions, currentIndex, selectedAnswers, showResults],
  );

  useEffect(() => {
    onProgressChangeRef.current?.(sessionProgress);
  }, [sessionProgress]);

  const summary = useMemo(
    () => evaluateQuizAnswers(questions, selectedAnswers),
    [questions, selectedAnswers],
  );

  const runningCorrectCount = useMemo(() => {
    let count = 0;
    for (const q of questions) {
      if (selectedAnswers[q.id] === q.correctIndex) {
        count += 1;
      }
    }
    return count;
  }, [questions, selectedAnswers]);

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion || hasAnswered) {
      return;
    }
    if (optionIndex === currentQuestion.correctIndex) {
      const nextStreak = answerStreakRef.current + 1;
      answerStreakRef.current = nextStreak;
      if (isStreakMilestoneCount(nextStreak)) {
        playStreakMilestoneSound();
      } else {
        playCorrectSound(nextStreak);
      }
    } else {
      answerStreakRef.current = 0;
      playWrongSound();
    }
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowResults(true);
      const finalSummary = evaluateQuizAnswers(questions, selectedAnswers);
      let unlockedBadgeCount = 0;
      let hitDailyStreakMilestone = false;
      if (!recordedRunRef.current) {
        recordedRunRef.current = true;
        const previousDailyStreak = userProgress.dailyStreak.current;
        const result = recordCompletionWithHighlights({
          mode,
          correctCount: finalSummary.correctCount,
          totalQuestions: finalSummary.totalQuestions,
          dateKey,
        });
        setUserProgress(result.state);
        hitDailyStreakMilestone =
          result.state.dailyStreak.current > previousDailyStreak &&
          isStreakMilestoneCount(result.state.dailyStreak.current);
        setRunHighlights({
          isNewHighScore: result.isNewHighScore,
          previousBestPercentage: result.previousBestPercentage,
          newlyUnlockedBadgeIds: result.newlyUnlockedBadgeIds,
        });
        unlockedBadgeCount = result.newlyUnlockedBadgeIds.length;
        if (unlockedBadgeCount > 0) {
          const unlockedItems: BadgeCelebrationItem[] = evaluateUserBadges(result.state)
            .badges.filter((badge) => result.newlyUnlockedBadgeIds.includes(badge.id))
            .map((badge) => ({
              id: badge.id,
              title: badge.title,
              description: badge.description,
              tier: badge.tier,
              emoji: badge.emoji ?? getBadgeCelebrationEmoji(badge.iconName),
              xpAwarded: badge.xpReward,
              kind: 'badge',
              unlockedAt: badge.unlockedAt ?? new Date().toISOString(),
            }));
          emitBadgeCelebration(unlockedItems);
        }
        if (mode === 'daily') {
          onDailyCompleted?.(`${finalSummary.correctCount}/${finalSummary.totalQuestions}`);
        }
      }
      if (unlockedBadgeCount === 0) {
        if (hitDailyStreakMilestone) {
          playStreakMilestoneSound();
        } else {
          playVictorySound();
        }
        if (finalSummary.percentage >= 50) {
          triggerFestiveCelebration(0.5, 0.35, finalSummary.percentage >= 80 ? 85 : 55);
        }
      }
    }
  };

  const handleReset = () => {
    recordedRunRef.current = false;
    answerStreakRef.current = 0;
    setCurrentIndex(0);
    setSelectedAnswers({});
    setShowResults(false);
    setShareCopied(false);
    setIsTrophyFlipped(false);
    setRunHighlights(null);
    setLocalSaveState({ saved: false, rank: null, initials: '', error: null });
    setUserProgress(loadUserProgress());
  };

  const handleSaveLocalScore = (e: React.FormEvent) => {
    e.preventDefault();
    if (localSaveState.saved) return;
    const clean = sanitizeInitials(initialsInput);
    if (!clean) {
      setLocalSaveState({
        saved: false,
        rank: null,
        initials: '',
        error:
          lang === 'hi'
            ? 'कृपया 1 से 4 अक्षरों/अंकों के इनिशियल्स दर्ज करें।'
            : 'Please enter 1–4 letters or digits for your initials.',
      });
      return;
    }
    const result = saveLocalScoreAndNotify({
      initials: clean,
      mode,
      score: summary.correctCount,
      total: summary.totalQuestions,
      dateKey,
    });
    setLocalSaveState({
      saved: true,
      rank: result.rank,
      initials: clean,
      error: null,
    });
  };

  const questionOutcomes = useMemo(
    () => questions.map((q) => selectedAnswers[q.id] === q.correctIndex),
    [questions, selectedAnswers],
  );

  const buildOfficialChallengeUrl = () => {
    const sharePath = buildPath(`/quiz/${mode}`, lang);
    const params = new URLSearchParams({
      challenge: mode,
      score: String(summary.correctCount),
      total: String(summary.totalQuestions),
      band: summary.band,
      streak: String(getDisplayStreak(userProgress, dateKey).activeStreak),
      lang,
    });
    const challenger = (userProgress.profile?.displayName ?? '').replace(/\s+/g, ' ').trim().slice(0, 30);
    if (challenger) params.set('challenger', challenger);
    return `${OFFICIAL_SITE_ORIGIN}${sharePath}?${params.toString()}`;
  };

  const handleShare = async () => {
    const shareUrl = buildOfficialChallengeUrl();
    const shareText = buildShareSnippet({
      quizTitle: t(modeMeta.title, lang),
      summary,
      lang,
      dateKey,
      style: 'detailed',
      questionOutcomes,
      streakDays: getDisplayStreak(userProgress, dateKey).activeStreak,
      shareUrl,
    });
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${t(modeMeta.title, lang)} — Bharat QuizVerse`,
          text: shareText,
        });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        // Fall through to clipboard copy
      }
    }
    const ok = await copyTextToClipboard(shareText);
    if (ok) {
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2600);
    }
  };

  if (questions.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-[#FAFAF8] p-8 text-center">
        <p className="text-base font-medium text-[#0F2347]">
          {t(UI_COPY.quiz.notFoundTitle, lang)}
        </p>
      </div>
    );
  }

  if (showResults) {
    const bandMessage = UI_COPY.quiz.bandMessages[summary.band];
    const streakInfo = getDisplayStreak(userProgress, dateKey);
    const modeStat = userProgress.modeStats[mode];

    const badgeEval = evaluateUserBadges(userProgress);
    const activeBadge =
      badgeEval.badges.find(
        (b) =>
          b.isUnlocked &&
          ((b.category === 'history' && mode === 'india-gk') ||
            (b.category === 'food' && mode === 'indian-food') ||
            (b.category === 'monuments' && mode === 'guess-monument') ||
            (b.category === 'geography' && mode === 'guess-state') ||
            (b.category === 'culture' && mode === 'indian-culture') ||
            (b.id === 'first-step' && userProgress.totalQuizzesCompleted === 1) ||
            (b.id === 'perfect-harmony' && summary.percentage === 100)),
      ) ??
      badgeEval.badges.find((b) => b.isUnlocked) ??
      null;

    const modeToBadgeId: Record<QuizMode, string> = {
      'india-gk': 'history-buff',
      'indian-food': 'foodie-expert',
      'guess-monument': 'monument-explorer',
      'guess-state': 'state-navigator',
      'indian-culture': 'culture-connoisseur',
      daily: 'daily-devotee',
    };
    const newlyUnlockedBadges = badgeEval.badges.filter((b) =>
      runHighlights?.newlyUnlockedBadgeIds.includes(b.id),
    );
    const arenaBadge =
      badgeEval.badges.find((b) => b.id === modeToBadgeId[mode]) ??
      badgeEval.badges.find((b) => !b.isUnlocked) ??
      null;

    const relatedArticles = Array.from(
      new Set(questions.map((q) => q.relatedArticleSlug).filter(Boolean) as string[]),
    )
      .map((slug) => KNOWLEDGE_ARTICLE_SUMMARIES.find((a) => a.slug === slug))
      .filter((a): a is NonNullable<typeof a> => Boolean(a))
      .slice(0, 2);

    const streakUnit =
      streakInfo.activeStreak === 1
        ? t(UI_COPY.progress.oneDayUnit, lang)
        : t(UI_COPY.progress.dayUnit, lang);

    return (
      <motion.section
        aria-label={t(UI_COPY.quiz.resultsTitle, lang)}
        initial={prefersReduced ? false : { opacity: 0, scale: 0.97, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        className="card-3d-elevated festive-card-glow overflow-hidden rounded-2xl border-2 border-amber-300/80 bg-white"
      >
        {/* Festive Results Banner */}
        <div className={`bg-gradient-to-r ${palette.gradientBg} px-6 py-6 text-white sm:px-10`}>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold tracking-wide text-amber-200">
                ✨ {t(modeMeta.title, lang)}
              </p>
              <h2
                className="mt-1 text-2xl font-bold sm:text-3xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {t(UI_COPY.quiz.resultsTitle, lang)}
              </h2>
              <p className="mt-1.5 text-sm text-white/90">{t(bandMessage, lang)}</p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  triggerFestiveCelebration(
                    (rect.left + rect.width / 2) / window.innerWidth,
                    (rect.top + rect.height / 2) / window.innerHeight,
                    75,
                  );
                }}
                title={lang === 'hi' ? 'उत्सव मनाएं' : 'Celebrate Score'}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400/20 px-3.5 py-2 text-xs font-bold text-amber-200 ring-1 ring-amber-300/40 transition-colors hover:bg-amber-400/30"
              >
                <span>🌸</span>
                <span>{lang === 'hi' ? 'उत्सव मनाएं' : 'Celebrate'}</span>
              </button>
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/15 text-amber-300 shadow-inner">
                <Award className="h-8 w-8" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-10">
          {/* Personal High Score, Newly Earned Badges & Arena Badge Progress */}
          {(runHighlights &&
            (runHighlights.isNewHighScore || newlyUnlockedBadges.length > 0)) ||
          arenaBadge ? (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.08 }}
              className="mb-6 rounded-2xl border border-amber-300 bg-gradient-to-r from-[#FFF7ED] via-amber-50/80 to-emerald-50/60 p-4 sm:p-5"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="space-y-2.5 flex-1">
                  {runHighlights?.isNewHighScore ? (
                    <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#9A3412]">
                      <Trophy className="h-4 w-4 text-[#D96B12]" aria-hidden="true" />
                      <span>
                        {runHighlights.previousBestPercentage === null
                          ? lang === 'hi'
                            ? 'पहला व्यक्तिगत सर्वश्रेष्ठ स्कोर दर्ज!'
                            : 'First Personal High Score Recorded!'
                          : lang === 'hi'
                            ? `नया व्यक्तिगत सर्वश्रेष्ठ स्कोर! (पिछला: ${runHighlights.previousBestPercentage}% → नया: ${summary.percentage}%)`
                            : `New Personal High Score! (${runHighlights.previousBestPercentage}% → ${summary.percentage}%)`}
                      </span>
                    </div>
                  ) : null}

                  {newlyUnlockedBadges.length > 0 ? (
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                        <Sparkles className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                        <span>
                          {lang === 'hi' ? 'नया उपलब्धि पदक अनलॉक हुआ!' : 'Achievement Badge Unlocked!'}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {newlyUnlockedBadges.map((badge, idx) => {
                          const tierStyle = BADGE_TIER_COLORS[badge.tier];
                          return (
                            <motion.div
                              key={badge.id}
                              initial={prefersReduced ? false : { opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ type: 'spring', stiffness: 320, damping: 20, delay: idx * 0.08 }}
                              className={`card-shine-effect inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-bold shadow-xs ${tierStyle.border} bg-gradient-to-r ${tierStyle.bg} ${tierStyle.text}`}
                            >
                              <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                              <span>{t(badge.title, lang)}</span>
                              <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${tierStyle.badgeBg}`}>
                                {t(tierStyle.label, lang)}
                              </span>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  ) : arenaBadge ? (
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#0F2347]">
                        <span className="inline-flex items-center gap-1.5">
                          <Award className="h-4 w-4 text-[#D96B12]" aria-hidden="true" />
                          <span>
                            {arenaBadge.isUnlocked
                              ? lang === 'hi'
                                ? `अर्जित श्रेणी पदक: ${t(arenaBadge.title, lang)}`
                                : `Arena Badge Active: ${t(arenaBadge.title, lang)}`
                              : lang === 'hi'
                                ? `अगला लक्ष्य पदक: ${t(arenaBadge.title, lang)} (${t(arenaBadge.requirementText, lang)})`
                                : `Next Badge Goal: ${t(arenaBadge.title, lang)} (${t(arenaBadge.requirementText, lang)})`}
                          </span>
                        </span>
                        <span className="font-bold text-[#D96B12] tabular-nums">
                          {arenaBadge.progress}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full max-w-md overflow-hidden rounded-full bg-amber-200/70">
                        <motion.div
                          initial={prefersReduced ? false : { width: 0 }}
                          animate={{ width: `${arenaBadge.progress}%` }}
                          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                          className={`h-full rounded-full ${
                            arenaBadge.isUnlocked
                              ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                              : 'bg-gradient-to-r from-[#D96B12] to-[#EC4899]'
                          }`}
                        />
                      </div>
                    </div>
                  ) : null}
                </div>

                <a
                  href={buildPath('/profile', lang)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(buildPath('/profile', lang));
                  }}
                  className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#0F2347] hover:text-[#D96B12] hover:underline"
                >
                  <span>
                    {lang === 'hi'
                      ? 'सभी पदक एवं ऐतिहासिक आँकड़े देखें'
                      : 'View All Badges & Historical Stats'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          ) : null}

          {/* Interactive 3D Flip Trophy Medallion + Score Metrics */}
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-5">
              <div className="perspective-1200 h-full min-h-[210px]">
                <button
                  type="button"
                  onClick={() => setIsTrophyFlipped((prev) => !prev)}
                  aria-pressed={isTrophyFlipped}
                  className="preserve-3d relative h-full min-h-[210px] w-full cursor-pointer text-left transition-transform duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B12]"
                  style={{
                    transform: isTrophyFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  {/* Front Face */}
                  <div
                    className={`backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl bg-gradient-to-br ${palette.gradientBg} p-5 text-white shadow-lg`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-amber-200">
                        {t(modeMeta.shortTitle, lang)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-white/85">
                        <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t(UI_COPY.quiz.flipTrophyHint, lang)}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-4 py-2">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/20 text-amber-300">
                        <Trophy className="h-7 w-7" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-3xl font-bold tabular-nums">
                          {summary.correctCount} / {summary.totalQuestions}
                        </div>
                        <div className="mt-0.5 text-xs text-amber-100 tabular-nums">
                          {summary.percentage}% {t(UI_COPY.quiz.accuracyLabel, lang)}
                        </div>
                      </div>
                    </div>
                    <div className="text-xs text-white/80 tabular-nums">
                      {lang === 'hi' ? 'तिथि' : 'Date'}: {dateKey}
                    </div>
                  </div>

                  {/* Back Face */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-[#FFF7ED] via-white to-[#EEF2FF] p-5 text-[#0F2347] shadow-lg">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#D96B12]">
                        {t(UI_COPY.progress.summaryHeading, lang)}
                      </span>
                      <RotateCw className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    </div>
                    <div className="grid grid-cols-2 gap-3 py-2">
                      <div>
                        <div className="text-[11px] text-slate-500">
                          {t(UI_COPY.progress.bestScoreLabel, lang)}
                        </div>
                        <div className="mt-0.5 text-xl font-bold text-[#0F2347] tabular-nums">
                          {modeStat ? `${modeStat.bestScore}/${modeStat.bestTotal}` : `${summary.correctCount}/${summary.totalQuestions}`}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-slate-500">
                          {t(UI_COPY.progress.currentStreak, lang)}
                        </div>
                        <div className="mt-0.5 text-xl font-bold text-[#D96B12] tabular-nums">
                          {streakInfo.activeStreak} {streakUnit}
                        </div>
                      </div>
                    </div>
                    <div className="text-xs font-medium text-slate-600 tabular-nums">
                      {t(UI_COPY.progress.completedQuizzes, lang)}: {userProgress.totalQuizzesCompleted}
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Score Metrics & Local Progress Card */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-7">
              <div className="grid grid-cols-2 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-[#FAFAF8] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="p-4 sm:p-5">
                  <div className="text-xs text-slate-500">{t(UI_COPY.quiz.scoreLabel, lang)}</div>
                  <div className="mt-1 text-2xl font-bold text-[#0F2347] tabular-nums">
                    <AnimatedNumber value={summary.correctCount} /> / {summary.totalQuestions}
                  </div>
                </div>
                <div className="p-4 sm:p-5">
                  <div className="text-xs text-slate-500">{t(UI_COPY.quiz.accuracyLabel, lang)}</div>
                  <div className={`mt-1 text-2xl font-bold tabular-nums ${palette.accentText}`}>
                    <AnimatedNumber value={summary.percentage} suffix="%" />
                  </div>
                </div>
                <div className="col-span-2 p-4 sm:col-span-1 sm:p-5">
                  <div className="text-xs text-slate-500">
                    {t(UI_COPY.progress.currentStreak, lang)}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-xl font-bold text-[#D96B12] tabular-nums">
                    <Flame className="h-5 w-5 shrink-0 animate-flame-pulse" aria-hidden="true" />
                    <span>
                      <AnimatedNumber value={streakInfo.activeStreak} /> {streakUnit}
                    </span>
                  </div>
                </div>
              </div>

              {/* Local Browser Progress Summary Strip */}
              <div className={`flex flex-wrap items-center justify-between gap-4 rounded-xl border ${palette.border} ${palette.softBg} p-4`}>
                <div>
                  <h3 className="text-sm font-bold text-[#0F2347]">
                    {t(UI_COPY.progress.summaryHeading, lang)}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 tabular-nums">
                    {t(UI_COPY.progress.completedQuizzes, lang)}: {userProgress.totalQuizzesCompleted}
                    <span aria-hidden="true"> · </span>
                    {t(UI_COPY.progress.bestScoreLabel, lang)}:{' '}
                    {modeStat ? `${modeStat.bestScore}/${modeStat.bestTotal} (${modeStat.bestPercentage}%)` : `${summary.correctCount}/${summary.totalQuestions}`}
                    <span aria-hidden="true"> · </span>
                    {t(UI_COPY.progress.longestStreak, lang)}: {streakInfo.longestStreak}{' '}
                    {t(UI_COPY.progress.dayUnit, lang)}
                  </p>
                </div>
                <a
                  href={buildPath('/profile', lang)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(buildPath('/profile', lang));
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2347] hover:text-[#D96B12] hover:underline whitespace-nowrap"
                >
                  <span>{t(UI_COPY.progress.viewProfile, lang)}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Save Initials & Score to Local Top 10 Leaderboard */}
          {(() => {
            const currentLocalEntries = loadLocalLeaderboard();
            const qualifies = qualifiesForTopTen(
              currentLocalEntries,
              summary.correctCount,
              summary.totalQuestions,
            );
            const leaderboardPath = `${buildPath('/profile', lang)}#local-leaderboard`;

            return (
              <div className="mt-6 rounded-2xl border border-amber-200/90 bg-gradient-to-r from-[#FFFBEB] via-white to-[#FFF7ED] p-4 sm:p-5">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B45309]">
                      <Trophy className="h-4 w-4 text-[#D96B12]" aria-hidden="true" />
                      <span>
                        {lang === 'hi'
                          ? 'स्थानीय शीर्ष 10 लीडरबोर्ड'
                          : 'Local Top 10 Leaderboard'}
                      </span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-[#0F2347] sm:text-base">
                      {localSaveState.saved
                        ? localSaveState.rank !== null
                          ? lang === 'hi'
                            ? `${localSaveState.initials} रैंक #${localSaveState.rank} पर सहेजा गया!`
                            : `Saved ${localSaveState.initials} at Rank #${localSaveState.rank}!`
                          : lang === 'hi'
                            ? 'यह स्कोर शीर्ष 10 से बाहर रहा'
                            : 'Score did not displace the current Top 10'
                        : qualifies
                          ? lang === 'hi'
                            ? `शीर्ष 10 में शामिल हों! (${summary.correctCount}/${summary.totalQuestions} · ${summary.percentage}%)`
                            : `Save Your Score to the Top 10! (${summary.correctCount}/${summary.totalQuestions} · ${summary.percentage}%)`
                          : lang === 'hi'
                            ? 'इस बार शीर्ष 10 कटऑफ़ थोड़ा ऊपर है — फिर से प्रयास करें!'
                            : 'Just outside the current Top 10 — replay to climb higher!'}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {localSaveState.saved
                        ? lang === 'hi'
                          ? 'आपका परिणाम इस ब्राउज़र में सुरक्षित रूप से सहेजा गया है।'
                          : 'Stored privately in your browser’s local leaderboard.'
                        : lang === 'hi'
                          ? 'अपने 1–4 अक्षरों के इनिशियल्स (जैसे: MK, RAJ) दर्ज कर अंतिम स्कोर सहेजें।'
                          : 'Enter your 1–4 character initials (e.g. MK, ARJ) to record this final score locally.'}
                    </p>
                  </div>

                  {!localSaveState.saved && qualifies ? (
                    <form
                      onSubmit={handleSaveLocalScore}
                      className="flex flex-wrap items-center gap-2 shrink-0"
                    >
                      <label htmlFor="local-lb-initials" className="sr-only">
                        {lang === 'hi' ? 'इनिशियल्स' : 'Your initials'}
                      </label>
                      <input
                        id="local-lb-initials"
                        type="text"
                        inputMode="text"
                        autoComplete="off"
                        maxLength={4}
                        value={initialsInput}
                        onChange={(e) => {
                          setInitialsInput(sanitizeInitials(e.target.value));
                          if (localSaveState.error) {
                            setLocalSaveState((prev) => ({ ...prev, error: null }));
                          }
                        }}
                        placeholder="MK"
                        className="w-24 rounded-lg border border-amber-300 bg-white px-3 py-2 text-center text-sm font-extrabold uppercase tracking-widest text-[#0F2347] placeholder:text-slate-400 focus:border-[#D96B12] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="btn-3d-saffron inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold text-white whitespace-nowrap"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'hi' ? 'स्कोर सहेजें' : 'Save Score'}</span>
                      </button>
                    </form>
                  ) : (
                    <a
                      href={leaderboardPath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(buildPath('/profile', lang));
                        window.setTimeout(() => {
                          window.history.replaceState({}, '', leaderboardPath);
                          document
                            .getElementById('local-leaderboard')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }, 120);
                      }}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-4 py-2 text-xs font-bold text-[#9A3412] hover:bg-amber-50 whitespace-nowrap"
                    >
                      <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === 'hi' ? 'शीर्ष 10 देखें' : 'View Top 10'}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {localSaveState.error ? (
                  <p className="mt-2 text-xs font-semibold text-red-700" role="alert">
                    {localSaveState.error}
                  </p>
                ) : null}

                {localSaveState.saved && localSaveState.rank !== null ? (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-amber-200/70 pt-3 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                      <span>
                        {lang === 'hi'
                          ? `शीर्ष 10 लीडरबोर्ड में दर्ज (#${localSaveState.rank})`
                          : `Added to your Top 10 local leaderboard at #${localSaveState.rank}`}
                      </span>
                    </span>
                    <a
                      href={leaderboardPath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(buildPath('/profile', lang));
                        window.setTimeout(() => {
                          window.history.replaceState({}, '', leaderboardPath);
                          document
                            .getElementById('local-leaderboard')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }, 120);
                      }}
                      className="font-bold text-[#D96B12] hover:underline"
                    >
                      {lang === 'hi' ? 'पूरा लीडरबोर्ड देखें →' : 'See Full Top 10 →'}
                    </a>
                  </div>
                ) : null}
              </div>
            );
          })()}

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="btn-3d-navy inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_COPY.quiz.playAgain, lang)}</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="btn-3d-saffron inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
            >
              {shareCopied ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Share2 className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {shareCopied ? t(UI_COPY.quiz.copiedMessage, lang) : t(UI_COPY.quiz.shareResult, lang)}
              </span>
            </button>
            <button
              type="button"
              data-sound="custom"
              onClick={() => openGlobalLeaderboard('score')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-900 hover:bg-indigo-100"
            >
              <Trophy className="h-4 w-4 text-indigo-700" aria-hidden="true" />
              <span>{lang === 'hi' ? 'लीडरबोर्ड देखें' : 'Leaderboard'}</span>
            </button>
            <a
              href={buildPath('/quiz', lang)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(buildPath('/quiz', lang));
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2347] hover:border-[#0F2347] hover:bg-slate-50"
            >
              <span>{t(UI_COPY.quiz.allQuizzes, lang)}</span>
            </a>
          </div>

          {/* Neat Social Sharing Snippet Card with Copy & Web Share API */}
          <ShareResultSnippet
            quizTitle={t(modeMeta.title, lang)}
            summary={summary}
            lang={lang}
            dateKey={dateKey}
            questionOutcomes={questionOutcomes}
            streakDays={streakInfo.activeStreak}
            unlockedBadgeTitle={newlyUnlockedBadges[0] ? t(newlyUnlockedBadges[0].title, lang) : undefined}
            shareUrl={buildOfficialChallengeUrl()}
          />

          {/* Dynamic Score Card & Social Sharing */}
          <ScoreCardGenerator
            quizTitle={t(modeMeta.title, lang)}
            mode={mode}
            summary={summary}
            lang={lang}
            dateKey={dateKey}
            streakInfo={streakInfo}
            unlockedBadge={activeBadge}
          />

          {/* Related Knowledge Guides */}
          {relatedArticles.length > 0 ? (
            <div className="mt-8 border-t border-slate-200 pt-6">
              <h3 className="text-sm font-semibold text-[#0F2347]">
                {t(UI_COPY.quiz.relatedGuide, lang)}
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {relatedArticles.map((article) => {
                  const path = buildPath(`/knowledge/${article.slug}`, lang);
                  return (
                    <a
                      key={article.slug}
                      href={path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(path);
                      }}
                      className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-[#FAFAF8] p-4 transition-colors hover:border-[#D96B12] hover:bg-white"
                    >
                      <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B12]" aria-hidden="true" />
                      <div>
                        <div className="text-xs font-medium text-slate-500">
                          {t(article.categoryLabel, lang)}
                        </div>
                        <div className="mt-0.5 text-sm font-semibold text-[#0F2347] group-hover:text-[#D96B12]">
                          {t(article.title, lang)}
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </motion.section>
    );
  }

  const options = currentQuestion.options;
  const letters = lang === 'hi' ? OPTION_LETTERS_HI : OPTION_LETTERS_EN;
  const isCorrect = hasAnswered && selectedOption === currentQuestion.correctIndex;

  return (
    <section
      className={`card-3d-elevated overflow-hidden rounded-2xl border ${palette.border} bg-white`}
    >
      {/* Question Counter & Score Bar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 ${palette.softBg} px-5 py-4 sm:px-8`}
      >
        <div className="text-sm font-bold text-[#0F2347] tabular-nums">
          {t(UI_COPY.quiz.questionLabel, lang)} {currentIndex + 1} {t(UI_COPY.quiz.ofLabel, lang)}{' '}
          {questions.length}
        </div>
        <div className="flex flex-wrap items-center gap-2.5 text-sm font-medium text-slate-600 tabular-nums">
          {currentQuestion.level ? (
            <>
              <span className={`font-bold ${LEVEL_ACCENTS[currentQuestion.level].text}`}>
                {t(UI_COPY.levels.short[currentQuestion.level], lang)}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
            </>
          ) : null}
          {currentQuestion.metaLabel ? (
            <>
              <span className={`font-semibold ${palette.accentText}`}>
                {currentQuestion.metaLabel}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
            </>
          ) : null}
          <span className="font-bold text-[#0F2347]">
            {t(UI_COPY.quiz.scoreLabel, lang)}: {runningCorrectCount}/{questions.length}
          </span>
        </div>
      </div>

      {/* Question Stage */}
      <div className="p-5 sm:p-8 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={prefersReduced ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, x: -24 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-6 lg:grid-cols-12 lg:items-start"
          >
            <div className="lg:col-span-5">
              <HeritageVisual
                image={currentQuestion.image}
                alt={currentQuestion.imageAlt || currentQuestion.prompt}
                motif={currentQuestion.motif}
                caption={currentQuestion.metaLabel}
                className={`rounded-xl border ${palette.border} shadow-md`}
              />
            </div>

            <div className="lg:col-span-7">
              {currentQuestion.clue ? (
                <div className="mb-4 rounded-xl border border-amber-200 bg-gradient-to-r from-[#FFF7ED] to-[#FEF3C7]/60 p-4 text-sm leading-relaxed text-[#7C2D12]">
                  <span className="font-bold text-[#B85408]">
                    {t(UI_COPY.quiz.clueLabel, lang)}:{' '}
                  </span>
                  {currentQuestion.clue}
                </div>
              ) : null}

              <h2
                className="text-xl font-bold leading-snug text-[#0F2347] sm:text-2xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {currentQuestion.prompt}
              </h2>

              {/* Four Colorful Tactile 3D Options */}
              <div className="mt-5 grid gap-3">
                {options.map((optionText, idx) => {
                  const isSelected = selectedOption === idx;
                  const isOptionCorrect = idx === currentQuestion.correctIndex;

                  let buttonStyle =
                    'border-slate-200 bg-white text-[#0F2347] shadow-[0_3px_0_0_#E2E8F0] hover:border-[#1E3A8A] hover:bg-indigo-50/40 hover:shadow-[0_4px_0_0_#CBD5E1] active:translate-y-0.5';
                  let letterBadgeStyle = OPTION_BADGE_COLORS[idx % OPTION_BADGE_COLORS.length];

                  if (hasAnswered) {
                    if (isOptionCorrect) {
                      buttonStyle =
                        'border-emerald-600 bg-emerald-50 text-emerald-950 shadow-[0_3px_0_0_#059669]';
                      letterBadgeStyle = 'bg-emerald-600 text-white border-emerald-600';
                    } else if (isSelected && !isOptionCorrect) {
                      buttonStyle =
                        'border-red-600 bg-red-50 text-red-950 shadow-[0_3px_0_0_#DC2626]';
                      letterBadgeStyle = 'bg-red-600 text-white border-red-600';
                    } else {
                      buttonStyle = 'border-slate-200 bg-slate-50/70 text-slate-500 shadow-none';
                      letterBadgeStyle = 'bg-slate-100 text-slate-500 border-slate-200';
                    }
                  }

                  return (
                    <motion.button
                      key={`${currentQuestion.id}-opt-${idx}`}
                      type="button"
                      data-sound="custom"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(idx)}
                      whileHover={hasAnswered || prefersReduced ? undefined : { x: 4, y: -1 }}
                      whileTap={hasAnswered || prefersReduced ? undefined : { scale: 0.985 }}
                      animate={
                        hasAnswered && isSelected && !isOptionCorrect && !prefersReduced
                          ? { x: [0, -6, 6, -4, 0] }
                          : hasAnswered && isSelected && isOptionCorrect && !prefersReduced
                            ? { scale: [1, 1.025, 1] }
                            : undefined
                      }
                      transition={{ duration: 0.3 }}
                      className={`flex min-h-[50px] w-full items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B12] ${buttonStyle}`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-xs font-bold ${letterBadgeStyle}`}
                        >
                          {letters[idx]}
                        </span>
                        <span>{optionText}</span>
                      </span>
                      {hasAnswered && isOptionCorrect ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                      ) : null}
                      {hasAnswered && isSelected && !isOptionCorrect ? (
                        <XCircle className="h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
                      ) : null}
                    </motion.button>
                  );
                })}
              </div>

              {/* Instant Feedback & Explanation */}
              <AnimatePresence>
                {hasAnswered ? (
                  <motion.div
                    key={`${currentQuestion.id}-feedback`}
                    role="status"
                    aria-live="polite"
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className={`mt-5 rounded-xl border p-4 sm:p-5 ${
                      isCorrect
                        ? 'border-emerald-300 bg-gradient-to-br from-emerald-50 to-teal-50/60 text-emerald-950'
                        : 'border-red-300 bg-gradient-to-br from-red-50 to-orange-50/50 text-red-950'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-sm font-bold">
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                          <span>{t(UI_COPY.quiz.correctLabel, lang)}</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-red-700" aria-hidden="true" />
                          <span>{t(UI_COPY.quiz.incorrectLabel, lang)}</span>
                        </>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-800">
                      {currentQuestion.explanation}
                    </p>
                    {currentQuestion.factHighlight ? (
                      <p className="mt-2 text-xs font-semibold text-[#0F2347]">
                        {currentQuestion.factHighlight}
                      </p>
                    ) : null}

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      {currentQuestion.relatedArticleSlug ? (
                        <a
                          href={buildPath(`/knowledge/${currentQuestion.relatedArticleSlug}`, lang)}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(
                              buildPath(`/knowledge/${currentQuestion.relatedArticleSlug}`, lang),
                            );
                          }}
                          className="text-xs font-semibold text-[#0F2347] underline hover:text-[#D96B12]"
                        >
                          {t(UI_COPY.quiz.relatedGuide, lang)}
                        </a>
                      ) : (
                        <span />
                      )}

                      <motion.button
                        type="button"
                        data-sound={currentIndex + 1 < questions.length ? undefined : 'custom'}
                        onClick={handleNext}
                        whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                        whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                        className={`${palette.buttonClass} inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold`}
                      >
                        <span>
                          {currentIndex + 1 < questions.length
                            ? t(UI_COPY.quiz.nextQuestion, lang)
                            : t(UI_COPY.quiz.seeResults, lang)}
                        </span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </motion.button>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
