import { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertCircle, ArrowRight, Check, Flame, RotateCcw, Sparkles, Trophy, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HeritageVisual } from '../components/HeritageVisual';
import {
  MotionReveal,
  MotionStaggerGrid,
  MotionStaggerItem,
} from '../components/MotionPrimitives';
import { QuizRunner } from '../components/QuizRunner';
import { SeoHead } from '../components/SeoHead';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { QUIZ_MODES } from '../data/quizzes';
import { UI_COPY, t } from '../data/translations';
import type {
  DifficultyLevel,
  Lang,
  LocalizedQuizQuestion,
  QuizLevelFilter,
  UserProgressState,
} from '../types/bharat';
import { getCachedQuestions, loadQuestionsForLang } from '../utils/questionLoader';
import {
  getLocalDateKey,
  getQuestionsForMode,
  getQuizSessionProgress,
  isValidQuizMode,
  type QuizSessionProgress,
} from '../utils/quizEngine';
import { buildPath } from '../utils/routing';
import { LEVEL_ACCENTS, MODE_PALETTES } from '../utils/themeColors';
import {
  getDisplayStreak,
  loadUserProgress,
  subscribeToUserProgress,
} from '../utils/userProgress';

interface QuizHubPageProps {
  lang: Lang;
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function QuizHubPage({ lang, currentPath, onNavigate }: QuizHubPageProps) {
  const [userProgress, setUserProgress] = useState<UserProgressState>(() => loadUserProgress());

  useEffect(() => {
    return subscribeToUserProgress(() => {
      setUserProgress(loadUserProgress());
    });
  }, []);

  const title =
    lang === 'hi'
      ? 'सभी भारत GK क्विज़ – राज्य, स्मारक व MCQ उत्तर सहित | Bharat QuizVerse'
      : 'All India GK Quizzes – MCQs with Answers | Bharat QuizVerse';
  const desc =
    lang === 'hi'
      ? 'भारत के सामान्य ज्ञान, राज्यों, प्रसिद्ध स्मारकों, भारतीय संस्कृति और क्षेत्रीय भोजन पर हिंदी व अंग्रेजी में इंटरैक्टिव क्विज़ खेलें।'
      : 'Play free bilingual quizzes on India GK, Guess the State, Guess the Monument, Indian Culture, Indian Food, and Daily India Challenges.';

  const hubSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: title,
        description: desc,
        inLanguage: lang,
        url: `https://bharat-quizverse.vercel.app${buildPath('/quiz', lang)}`,
      },
      {
        '@type': 'ItemList',
        name: t(UI_COPY.home.interactiveTitle, lang),
        itemListElement: QUIZ_MODES.map((m, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: t(m.title, lang),
          url: `https://bharat-quizverse.vercel.app${buildPath(`/quiz/${m.id}`, lang)}`,
        })),
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title={title}
        description={desc}
        lang={lang}
        pathname={currentPath}
        keywords={
          lang === 'hi'
            ? 'भारत क्विज़, सामान्य ज्ञान प्रश्नोत्तरी, राज्य पहचानो क्विज़, स्मारक क्विज़, भारतीय व्यंजन क्विज़'
            : 'India quizzes, India GK quiz, guess the Indian state, guess the monument, Indian food quiz, daily quiz India'
        }
        breadcrumbs={[{ name: t(UI_COPY.nav.quizzes, lang), path: buildPath('/quiz', lang) }]}
        schema={hubSchema}
      />
      <Breadcrumbs
        lang={lang}
        items={[{ label: t(UI_COPY.nav.quizzes, lang) }]}
        onNavigate={onNavigate}
      />

      <MotionReveal>
        <div className="rounded-2xl border border-amber-300/80 bg-gradient-to-r from-[#FFEDD5] via-[#FCE7F3]/75 to-[#E0F2FE]/80 bg-festive-rangoli p-6 sm:p-8">
          <div className="max-w-3xl">
            <h1
              className="text-3xl font-bold tracking-tight text-[#0F2347] sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(UI_COPY.home.interactiveTitle, lang)}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {t(UI_COPY.home.interactiveSubtitle, lang)}
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {(['beginner', 'intermediate', 'advanced'] as const).map((lvl) => {
              const accent = LEVEL_ACCENTS[lvl];
              return (
                <div key={lvl} className={`rounded-xl border p-4 ${accent.surface}`}>
                  <div className={`text-xs font-bold ${accent.text}`}>
                    {t(UI_COPY.levels[lvl], lang)}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {t(UI_COPY.levels.descriptions[lvl], lang)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </MotionReveal>

      <MotionStaggerGrid className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {QUIZ_MODES.map((mode) => {
          const path = buildPath(`/quiz/${mode.id}`, lang);
          const palette = MODE_PALETTES[mode.id];
          const stat = userProgress.modeStats[mode.id];

          return (
            <MotionStaggerItem key={mode.id} className="h-full">
              <Tilt3DCard className="h-full rounded-2xl">
                <article
                  className={`card-3d-elevated group flex h-full flex-col overflow-hidden rounded-2xl border ${palette.border} ${palette.softBg} transition-colors ${palette.hoverBorder}`}
                >
                  <div className={`h-1.5 w-full bg-gradient-to-r ${palette.barGradient}`} />
                  <HeritageVisual
                    image={mode.image}
                    alt={mode.imageAlt ? t(mode.imageAlt, lang) : t(mode.title, lang)}
                    motif={mode.motif}
                    caption={t(mode.shortTitle, lang)}
                    aspectClass="aspect-[4/3]"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                      <span className={palette.accentText}>{t(mode.shortTitle, lang)}</span>
                      {stat ? (
                        <span className="text-slate-600 tabular-nums">
                          {t(UI_COPY.progress.bestScoreLabel, lang)}: {stat.bestScore}/{stat.bestTotal} ({stat.bestPercentage}%) · {stat.attempts} {t(UI_COPY.progress.attemptsLabel, lang)}
                        </span>
                      ) : null}
                    </div>
                    <h2 className="mt-1.5 text-lg font-bold text-[#0F2347]">
                      {t(mode.title, lang)}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {t(mode.description, lang)}
                    </p>
                    <div className="mt-5">
                      <a
                        href={path}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(path);
                        }}
                        className={`${palette.buttonClass} inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold`}
                      >
                        <span>{t(UI_COPY.home.playQuiz, lang)}</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </Tilt3DCard>
            </MotionStaggerItem>
          );
        })}
      </MotionStaggerGrid>
    </div>
  );
}

interface QuizPlayPageProps {
  lang: Lang;
  modeSlug: string;
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function QuizPlayPage({ lang, modeSlug, currentPath, onNavigate }: QuizPlayPageProps) {
  const validMode = isValidQuizMode(modeSlug) ? modeSlug : null;
  const dateKey = useMemo(() => getLocalDateKey(), []);
  const [selectedLevel, setSelectedLevel] = useState<QuizLevelFilter>('all');

  const [loadedData, setLoadedData] = useState<{
    lang: Lang;
    questions: LocalizedQuizQuestion[];
  } | null>(() => {
    const cached = getCachedQuestions(lang);
    return cached ? { lang, questions: cached } : null;
  });
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);
  const [userProgress, setUserProgress] = useState<UserProgressState>(() => loadUserProgress());

  useEffect(() => {
    return subscribeToUserProgress(() => {
      setUserProgress(loadUserProgress());
    });
  }, []);

  useEffect(() => {
    if (!validMode) return;
    const cached = getCachedQuestions(lang);
    if (cached) {
      setLoadedData({ lang, questions: cached });
      setLoadError(null);
      return;
    }

    let cancelled = false;
    setLoadError(null);

    loadQuestionsForLang(lang)
      .then((items) => {
        if (!cancelled) {
          setLoadedData({ lang, questions: items });
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setLoadError(
            err instanceof Error ? err.message : t(UI_COPY.quiz.loadErrorDesc, lang),
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [lang, validMode, reloadToken]);

  const modeQuestions = useMemo(() => {
    if (!validMode || !loadedData) {
      return [];
    }
    return getQuestionsForMode(loadedData.questions, validMode, dateKey, selectedLevel);
  }, [loadedData, validMode, dateKey, selectedLevel]);

  const defaultProgress = useMemo(() => {
    return getQuizSessionProgress(modeQuestions, 0, {}, false);
  }, [modeQuestions]);

  const sessionKey = `${validMode ?? 'none'}-${selectedLevel}`;
  const [liveProgress, setLiveProgress] = useState<{
    sessionKey: string;
    progress: QuizSessionProgress;
  } | null>(null);

  const handleProgressChange = useCallback(
    (next: QuizSessionProgress) => {
      if (!validMode) return;
      setLiveProgress({ sessionKey: `${validMode}-${selectedLevel}`, progress: next });
    },
    [validMode, selectedLevel],
  );

  const [dismissChallenge, setDismissChallenge] = useState(false);

  const challengeInfo = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const query = currentPath.includes('?')
      ? currentPath.slice(currentPath.indexOf('?'))
      : window.location.search;
    const params = new URLSearchParams(query);
    const rawScore = params.get('score');
    const rawTotal = params.get('total');
    const challengeMode = params.get('challenge');
    const rawChallenger = params.get('challenger');
    const challenger = rawChallenger
      ? rawChallenger.replace(/\s+/g, ' ').trim().slice(0, 30)
      : '';
    if (rawScore !== null && rawTotal !== null) {
      const score = Math.max(0, parseInt(rawScore, 10));
      const total = Math.max(1, parseInt(rawTotal, 10));
      if (!Number.isNaN(score) && !Number.isNaN(total)) {
        const percent = Math.round((score / total) * 100);
        const band = params.get('band') || 'master';
        const streak = params.get('streak') || '0';
        return {
          score,
          total,
          percent,
          band,
          streak,
          challenger,
          challengeMode: challengeMode || validMode || 'india-gk',
        };
      }
    }
    return null;
  }, [currentPath, validMode]);

  if (!validMode) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <SeoHead
          title={`${t(UI_COPY.quiz.notFoundTitle, lang)} | Bharat QuizVerse`}
          description={t(UI_COPY.quiz.notFoundDesc, lang)}
          lang={lang}
          pathname={currentPath}
          robots="noindex, follow"
        />
        <Breadcrumbs
          lang={lang}
          items={[
            { label: t(UI_COPY.nav.quizzes, lang), to: buildPath('/quiz', lang) },
            { label: t(UI_COPY.quiz.notFoundTitle, lang) },
          ]}
          onNavigate={onNavigate}
        />
        <div className="rounded-2xl border border-slate-200 bg-[#FAFAF8] p-8 text-center">
          <h1
            className="text-2xl font-bold text-[#0F2347]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t(UI_COPY.quiz.notFoundTitle, lang)}
          </h1>
          <p className="mt-2 text-sm text-slate-600">{t(UI_COPY.quiz.notFoundDesc, lang)}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {QUIZ_MODES.map((m) => (
              <a
                key={m.id}
                href={buildPath(`/quiz/${m.id}`, lang)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(buildPath(`/quiz/${m.id}`, lang));
                }}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0F2347] hover:border-[#D96B12]"
              >
                {t(m.shortTitle, lang)}
              </a>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const meta = QUIZ_MODES.find((m) => m.id === validMode)!;
  const palette = MODE_PALETTES[validMode];
  const modeStat = userProgress.modeStats[validMode];
  const streakInfo = getDisplayStreak(userProgress, dateKey);
  const quizSchema = {
    '@context': 'https://schema.org',
    '@type': 'Quiz',
    name: t(meta.title, lang),
    description: t(meta.seoDescription, lang),
    inLanguage: lang,
    url: `https://bharat-quizverse.vercel.app${buildPath(`/quiz/${validMode}`, lang)}`,
    educationalLevel: selectedLevel === 'all' ? 'Beginner to Advanced' : selectedLevel,
    about: {
      '@type': 'Thing',
      name: t(meta.shortTitle, lang),
    },
    provider: {
      '@type': 'Organization',
      name: 'Bharat QuizVerse',
      url: 'https://bharat-quizverse.vercel.app/',
    },
  };

  const ogImageUrl = challengeInfo
    ? `/api/og-image?mode=${encodeURIComponent(challengeInfo.challengeMode)}&score=${challengeInfo.score}&total=${challengeInfo.total}&band=${encodeURIComponent(challengeInfo.band)}&streak=${encodeURIComponent(challengeInfo.streak)}${challengeInfo.challenger ? `&challenger=${encodeURIComponent(challengeInfo.challenger)}` : ''}&lang=${lang}`
    : `/api/og-image?mode=${validMode}&lang=${lang}`;

  const challengerDisplay =
    challengeInfo?.challenger || (lang === 'hi' ? 'आपके मित्र' : 'A friend');

  const seoTitle = challengeInfo
    ? lang === 'hi'
      ? `${challengerDisplay} की चुनौती: ${challengeInfo.score}/${challengeInfo.total} (${challengeInfo.percent}%) – ${t(meta.title, lang)} | Bharat QuizVerse`
      : `${challengerDisplay} Challenged You: ${challengeInfo.score}/${challengeInfo.total} (${challengeInfo.percent}%) – ${t(meta.title, lang)} | Bharat QuizVerse`
    : t(meta.seoTitle, lang);

  const seoDesc = challengeInfo
    ? lang === 'hi'
      ? `${challengerDisplay} ने ${challengeInfo.score}/${challengeInfo.total} (${challengeInfo.percent}%) स्कोर किया! क्या आप उनका रिकॉर्ड तोड़ सकते हैं?`
      : `${challengerDisplay} scored ${challengeInfo.score}/${challengeInfo.total} (${challengeInfo.percent}%) on Bharat QuizVerse! Can you beat their record?`
    : t(meta.seoDescription, lang);

  const isLoading = !loadedData && !loadError;
  const isUpdatingLang = Boolean(loadedData && loadedData.lang !== lang && !loadError);

  const progress =
    liveProgress && liveProgress.sessionKey === sessionKey
      ? liveProgress.progress
      : defaultProgress;

  const remainingLabel =
    progress.remainingCount === 0
      ? t(UI_COPY.quiz.sessionComplete, lang)
      : progress.remainingCount === 1
        ? t(UI_COPY.quiz.oneQuestionLeft, lang)
        : `${progress.remainingCount} ${t(UI_COPY.quiz.questionsLeft, lang)}`;

  const levelOptions: Array<{ id: QuizLevelFilter; label: string }> = [
    { id: 'all', label: t(UI_COPY.levels.all, lang) },
    { id: 'beginner', label: t(UI_COPY.levels.beginner, lang) },
    { id: 'intermediate', label: t(UI_COPY.levels.intermediate, lang) },
    { id: 'advanced', label: t(UI_COPY.levels.advanced, lang) },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title={seoTitle}
        description={seoDesc}
        lang={lang}
        pathname={currentPath}
        image={ogImageUrl}
        robots={
          challengeInfo
            ? 'noindex, follow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        }
        keywords={`${t(meta.title, lang)}, ${t(meta.shortTitle, lang)}, India quiz, Bharat QuizVerse`}
        breadcrumbs={[
          { name: t(UI_COPY.nav.quizzes, lang), path: buildPath('/quiz', lang) },
          { name: t(meta.title, lang), path: buildPath(`/quiz/${validMode}`, lang) },
        ]}
        schema={quizSchema}
      />
      <Breadcrumbs
        lang={lang}
        items={[
          { label: t(UI_COPY.nav.quizzes, lang), to: buildPath('/quiz', lang) },
          { label: t(meta.title, lang) },
        ]}
        onNavigate={onNavigate}
      />

      {/* Friend Challenge Alert Banner */}
      {challengeInfo && !dismissChallenge ? (
        <aside
          role="region"
          aria-label={t(UI_COPY.scoreCard.friendChallengeBannerTitle, lang)}
          className="mb-6 overflow-hidden rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-emerald-500/10 p-5 shadow-sm sm:p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#D96B12] to-[#B45309] text-white shadow-md">
                <Trophy className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                    {t(UI_COPY.scoreCard.friendChallengeBannerTitle, lang)}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-[#0F2347] sm:text-base">
                  {t(UI_COPY.scoreCard.friendChallengeBannerDesc, lang)
                    .replace('{challenger}', challengerDisplay)
                    .replace('{score}', String(challengeInfo.score))
                    .replace('{total}', String(challengeInfo.total))
                    .replace('{percent}', String(challengeInfo.percent))}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      document.getElementById('quiz-runner-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="btn-3d-saffron inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold text-white shadow-sm"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>{t(UI_COPY.scoreCard.acceptChallenge, lang)}</span>
                  </button>
                  <span className="text-xs font-medium text-slate-600">
                    {t(UI_COPY.progress.bestScoreLabel, lang)}: {challengeInfo.score}/{challengeInfo.total} ({challengeInfo.percent}%)
                  </span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDismissChallenge(true)}
              aria-label="Dismiss challenge banner"
              className="rounded-lg p-1 text-slate-400 hover:bg-black/5 hover:text-slate-700"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </aside>
      ) : null}

      {/* Colorful Quiz Mode Header & Difficulty Level Selector */}
      <div className={`mb-6 rounded-2xl border ${palette.border} ${palette.softBg} p-5 sm:p-6`}>
        <h1
          className="text-3xl font-bold tracking-tight text-[#0F2347] sm:text-4xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {t(meta.title, lang)}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">
          {t(meta.description, lang)}
        </p>

        {modeStat || (validMode === 'daily' && streakInfo.activeStreak > 0) ? (
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#0F2347] tabular-nums">
            {modeStat ? (
              <span className="inline-flex items-center gap-1.5">
                <Trophy className="h-3.5 w-3.5 text-[#D96B12]" aria-hidden="true" />
                <span>
                  {t(UI_COPY.progress.bestScoreLabel, lang)}: {modeStat.bestScore}/{modeStat.bestTotal} ({modeStat.bestPercentage}%)
                </span>
              </span>
            ) : null}
            {modeStat ? (
              <>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span className="text-slate-600">
                  {t(UI_COPY.progress.attemptsLabel, lang)}: {modeStat.attempts}
                </span>
              </>
            ) : null}
            {validMode === 'daily' && streakInfo.activeStreak > 0 ? (
              <>
                {modeStat ? <span aria-hidden="true" className="text-slate-400">·</span> : null}
                <span className="inline-flex items-center gap-1 text-[#D96B12]">
                  <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {t(UI_COPY.progress.currentStreak, lang)}: {streakInfo.activeStreak}{' '}
                    {streakInfo.activeStreak === 1
                      ? t(UI_COPY.progress.oneDayUnit, lang)
                      : t(UI_COPY.progress.dayUnit, lang)}
                  </span>
                </span>
              </>
            ) : null}
          </div>
        ) : null}

        <div className="mt-5 border-t border-slate-200/70 pt-4">
          <div className="mb-2 text-xs font-semibold text-slate-600">
            {t(UI_COPY.quiz.levelFilterHeading, lang)}
          </div>
          <div
            role="group"
            aria-label={t(UI_COPY.quiz.levelFilterHeading, lang)}
            className="flex flex-wrap gap-2"
          >
            {levelOptions.map((option) => {
              const isSelected = selectedLevel === option.id;
              const activeClass =
                option.id === 'all'
                  ? 'btn-3d-navy text-white'
                  : LEVEL_ACCENTS[option.id as DifficultyLevel].activeBg;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedLevel(option.id)}
                  aria-pressed={isSelected}
                  className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isSelected
                      ? activeClass
                      : 'border-slate-200 bg-white text-slate-700 hover:border-[#0F2347]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {loadError ? (
        <section
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50/70 p-8 text-center"
        >
          <AlertCircle className="mx-auto h-8 w-8 text-red-700" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-bold text-[#0F2347]">
            {t(UI_COPY.quiz.loadErrorTitle, lang)}
          </h2>
          <p className="mt-1 text-sm text-slate-700">{t(UI_COPY.quiz.loadErrorDesc, lang)}</p>
          <button
            type="button"
            onClick={() => setReloadToken((c) => c + 1)}
            className="btn-3d-navy mt-5 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{t(UI_COPY.quiz.retryLoad, lang)}</span>
          </button>
        </section>
      ) : isLoading ? (
        <div
          aria-live="polite"
          className="space-y-4 rounded-2xl border border-slate-200 bg-[#FAFAF8] p-8 text-center"
        >
          <div className="mx-auto h-3 w-48 rounded bg-slate-200" />
          <p className="text-sm font-medium text-[#0F2347]">
            {t(UI_COPY.quiz.loadingQuestions, lang)}
          </p>
        </div>
      ) : (
        <>
          {/* Top Session Progress Bar & Step Indicator */}
          <section
            aria-label={t(UI_COPY.quiz.sessionProgress, lang)}
            className={`mb-6 rounded-2xl border ${palette.border} bg-white p-4 shadow-xs sm:p-5`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
              <div className="font-bold text-[#0F2347] tabular-nums">
                {t(UI_COPY.quiz.stepLabel, lang)} {progress.currentStep}{' '}
                {t(UI_COPY.quiz.ofLabel, lang)} {progress.totalQuestions}
                {isUpdatingLang ? (
                  <span className="ml-2 text-xs font-normal text-slate-500">
                    · {t(UI_COPY.quiz.loadingQuestions, lang)}
                  </span>
                ) : null}
              </div>
              <div
                data-testid="questions-remaining"
                className={`font-bold tabular-nums ${palette.accentText}`}
              >
                {remainingLabel}
              </div>
            </div>

            {/* Visual Step Indicator */}
            <ol
              aria-label={t(UI_COPY.quiz.sessionProgress, lang)}
              className="mt-3 grid gap-2"
              style={{
                gridTemplateColumns: `repeat(${Math.max(1, progress.steps.length)}, minmax(0, 1fr))`,
              }}
            >
              {progress.steps.map((step) => {
                const isCurrent = step.status === 'current';
                const isCorrect = step.status === 'correct';
                const isIncorrect = step.status === 'incorrect';

                return (
                  <li
                    key={step.questionId}
                    aria-current={isCurrent ? 'step' : undefined}
                    className="flex flex-col items-center gap-1.5"
                  >
                    <div
                      className={`flex h-7 w-full items-center justify-center rounded-md border text-xs font-bold tabular-nums transition-all duration-150 ${
                        isCorrect
                          ? 'border-emerald-600 bg-emerald-600 text-white shadow-[0_2px_0_0_#065F46]'
                          : isIncorrect
                            ? 'border-red-600 bg-red-600 text-white shadow-[0_2px_0_0_#991B1B]'
                            : isCurrent
                              ? 'border-[#D96B12] bg-gradient-to-r from-[#F97316] to-[#D96B12] text-white shadow-[0_2px_0_0_#9A3412] ring-2 ring-[#F97316]/30'
                              : 'border-slate-300 bg-[#FAFAF8] text-slate-500'
                      }`}
                    >
                      {isCorrect ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : isIncorrect ? (
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <span>{step.stepNumber}</span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Continuous Colorful Gradient Progress Bar */}
            <div
              role="progressbar"
              aria-label={t(UI_COPY.quiz.sessionProgress, lang)}
              aria-valuenow={progress.progressPercentage}
              aria-valuemin={0}
              aria-valuemax={100}
              className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200"
            >
              <div
                className={`h-full bg-gradient-to-r ${palette.barGradient} transition-all duration-200`}
                style={{ width: `${progress.progressPercentage}%` }}
              />
            </div>
          </section>

          {/* Key includes selectedLevel so level switch resets run cleanly while EN/HI switch preserves progress */}
          <div id="quiz-runner-section">
            <QuizRunner
              key={sessionKey}
              mode={validMode}
              lang={lang}
              questions={modeQuestions}
              dateKey={dateKey}
              onNavigate={onNavigate}
              onProgressChange={handleProgressChange}
            />
          </div>
        </>
      )}
    </div>
  );
}
