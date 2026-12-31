import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Calendar,
  Camera,
  CheckCircle2,
  Compass,
  Flame,
  Landmark,
  MapPin,
  Sparkles,
  Trophy,
  Utensils,
} from 'lucide-react';
import { DailyCheckInWidget } from '../components/DailyCheckInWidget';
import { HeritageVisual } from '../components/HeritageVisual';
import { LocalLeaderboardSection } from '../components/LocalLeaderboardSection';
import {
  AnimatedNumber,
  MotionReveal,
  MotionStaggerGrid,
  MotionStaggerItem,
} from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { ARTICLE_CATEGORIES, KNOWLEDGE_ARTICLE_SUMMARIES } from '../data/articleSummaries';
import { FESTIVAL_SCHEDULE_SUMMARIES } from '../data/festivalScheduleMeta';
import { QUIZ_MODES } from '../data/quizzes';
import { UI_COPY, t } from '../data/translations';
import type { Lang, QuizMode, UserProgressState, VisualMotif } from '../types/bharat';
import {
  BADGE_TIER_COLORS,
  computeProfileStats,
  evaluateUserBadges,
} from '../utils/achievementBadges';
import { formatShortEventDate, getScheduledEvents } from '../utils/eventSchedule';
import { getLocalDateKey } from '../utils/quizEngine';
import { buildPath } from '../utils/routing';
import { CATEGORY_ACCENTS, LEVEL_ACCENTS, MODE_PALETTES } from '../utils/themeColors';
import {
  getDisplayStreak,
  loadUserProgress,
  subscribeToUserProgress,
} from '../utils/userProgress';

interface HomePageProps {
  lang: Lang;
  currentPath: string;
  onNavigate: (path: string) => void;
}

const LazyHeritage3DShowcase = lazy(() =>
  import('../components/Heritage3DShowcase').then((m) => ({
    default: m.Heritage3DShowcase,
  })),
);

function Heritage3DFallback({ lang }: { lang: Lang }) {
  return (
    <div className="card-3d-elevated relative overflow-hidden rounded-2xl border border-amber-200/90 bg-gradient-to-br from-[#0F2347] via-[#173363] to-[#2B174D] p-3 text-white shadow-xl">
      <div className="overflow-hidden rounded-xl border border-white/15">
        <HeritageVisual
          image="/src/assets/images/hero_india_heritage_1795925508911.jpg"
          alt={
            lang === 'hi'
              ? 'भारतीय स्थापत्य विरासत और सांस्कृतिक 3D प्रदर्शनी'
              : 'Bharat QuizVerse 3D Cultural Heritage Showcase'
          }
          motif="india-heritage"
          aspectClass="aspect-[16/11]"
          priority
        />
      </div>
    </div>
  );
}

function QuizModeIcon({ mode }: { mode: QuizMode }) {
  switch (mode) {
    case 'guess-state':
      return <MapPin className="h-4 w-4" aria-hidden="true" />;
    case 'guess-monument':
      return <Landmark className="h-4 w-4" aria-hidden="true" />;
    case 'indian-food':
      return <Utensils className="h-4 w-4" aria-hidden="true" />;
    case 'indian-culture':
      return <Sparkles className="h-4 w-4" aria-hidden="true" />;
    default:
      return <Compass className="h-4 w-4" aria-hidden="true" />;
  }
}

export function HomePage({ lang, currentPath, onNavigate }: HomePageProps) {
  const dateKey = getLocalDateKey();
  const [userProgress, setUserProgress] = useState<UserProgressState>(() => loadUserProgress());

  useEffect(() => {
    return subscribeToUserProgress(() => {
      setUserProgress(loadUserProgress());
    });
  }, []);

  const streakInfo = useMemo(
    () => getDisplayStreak(userProgress, dateKey),
    [userProgress, dateKey],
  );
  const profileStats = useMemo(() => computeProfileStats(userProgress), [userProgress]);
  const badgeResults = useMemo(() => evaluateUserBadges(userProgress), [userProgress]);
  const dailyScore = streakInfo.todayAttempt
    ? `${streakInfo.todayAttempt.correctCount}/${streakInfo.todayAttempt.totalQuestions}`
    : null;

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const featuredModes = QUIZ_MODES.filter((m) => m.id !== 'daily');
  const latestArticles = KNOWLEDGE_ARTICLE_SUMMARIES.slice(0, 6);
  const liveEvents = useMemo(
    () => getScheduledEvents(FESTIVAL_SCHEDULE_SUMMARIES, dateKey).filter((s) => s.isLive),
    [dateKey],
  );

  const seoTitle =
    lang === 'hi'
      ? 'भारत GK क्विज़, राज्य व स्मारक MCQ प्रश्नोत्तरी | Bharat QuizVerse'
      : 'India GK Quiz, States & Monuments MCQs | Bharat QuizVerse';
  const seoDesc =
    lang === 'hi'
      ? 'भारतीय राज्यों, ऐतिहासिक स्मारकों, क्षेत्रीय व्यंजनों और सामान्य ज्ञान पर हिंदी व अंग्रेजी में निःशुल्क इंटरैक्टिव क्विज़ और विस्तृत अध्ययन लेख।'
      : 'Explore India with free English and Hindi GK quizzes, Guess the State, Guess the Monument, Indian Food quizzes, and detailed study guides.';

  const canonicalOrigin = 'https://bharat-quizverse.vercel.app';
  const siteUrl = `${canonicalOrigin}${buildPath('/', lang)}`;
  const homeSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'Bharat QuizVerse',
        url: `${canonicalOrigin}/`,
        logo: `${canonicalOrigin}/favicon.svg`,
      },
      {
        '@type': 'WebSite',
        name: t(UI_COPY.brandName, lang),
        inLanguage: lang,
        description: seoDesc,
        url: siteUrl,
      },
      {
        '@type': 'WebApplication',
        name: t(UI_COPY.brandName, lang),
        url: siteUrl,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'All',
        inLanguage: lang,
        description: seoDesc,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
      },
      {
        '@type': 'ItemList',
        name: t(UI_COPY.home.interactiveTitle, lang),
        itemListElement: QUIZ_MODES.map((mode, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: t(mode.title, lang),
          url: `${canonicalOrigin}${buildPath(`/quiz/${mode.id}`, lang)}`,
        })),
      },
    ],
  };

  const streakUnit =
    streakInfo.activeStreak === 1
      ? t(UI_COPY.progress.oneDayUnit, lang)
      : t(UI_COPY.progress.dayUnit, lang);

  return (
    <>
      <SeoHead
        title={seoTitle}
        description={seoDesc}
        lang={lang}
        pathname={currentPath}
        keywords={
          lang === 'hi'
            ? 'भारत क्विज़, सामान्य ज्ञान हिंदी, भारतीय राज्य और राजधानियां, प्रसिद्ध स्मारक, भारतीय व्यंजन क्विज़, दैनिक क्विज़, भारत क्विज़वर्स'
            : 'India quiz, India GK quiz, guess the Indian state, Indian monuments quiz, Indian food quiz, Indian culture quiz, daily India challenge, Bharat QuizVerse'
        }
        schema={homeSchema}
      />

      {/* Vibrant Festive Hero Section with Rangoli Motif & 3D Heritage Showcase */}
      <section className="border-b-2 border-amber-300/80 bg-gradient-to-br from-[#FFEDD5] via-[#FCE7F3]/70 to-[#E0F2FE]/80 bg-festive-rangoli overflow-x-clip">
        <div className="mx-auto grid max-w-6xl items-stretch gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:py-14">
          <MotionReveal direction="left" className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-bold tracking-wide text-[#BE185D]">
              ✨ {t(UI_COPY.hero.kicker, lang)}
            </p>
            <h1
              className="mt-3 text-3xl font-bold tracking-tight text-[#0F2347] sm:text-5xl sm:leading-[1.12]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(UI_COPY.hero.title, lang)}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-700">
              {t(UI_COPY.hero.subtitle, lang)}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={buildPath('/quiz/daily', lang)}
                onClick={(e) => handleNav(e, buildPath('/quiz/daily', lang))}
                className="btn-3d-saffron inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2347]"
              >
                <span>{t(UI_COPY.hero.primaryCta, lang)}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={buildPath('/knowledge', lang)}
                onClick={(e) => handleNav(e, buildPath('/knowledge', lang))}
                className="btn-3d-teal inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white"
              >
                <span>{t(UI_COPY.hero.secondaryCta, lang)}</span>
              </a>
              <a
                href={buildPath('/culture-study', lang)}
                onClick={(e) => handleNav(e, buildPath('/culture-study', lang))}
                className="btn-3d-magenta inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-white"
              >
                <span>{t(UI_COPY.hero.cultureCta, lang)}</span>
              </a>
            </div>
          </MotionReveal>

          <MotionReveal direction="right" delay={0.08} className="lg:col-span-6">
            <Suspense fallback={<Heritage3DFallback lang={lang} />}>
              <LazyHeritage3DShowcase lang={lang} />
            </Suspense>
          </MotionReveal>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Daily Quiz Spotlight with Vibrant Gradient & Streak Tracking */}
        <MotionReveal>
          <section aria-labelledby="daily-quiz-heading" className="mt-10">
            <div className="card-3d-elevated card-shine-effect flex flex-col justify-between gap-6 rounded-2xl border border-fuchsia-300/60 bg-gradient-to-r from-[#1E1B4B] via-[#7E22CE] via-[#BE185D] to-[#EA580C] p-6 text-white sm:flex-row sm:items-center sm:p-8">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-300">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(UI_COPY.home.dailyKicker, lang)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{dateKey}</span>
                  {streakInfo.activeStreak > 0 ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-amber-200 tabular-nums">
                        <Flame className="h-3.5 w-3.5 animate-flame-pulse" aria-hidden="true" />
                        <span>
                          {t(UI_COPY.progress.currentStreak, lang)}: {streakInfo.activeStreak}{' '}
                          {streakUnit}
                        </span>
                      </span>
                    </>
                  ) : null}
                  {dailyScore ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-300 tabular-nums">
                        {t(UI_COPY.home.completedToday, lang)} ({dailyScore})
                      </span>
                    </>
                  ) : null}
                </div>
                <h2
                  id="daily-quiz-heading"
                  className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {t(UI_COPY.home.dailyTitle, lang)}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-100">
                  {t(UI_COPY.home.dailyDesc, lang)}
                </p>
                {userProgress.totalQuizzesCompleted > 0 ? (
                  <div className="mt-3">
                    <a
                      href={buildPath('/profile', lang)}
                      onClick={(e) => handleNav(e, buildPath('/profile', lang))}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-amber-200 hover:underline"
                    >
                      <span>{t(UI_COPY.progress.viewProfile, lang)}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                ) : null}
              </div>
              <div className="shrink-0">
                <a
                  href={buildPath('/quiz/daily', lang)}
                  onClick={(e) => handleNav(e, buildPath('/quiz/daily', lang))}
                  className="btn-3d-saffron inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white whitespace-nowrap"
                >
                  <span>{t(UI_COPY.home.startDaily, lang)}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        </MotionReveal>

        {/* Personal High Scores, Daily Streak & Achievement Badges Strip */}
        <MotionReveal delay={0.05}>
          <section
            aria-labelledby="home-progress-heading"
            className="mt-6 rounded-2xl border border-pink-200/80 bg-gradient-to-r from-[#FFF7ED] via-[#FDF2F8]/80 to-[#ECFDF5]/85 p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2
                  id="home-progress-heading"
                  className="text-base font-bold text-[#0F2347] sm:text-lg"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {lang === 'hi'
                    ? 'आपका स्कोर, दैनिक स्ट्रीक और उपलब्धि पदक'
                    : 'Your High Scores, Daily Streak & Badges'}
                </h2>
                <p className="text-xs text-slate-600">
                  {userProgress.totalQuizzesCompleted > 0
                    ? lang === 'hi'
                      ? 'आपके ब्राउज़र में सुरक्षित व्यक्तिगत प्रगति, इतिहास और अनलॉक किए गए सम्मान।'
                      : 'Personal records, historical quiz stats, and unlocked badges saved locally in your browser.'
                    : lang === 'hi'
                      ? 'कोई भी क्विज़ पूरा करें—उच्च स्कोर, दैनिक स्ट्रीक और "इतिहास मर्मज्ञ" व "व्यंजन अन्वेषक" जैसे पदक अनलॉक करें।'
                      : 'Complete quizzes to unlock badges like History Buff and Foodie Explorer and track your historical stats.'}
                </p>
              </div>
              <a
                href={buildPath('/profile', lang)}
                onClick={(e) => handleNav(e, buildPath('/profile', lang))}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#BE185D] hover:underline"
              >
                <span>{t(UI_COPY.progress.viewProfile, lang)}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-sky-200 bg-gradient-to-br from-[#EFF6FF] to-[#E0F2FE]/80 px-4 py-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-800">
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                  <span>{t(UI_COPY.progress.completedQuizzes, lang)}</span>
                </div>
                <div className="mt-1 text-xl font-bold text-[#0F2347] tabular-nums">
                  <AnimatedNumber value={userProgress.totalQuizzesCompleted} />
                </div>
              </div>

              <div className="rounded-xl border border-amber-200 bg-gradient-to-br from-[#FFFBEB] to-[#FFEDD5]/85 px-4 py-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-800">
                  <Award className="h-3.5 w-3.5 text-[#D96B12]" aria-hidden="true" />
                  <span>{t(UI_COPY.progress.averageScoreLabel, lang)}</span>
                </div>
                <div className="mt-1 text-xl font-bold text-[#0F2347] tabular-nums">
                  <AnimatedNumber value={profileStats.averageAccuracy} suffix="%" />
                </div>
              </div>

              <div className="rounded-xl border border-pink-200 bg-gradient-to-br from-[#FDF2F8] to-[#FFE4E6]/75 px-4 py-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-800">
                  <Flame className="h-3.5 w-3.5 text-rose-600 animate-flame-pulse" aria-hidden="true" />
                  <span>{t(UI_COPY.progress.currentStreak, lang)}</span>
                </div>
                <div className="mt-1 text-xl font-bold text-[#0F2347] tabular-nums">
                  <AnimatedNumber value={streakInfo.activeStreak} /> {streakUnit}
                  <span className="ml-1.5 text-[11px] font-medium text-slate-600">
                    ({t(UI_COPY.progress.longestStreak, lang)}: {streakInfo.longestStreak})
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-gradient-to-br from-[#ECFDF5] to-[#CCFBF1]/80 px-4 py-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                  <Trophy className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  <span>{t(UI_COPY.progress.badgesUnlockedCount, lang)}</span>
                </div>
                <div className="mt-1 text-xl font-bold text-[#0F2347] tabular-nums">
                  <AnimatedNumber value={badgeResults.unlockedCount} /> / {badgeResults.totalCount}
                </div>
              </div>
            </div>

            {/* Achievement Badges Spotlight Row */}
            <div className="mt-4 border-t border-pink-200/70 pt-4">
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#0F2347]">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#D96B12]" aria-hidden="true" />
                  <span>
                    {lang === 'hi' ? 'प्रमुख उपलब्धि पदक संग्रह' : 'Featured Achievement Badges'}
                  </span>
                </span>
                <a
                  href={buildPath('/profile', lang)}
                  onClick={(e) => handleNav(e, buildPath('/profile', lang))}
                  className="text-[11px] font-semibold text-[#D96B12] hover:underline"
                >
                  {lang === 'hi'
                    ? `सभी ${badgeResults.totalCount} पदक देखें →`
                    : `See all ${badgeResults.totalCount} badges →`}
                </a>
              </div>
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {['first-step', 'history-buff', 'foodie-expert', 'monument-explorer']
                  .map((id) => badgeResults.badges.find((b) => b.id === id))
                  .filter((b): b is NonNullable<typeof b> => Boolean(b))
                  .map((badge) => {
                    const tierStyle = BADGE_TIER_COLORS[badge.tier];
                    return (
                      <a
                        key={badge.id}
                        href={buildPath('/profile', lang)}
                        onClick={(e) => handleNav(e, buildPath('/profile', lang))}
                        className={`group rounded-xl border p-3 transition-all hover:-translate-y-0.5 ${
                          badge.isUnlocked
                            ? `card-shine-effect ${tierStyle.border} bg-gradient-to-br ${tierStyle.bg} shadow-xs`
                            : 'border-slate-200/80 bg-white/80 hover:border-amber-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#0F2347] group-hover:text-[#D96B12]">
                            {t(badge.title, lang)}
                          </span>
                          <span
                            className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                              badge.isUnlocked
                                ? tierStyle.badgeBg
                                : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            {badge.isUnlocked
                              ? lang === 'hi'
                                ? 'अनलॉक'
                                : 'Unlocked'
                              : `${badge.progress}%`}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-slate-600 line-clamp-1">
                          {t(badge.requirementText, lang)}
                        </p>
                        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-200/80">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${badge.progress}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                            className={`h-full rounded-full ${
                              badge.isUnlocked
                                ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                                : 'bg-gradient-to-r from-[#D96B12] to-[#EC4899]'
                            }`}
                          />
                        </div>
                      </a>
                    );
                  })}
              </div>
            </div>
          </section>
        </MotionReveal>

        {/* Local Storage Top-10 Leaderboard Preview */}
        <MotionReveal delay={0.07} className="mt-6">
          <LocalLeaderboardSection
            id="home-local-leaderboard"
            lang={lang}
            onNavigate={onNavigate}
            compact
          />
        </MotionReveal>

        <MotionReveal className="mt-10">
          <DailyCheckInWidget lang={lang} />
        </MotionReveal>

        {/* Interactive Quiz Arenas with 3D Tilt Cards & Colorful Heritage Palettes */}
        <section aria-labelledby="quiz-arenas-heading" className="mt-14">
          <MotionReveal className="max-w-2xl">
            <h2
              id="quiz-arenas-heading"
              className="text-2xl font-bold tracking-tight text-[#0F2347] sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(UI_COPY.home.interactiveTitle, lang)}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {t(UI_COPY.home.interactiveSubtitle, lang)}
            </p>
          </MotionReveal>

          <MotionStaggerGrid className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredModes.map((mode) => {
              const path = buildPath(`/quiz/${mode.id}`, lang);
              const palette = MODE_PALETTES[mode.id];
              const modeStat = userProgress.modeStats[mode.id];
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
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg shadow-xs ${palette.iconBg}`}
                          >
                            <QuizModeIcon mode={mode.id} />
                          </span>
                          <h3 className="text-base font-bold text-[#0F2347]">
                            {t(mode.title, lang)}
                          </h3>
                        </div>
                        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                          {t(mode.description, lang)}
                        </p>
                        {modeStat ? (
                          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-2.5 text-xs text-slate-600 tabular-nums">
                            <span className="font-semibold text-[#0F2347]">
                              {t(UI_COPY.progress.bestScoreLabel, lang)}: {modeStat.bestScore}/
                              {modeStat.bestTotal} ({modeStat.bestPercentage}%)
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {modeStat.attempts} {t(UI_COPY.progress.attemptsLabel, lang)}
                            </span>
                          </div>
                        ) : null}
                        <div className="mt-4 pt-1">
                          <a
                            href={path}
                            onClick={(e) => handleNav(e, path)}
                            className={`inline-flex items-center gap-1.5 text-sm font-bold ${palette.accentText} group-hover:underline`}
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

            {/* 6th Card: Dedicated Indian Culture Study Studio */}
            <MotionStaggerItem className="h-full">
              <Tilt3DCard className="h-full rounded-2xl">
                <article className="card-3d-elevated group flex h-full flex-col overflow-hidden rounded-2xl border border-violet-200 bg-gradient-to-br from-[#F5F3FF] via-white to-[#FFF7ED] transition-colors hover:border-[#7C3AED]">
                  <div className="h-1.5 w-full bg-gradient-to-r from-[#7C3AED] via-[#EC4899] to-[#F97316]" />
                  <HeritageVisual
                    image="/src/assets/images/indian_festivals_diwali_1797079774338.jpg"
                    alt={t(UI_COPY.cultureStudy.title, lang)}
                    motif="gk-heritage"
                    caption={t(UI_COPY.nav.knowledge, lang)}
                    aspectClass="aspect-[4/3]"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#D96B12] text-white shadow-xs">
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-bold text-[#0F2347]">
                        {t(UI_COPY.cultureStudy.title, lang)}
                      </h3>
                    </div>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                      {t(UI_COPY.knowledge.cultureStudioDesc, lang)}
                    </p>
                    <div className="mt-4 pt-2">
                      <a
                        href={buildPath('/culture-study', lang)}
                        onClick={(e) => handleNav(e, buildPath('/culture-study', lang))}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6D28D9] group-hover:underline"
                      >
                        <span>{t(UI_COPY.knowledge.cultureStudioBtn, lang)}</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </Tilt3DCard>
            </MotionStaggerItem>
          </MotionStaggerGrid>
        </section>

        {/* Indian Events & Festivals Calendar Showcase */}
        <section
          aria-labelledby="events-calendar-heading"
          className="mt-12 overflow-hidden rounded-3xl border border-amber-300/70 bg-gradient-to-br from-[#0F2347] via-[#4C1D95] via-[#9D174D] to-[#D97706] p-6 text-white sm:p-10"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-300 uppercase">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>{t(UI_COPY.events.kicker, lang)}</span>
              </div>
              <h2
                id="events-calendar-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {lang === 'hi'
                  ? 'नववर्ष, राष्ट्रीय पर्व और भारत के 30 प्रमुख त्योहार'
                  : 'New Year Events, National Days & 30 Indian Festivals'}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-amber-100/90 sm:text-base">
                {lang === 'hi'
                  ? 'प्रत्येक पर्व व उत्सव मुख्य तिथि से 5 दिन पहले सक्रिय होता है। 1 जनवरी नववर्ष, गणतंत्र दिवस, स्वतंत्रता दिवस और गांधी जयंती से लेकर दिवाली, होली, नवरात्रि, छठ पूजा, गणगौर, गुड़ी पड़वा, उगादि, विशु और बैसाखी तक पूरा कैलेंडर देखें।'
                  : 'Every event opens 5 days before the main festival date. Explore New Year events, Republic Day, Independence Day, and Gandhi Jayanti alongside Diwali, Holi, Navratri, Durga Puja, Chhath Puja, Gangaur, Gudi Padwa, Ugadi, Vishu, Baisakhi, and more.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={buildPath('/events', lang)}
                onClick={(e) => handleNav(e, buildPath('/events', lang))}
                className="btn-3d-saffron inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white"
              >
                <span>
                  {lang === 'hi' ? 'सभी 31 पर्व व उत्सव देखें' : 'Explore All 31 Events & Festivals'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={buildPath('/knowledge/major-indian-festivals', lang)}
                onClick={(e) => handleNav(e, buildPath('/knowledge/major-indian-festivals', lang))}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-300/50 bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                <span>{lang === 'hi' ? 'त्योहार गाइड पढ़ें' : 'Read Festivals Guide'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {liveEvents.length > 0 && (
            <div className="mt-6 rounded-2xl border border-amber-300/45 bg-white/10 p-4 backdrop-blur-xs sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-300 uppercase">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>{t(UI_COPY.events.liveEarlyHeading, lang)}</span>
                </div>
                <span className="text-xs font-medium text-amber-100 tabular-nums">
                  {formatShortEventDate(dateKey, lang)}
                </span>
              </div>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {liveEvents.slice(0, 2).map((sched) => {
                  const visual = sched.event.visual;
                  const countdown =
                    sched.daysUntilEvent === 0
                      ? t(UI_COPY.events.happeningToday, lang)
                      : sched.daysUntilEvent === 1
                        ? t(UI_COPY.events.oneDayLeftUnit, lang)
                        : `${sched.daysUntilEvent} ${t(UI_COPY.events.daysLeftUnit, lang)}`;
                  return (
                    <div
                      key={sched.event.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#0F2347]/55 px-4 py-3"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="w-16 shrink-0 overflow-hidden rounded-lg border border-white/20">
                          <HeritageVisual
                            image={visual.image}
                            alt={t(visual.alt, lang)}
                            motif={visual.motif}
                            aspectClass="aspect-[4/3]"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-emerald-300 tabular-nums">
                            {formatShortEventDate(sched.earlyStartDateKey, lang)} –{' '}
                            {formatShortEventDate(sched.eventDateKey, lang)} · {countdown}
                          </div>
                          <h3 className="mt-0.5 text-base font-bold text-white">
                            {sched.event.name[lang]}
                          </h3>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <a
                          href={buildPath(`/quiz/${sched.event.quizMode}`, lang)}
                          onClick={(e) =>
                            handleNav(e, buildPath(`/quiz/${sched.event.quizMode}`, lang))
                          }
                          className="inline-flex items-center gap-1 rounded-lg bg-amber-400 px-3 py-2 text-xs font-bold text-[#0F2347] transition-colors hover:bg-amber-300"
                        >
                          <span>{t(UI_COPY.events.playRelatedQuiz, lang)}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                category: lang === 'hi' ? 'नववर्ष उत्सव' : 'New Year Events',
                title: lang === 'hi' ? 'नववर्ष, गुड़ी पड़वा, उगादि व विशु' : 'New Year, Gudi Padwa, Ugadi & Vishu',
                timing: lang === 'hi' ? 'जनवरी · मार्च–अप्रैल' : 'Jan · Mar–Apr',
                image: '/src/assets/images/indian_new_year_utsav_1798475791469.jpg',
                alt:
                  lang === 'hi'
                    ? 'गेंदे के फूलों और आम के पत्तों से सजा भारतीय नववर्ष कलश'
                    : 'Traditional Indian New Year brass kalash, mango leaves, and marigold blooms',
                motif: 'gk-heritage' as VisualMotif,
                desc:
                  lang === 'hi'
                    ? '1 जनवरी के नववर्ष उत्सव, महाराष्ट्र की गुड़ी, दक्कन की उगादि पचड़ी, केरल का विशुकनि और पंजाब की बैसाखी।'
                    : 'January 1st New Year events alongside Maharashtra’s Gudi, Deccan Ugadi Pachadi, Kerala’s Vishukkani, and Baisakhi.',
              },
              {
                category: lang === 'hi' ? 'राष्ट्रीय पर्व' : 'National Days',
                title: lang === 'hi' ? 'गणतंत्र, स्वतंत्रता एवं गांधी जयंती' : 'Republic, Independence & Gandhi Jayanti',
                timing: lang === 'hi' ? '26 जन · 15 अग · 2 अक्टू' : '26 Jan · 15 Aug · 2 Oct',
                image: '/src/assets/images/republic_day_parade_1798475790340.jpg',
                alt:
                  lang === 'hi'
                    ? 'नई दिल्ली में राष्ट्रीय समारोहों के लिए सजा कर्तव्य पथ'
                    : 'Kartavya Path ceremonial avenue in New Delhi adorned for national celebrations',
                motif: 'gk-constitution' as VisualMotif,
                desc:
                  lang === 'hi'
                    ? 'कर्तव्य पथ पर गणतंत्र दिवस परेड, लाल किले से 15 अगस्त ध्वजारोहण और 2 अक्टूबर को अहिंसा दिवस।'
                    : 'Kartavya Path Republic Day parade, Red Fort Independence Day address, and 2 October tributes on Gandhi Jayanti.',
              },
              {
                category: lang === 'hi' ? 'प्रमुख एवं शरद उत्सव' : 'Major & Autumn Festivals',
                title: lang === 'hi' ? 'नवरात्रि, दुर्गा पूजा, दशहरा व दिवाली' : 'Navratri, Durga Puja, Dussehra & Diwali',
                timing: lang === 'hi' ? 'सितंबर – नवंबर' : 'Sep – Nov',
                image: '/src/assets/images/durga_puja_navratri_1798475790273.jpg',
                alt:
                  lang === 'hi'
                    ? 'नवरात्रि और दुर्गा पूजा के प्रकाशित दीप, डांडिया और गेंदे की सज्जा'
                    : 'Illuminated earthen lamps, dandiya sticks, and marigold petals for Navratri and Durga Puja',
                motif: 'gk-heritage' as VisualMotif,
                desc:
                  lang === 'hi'
                    ? 'धनतेरस, नरक चतुर्दशी, दीपावली, गोवर्धन पूजा, भाई दूज तथा गणेश चतुर्थी और जन्माष्टमी की झांकियां।'
                    : 'Dhanteras, Naraka Chaturdashi, Diwali, Govardhan Puja, Bhai Dooj, plus Ganesh Chaturthi and Janmashtami.',
              },
              {
                category: lang === 'hi' ? 'व्रत व सूर्य-फसल पर्व' : 'Solar, Harvest & Devotional',
                title: lang === 'hi' ? 'छठ पूजा, संक्रांति, तीज व गणगौर' : 'Chhath Puja, Sankranti, Teej & Gangaur',
                timing: lang === 'hi' ? 'वर्ष भर पंचांग अनुसार' : 'Year-Round Calendar',
                image: '/src/assets/images/chhath_puja_sunrise_1798475792092.jpg',
                alt:
                  lang === 'hi'
                    ? 'सूर्योदय के समय नदी घाट पर बांस के सूप और दीपों के साथ छठ पूजा'
                    : 'Golden sunrise over riverbank with traditional bamboo baskets and oil lamps for Chhath Puja',
                motif: 'gk-rivers' as VisualMotif,
                desc:
                  lang === 'hi'
                    ? 'मकर संक्रांति, वसंत पंचमी, महाशिवरात्रि, रामनवमी, हनुमान जयंती, अक्षय तृतीया, रक्षा बंधन, करवा चौथ व हरतालिका तीज।'
                    : 'Makar Sankranti, Vasant Panchami, Maha Shivratri, Ram Navami, Hanuman Jayanti, Akshaya Tritiya, Raksha Bandhan, Karwa Chauth & Hartalika Teej.',
              },
            ].map((group) => (
              <div
                key={group.title}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xs transition-colors hover:bg-white/15"
              >
                <div>
                  <HeritageVisual
                    image={group.image}
                    alt={group.alt}
                    motif={group.motif}
                    caption={group.category}
                    aspectClass="aspect-[4/3]"
                  />
                  <div className="p-4 pb-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-amber-200">
                      <span>{group.category}</span>
                      <span className="tabular-nums">{group.timing}</span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-bold text-white">{group.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-amber-50/85">{group.desc}</p>
                  </div>
                </div>
                <div className="mx-4 mt-2 border-t border-white/10 py-3">
                  <a
                    href={buildPath('/events', lang)}
                    onClick={(e) => handleNav(e, buildPath('/events', lang))}
                    className="inline-flex items-center gap-1 text-xs font-bold text-amber-300 hover:underline"
                  >
                    <span>{lang === 'hi' ? 'कैलेंडर में देखें' : 'View in Calendar'}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Latest Knowledge Articles with 3D Tilt & Category Accent Strips */}
        <section aria-labelledby="latest-articles-heading" className="mt-12">
          <MotionReveal className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2
                id="latest-articles-heading"
                className="text-2xl font-bold tracking-tight text-[#0F2347] sm:text-3xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {t(UI_COPY.home.latestArticlesTitle, lang)}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {t(UI_COPY.home.latestArticlesSubtitle, lang)}
              </p>
            </div>
            <a
              href={buildPath('/knowledge', lang)}
              onClick={(e) => handleNav(e, buildPath('/knowledge', lang))}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2347] hover:text-[#D96B12] hover:underline"
            >
              <span>{t(UI_COPY.home.viewAllArticles, lang)}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </MotionReveal>

          <MotionStaggerGrid className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestArticles.map((article) => {
              const path = buildPath(`/knowledge/${article.slug}`, lang);
              const accent = CATEGORY_ACCENTS[article.category];
              return (
                <MotionStaggerItem key={article.slug} className="h-full">
                  <Tilt3DCard className="h-full rounded-2xl">
                  <article
                    className={`card-3d-elevated group flex h-full flex-col overflow-hidden rounded-2xl border transition-colors ${accent.surface}`}
                  >
                    <div className={`h-2 w-full bg-gradient-to-r ${accent.bar}`} />
                    <a
                      href={path}
                      onClick={(e) => handleNav(e, path)}
                      className="block"
                    >
                      <HeritageVisual
                        image={article.image}
                        alt={t(article.imageAlt, lang)}
                        motif={article.motif}
                        caption={t(article.categoryLabel, lang)}
                        aspectClass="aspect-[4/3]"
                      />
                    </a>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className={`font-semibold ${LEVEL_ACCENTS[article.level].text}`}>
                          {t(UI_COPY.levels.short[article.level], lang)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className={`font-semibold ${accent.text}`}>
                          {t(article.categoryLabel, lang)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {article.readMinutes} {t(UI_COPY.knowledge.minRead, lang)}
                        </span>
                      </div>
                      <h3 className="mt-2 text-base font-bold leading-snug text-[#0F2347] group-hover:text-[#D96B12]">
                        <a href={path} onClick={(e) => handleNav(e, path)}>
                          {t(article.title, lang)}
                        </a>
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3">
                        {t(article.subtitle, lang)}
                      </p>
                      <div className="mt-4">
                        <a
                          href={path}
                          onClick={(e) => handleNav(e, path)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2347] hover:text-[#D96B12]"
                        >
                          <span>{t(UI_COPY.home.readArticle, lang)}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                </Tilt3DCard>
              </MotionStaggerItem>
              );
            })}
          </MotionStaggerGrid>
        </section>

        {/* Incredible India · Visual Gallery Strip showcasing Monuments, Festivals & Culinary Heritage */}
        <section
          aria-labelledby="visual-gallery-heading"
          className="mt-14 rounded-3xl border border-amber-200/80 bg-gradient-to-br from-[#FFF7ED] via-[#FDF2F8]/60 to-[#F0FDFA]/70 p-6 sm:p-8"
        >
          <MotionReveal className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#BE185D] uppercase">
                <Camera className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === 'hi' ? 'अतुल्य भारत · चित्र दीर्घा' : 'Incredible India · Visual Gallery'}
                </span>
              </div>
              <h2
                id="visual-gallery-heading"
                className="mt-1.5 text-2xl font-bold tracking-tight text-[#0F2347] sm:text-3xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {lang === 'hi'
                  ? 'रंग, विरासत और स्वादों की झलकियां'
                  : 'Glimpses of India’s Monuments, Festivals & Flavors'}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {lang === 'hi'
                  ? 'हर तस्वीर से जुड़े भारतीय स्मारक, त्योहार, क्षेत्रीय व्यंजन या राज्य क्विज़ में सीधे प्रवेश करें।'
                  : 'Explore visual highlights across India’s architectural wonders, festive traditions, and culinary classics—click any scene to open its quiz or guide.'}
              </p>
            </div>
            <a
              href={buildPath('/events', lang)}
              onClick={(e) => handleNav(e, buildPath('/events', lang))}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2347] hover:text-[#D96B12] hover:underline"
            >
              <span>{lang === 'hi' ? 'पर्व कैलेंडर देखें' : 'Explore Events Calendar'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </MotionReveal>

          <MotionStaggerGrid className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              {
                image: '/src/assets/images/monument_hawa_mahal_1795925510269.jpg',
                motif: 'hawa-mahal' as VisualMotif,
                tag: { en: 'Jaipur, Rajasthan', hi: 'जयपुर, राजस्थान' },
                title: { en: 'Hawa Mahal · 953 Jharokhas', hi: 'हवा महल · 953 झरोखे' },
                href: buildPath('/quiz/guess-monument', lang),
              },
              {
                image: '/src/assets/images/monument_konark_wheel_1795925511377.jpg',
                motif: 'konark' as VisualMotif,
                tag: { en: 'Konark, Odisha', hi: 'कोणार्क, ओडिशा' },
                title: { en: 'Konark Sun Temple Sundial', hi: 'कोणार्क सूर्य मंदिर चक्र' },
                href: buildPath('/knowledge/famous-monuments-of-india', lang),
              },
              {
                image: '/src/assets/images/indian_monument_qutub_1797079777146.jpg',
                motif: 'monument-qutub' as VisualMotif,
                tag: { en: 'New Delhi', hi: 'नई दिल्ली' },
                title: { en: 'Qutub Minar Sandstone Complex', hi: 'कुतुब मीनार परिसर' },
                href: buildPath('/quiz/guess-monument', lang),
              },
              {
                image: '/src/assets/images/food_hyderabadi_biryani_1795925512561.jpg',
                motif: 'biryani' as VisualMotif,
                tag: { en: 'Telangana Cuisine', hi: 'तेलंगाना व्यंजन' },
                title: { en: 'Hyderabadi Saffron Dum Biryani', hi: 'हैदराबादी दम बिरयानी' },
                href: buildPath('/quiz/indian-food', lang),
              },
              {
                image: '/src/assets/images/holi_festival_colors_1798475789468.jpg',
                motif: 'gk-heritage' as VisualMotif,
                tag: { en: 'Spring Festival', hi: 'वसंत उत्सव' },
                title: { en: 'Holi · Festival of Colors', hi: 'होली · रंगों का पर्व' },
                href: buildPath('/events', lang),
              },
              {
                image: '/src/assets/images/durga_puja_navratri_1798475790273.jpg',
                motif: 'gk-heritage' as VisualMotif,
                tag: { en: 'UNESCO Heritage', hi: 'यूनेस्को विरासत' },
                title: { en: 'Durga Puja & Navratri Garba', hi: 'दुर्गा पूजा एवं नवरात्रि गरबा' },
                href: buildPath('/culture-study', lang),
              },
              {
                image: '/src/assets/images/indian_spices_thali_1798475791563.jpg',
                motif: 'masala-dosa' as VisualMotif,
                tag: { en: 'Culinary Tradition', hi: 'पाक परंपरा' },
                title: { en: 'Shadrasa Festive Brass Thali', hi: 'षड्रस भारतीय उत्सव थाली' },
                href: buildPath('/knowledge/regional-cuisines-of-india', lang),
              },
              {
                image: '/src/assets/images/chhath_puja_sunrise_1798475792092.jpg',
                motif: 'gk-rivers' as VisualMotif,
                tag: { en: 'Bihar & UP', hi: 'बिहार एवं उत्तर प्रदेश' },
                title: { en: 'Chhath Puja Riverbank Arghya', hi: 'छठ पूजा सूर्योदय अर्घ्य' },
                href: buildPath('/events', lang),
              },
            ].map((item) => (
              <MotionStaggerItem key={item.image} className="h-full">
                <Tilt3DCard className="h-full rounded-2xl">
                  <a
                    href={item.href}
                    onClick={(e) => handleNav(e, item.href)}
                    className="card-3d-elevated group flex h-full flex-col overflow-hidden rounded-2xl border border-amber-200/80 bg-white transition-colors hover:border-[#D96B12]"
                  >
                    <HeritageVisual
                      image={item.image}
                      alt={t(item.title, lang)}
                      motif={item.motif}
                      caption={t(item.tag, lang)}
                      aspectClass="aspect-[4/3]"
                    />
                    <div className="p-3.5">
                      <div className="text-[11px] font-semibold text-[#D96B12]">
                        {t(item.tag, lang)}
                      </div>
                      <h3 className="mt-0.5 text-sm font-bold leading-snug text-[#0F2347] group-hover:text-[#BE185D]">
                        {t(item.title, lang)}
                      </h3>
                    </div>
                  </a>
                </Tilt3DCard>
              </MotionStaggerItem>
            ))}
          </MotionStaggerGrid>
        </section>

        {/* Three-Level Guided Mastery Path */}
        <section aria-labelledby="learning-path-heading" className="mt-14">
          <div className="max-w-2xl">
            <h2
              id="learning-path-heading"
              className="text-2xl font-bold tracking-tight text-[#0F2347] sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(UI_COPY.home.learningPathTitle, lang)}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {t(UI_COPY.home.learningPathSubtitle, lang)}
            </p>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {(['beginner', 'intermediate', 'advanced'] as const).map((lvl) => {
              const lvlAccent = LEVEL_ACCENTS[lvl];
              const guideCount = KNOWLEDGE_ARTICLE_SUMMARIES.filter((a) => a.level === lvl).length;
              return (
                <div
                  key={lvl}
                  className={`flex flex-col justify-between rounded-2xl border p-5 ${lvlAccent.surface}`}
                >
                  <div>
                    <div className={`h-1.5 w-12 rounded-full bg-gradient-to-r ${lvlAccent.bar}`} />
                    <div className="mt-3 flex items-center justify-between gap-2 text-xs">
                      <span className={`font-bold ${lvlAccent.text}`}>
                        {t(UI_COPY.levels[lvl], lang)}
                      </span>
                      <span className="text-slate-500 tabular-nums">
                        {guideCount} {lang === 'hi' ? 'लेख' : 'guides'}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {t(UI_COPY.levels.descriptions[lvl], lang)}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-slate-200/70 pt-3 text-xs font-bold">
                    <a
                      href={buildPath('/knowledge', lang)}
                      onClick={(e) => handleNav(e, buildPath('/knowledge', lang))}
                      className="text-[#0F2347] hover:text-[#D96B12]"
                    >
                      {t(UI_COPY.nav.knowledge, lang)}
                    </a>
                    <a
                      href={buildPath('/culture-study', lang)}
                      onClick={(e) => handleNav(e, buildPath('/culture-study', lang))}
                      className={`${lvlAccent.text} hover:underline`}
                    >
                      {t(UI_COPY.nav.cultureStudy, lang)}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Popular Quiz Categories with Vibrant Color Surfaces & 3D Tilt */}
        <section aria-labelledby="popular-categories-heading" className="mt-14">
          <MotionReveal className="max-w-2xl">
            <h2
              id="popular-categories-heading"
              className="text-2xl font-bold tracking-tight text-[#0F2347] sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(UI_COPY.home.popularCategoriesTitle, lang)}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {t(UI_COPY.home.popularCategoriesSubtitle, lang)}
            </p>
          </MotionReveal>

          <MotionStaggerGrid className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ARTICLE_CATEGORIES.map((cat) => {
              const matchingArticle = KNOWLEDGE_ARTICLE_SUMMARIES.find((a) => a.category === cat.id);
              const targetPath = matchingArticle
                ? buildPath(`/knowledge/${matchingArticle.slug}`, lang)
                : buildPath('/categories', lang);
              const accent = CATEGORY_ACCENTS[cat.id];

              return (
                <MotionStaggerItem key={cat.id} className="h-full">
                  <Tilt3DCard className="h-full rounded-2xl">
                    <a
                      href={targetPath}
                      onClick={(e) => handleNav(e, targetPath)}
                      className={`card-3d-elevated group flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-5 transition-colors ${accent.surface}`}
                    >
                      <div>
                        <div className={`mb-3 h-1 w-10 rounded-full bg-gradient-to-r ${accent.bar}`} />
                        <h3 className="text-base font-bold text-[#0F2347] group-hover:text-[#D96B12]">
                          {t(cat.label, lang)}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                          {t(cat.description, lang)}
                        </p>
                      </div>
                      <span
                        className={`mt-4 inline-flex items-center gap-1 text-xs font-bold ${accent.text} group-hover:underline`}
                      >
                        <span>{t(UI_COPY.home.exploreCategory, lang)}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </a>
                  </Tilt3DCard>
                </MotionStaggerItem>
              );
            })}
          </MotionStaggerGrid>
        </section>
      </div>
    </>
  );
}
