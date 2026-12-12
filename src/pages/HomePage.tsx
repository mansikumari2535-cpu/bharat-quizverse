import { useMemo } from 'react';
import {
  ArrowRight,
  Calendar,
  Compass,
  Flame,
  Landmark,
  MapPin,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import { Heritage3DShowcase } from '../components/Heritage3DShowcase';
import { HeritageVisual } from '../components/HeritageVisual';
import { SeoHead } from '../components/SeoHead';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { ARTICLE_CATEGORIES, KNOWLEDGE_ARTICLES } from '../data/articles';
import { QUIZ_MODES } from '../data/quizzes';
import { UI_COPY, t } from '../data/translations';
import type { Lang, QuizMode } from '../types/bharat';
import { getLocalDateKey } from '../utils/quizEngine';
import { buildPath } from '../utils/routing';
import { CATEGORY_ACCENTS, LEVEL_ACCENTS, MODE_PALETTES } from '../utils/themeColors';
import { getDisplayStreak, loadUserProgress } from '../utils/userProgress';

interface HomePageProps {
  lang: Lang;
  currentPath: string;
  onNavigate: (path: string) => void;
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
  const userProgress = useMemo(() => loadUserProgress(), []);
  const streakInfo = useMemo(
    () => getDisplayStreak(userProgress, dateKey),
    [userProgress, dateKey],
  );
  const dailyScore = streakInfo.todayAttempt
    ? `${streakInfo.todayAttempt.correctCount}/${streakInfo.todayAttempt.totalQuestions}`
    : null;

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const featuredModes = QUIZ_MODES.filter((m) => m.id !== 'daily');
  const latestArticles = KNOWLEDGE_ARTICLES.slice(0, 6);

  const seoTitle =
    lang === 'hi'
      ? 'भारत क्विज़वर्स – भारत को जानें। अपना ज्ञान परखें।'
      : 'Bharat QuizVerse – Explore India. Test Your Knowledge.';
  const seoDesc =
    lang === 'hi'
      ? 'भारतीय राज्यों, ऐतिहासिक स्मारकों, क्षेत्रीय व्यंजनों और सामान्य ज्ञान पर हिंदी व अंग्रेजी में इंटरैक्टिव क्विज़ और शैक्षिक लेख।'
      : 'Explore India through bilingual GK quizzes, Guess the State, Guess the Monument, Indian Food quizzes, Daily Challenges, and educational articles.';

  const homeSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: t(UI_COPY.brandName, lang),
    inLanguage: lang,
    description: seoDesc,
    url: typeof window !== 'undefined' ? window.location.origin + buildPath('/', lang) : '',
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
        schema={homeSchema}
      />

      {/* Vibrant Hero Section with Real-Time 3D Heritage Showcase */}
      <section className="border-b border-amber-200/70 bg-gradient-to-br from-[#FFF7ED] via-[#FAFAF8] to-[#EEF2FF]">
        <div className="mx-auto grid max-w-6xl items-stretch gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:py-14">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-bold tracking-wide text-[#D96B12]">
              {t(UI_COPY.hero.kicker, lang)}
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
                className="btn-3d-navy inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white"
              >
                <span>{t(UI_COPY.hero.secondaryCta, lang)}</span>
              </a>
              <a
                href={buildPath('/culture-study', lang)}
                onClick={(e) => handleNav(e, buildPath('/culture-study', lang))}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D96B12]/40 bg-white px-4 py-3 text-sm font-semibold text-[#0F2347] transition-colors hover:border-[#D96B12] hover:bg-[#FFF7ED]"
              >
                <span>{t(UI_COPY.hero.cultureCta, lang)}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Heritage3DShowcase lang={lang} />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Daily Quiz Spotlight with Vibrant Gradient & Streak Tracking */}
        <section aria-labelledby="daily-quiz-heading" className="mt-10">
          <div className="card-3d-elevated flex flex-col justify-between gap-6 rounded-2xl border border-indigo-200 bg-gradient-to-r from-[#0F2347] via-[#1E3A8A] to-[#B45309] p-6 text-white sm:flex-row sm:items-center sm:p-8">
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
                      <Flame className="h-3.5 w-3.5" aria-hidden="true" />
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

        {/* Interactive Quiz Arenas with 3D Tilt Cards & Colorful Heritage Palettes */}
        <section aria-labelledby="quiz-arenas-heading" className="mt-14">
          <div className="max-w-2xl">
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
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredModes.map((mode) => {
              const path = buildPath(`/quiz/${mode.id}`, lang);
              const palette = MODE_PALETTES[mode.id];
              return (
                <Tilt3DCard key={mode.id} className="h-full rounded-2xl">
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
                      <div className="mt-4 pt-2">
                        <a
                          href={path}
                          onClick={(e) => handleNav(e, path)}
                          className={`inline-flex items-center gap-1.5 text-sm font-bold ${palette.accentText} group-hover:underline`}
                        >
                          <span>{t(UI_COPY.home.playQuiz, lang)}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                </Tilt3DCard>
              );
            })}

            {/* 6th Card: Dedicated Indian Culture Study Studio */}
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
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </Tilt3DCard>
          </div>
        </section>

        {/* AdSense-Ready Leaderboard Slot */}
        <AdSlot lang={lang} variant="leaderboard" slotName="home-mid-leaderboard" />

        {/* Latest Knowledge Articles with 3D Tilt & Category Accent Strips */}
        <section aria-labelledby="latest-articles-heading" className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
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
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestArticles.map((article) => {
              const path = buildPath(`/knowledge/${article.slug}`, lang);
              const accent = CATEGORY_ACCENTS[article.category];
              return (
                <Tilt3DCard key={article.slug} className="h-full rounded-2xl">
                  <article className="card-3d-elevated group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-[#0F2347]">
                    <div className={`h-1.5 w-full bg-gradient-to-r ${accent.bar}`} />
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
              );
            })}
          </div>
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
              const guideCount = KNOWLEDGE_ARTICLES.filter((a) => a.level === lvl).length;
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
          <div className="max-w-2xl">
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
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ARTICLE_CATEGORIES.map((cat) => {
              const matchingArticle = KNOWLEDGE_ARTICLES.find((a) => a.category === cat.id);
              const targetPath = matchingArticle
                ? buildPath(`/knowledge/${matchingArticle.slug}`, lang)
                : buildPath('/categories', lang);
              const accent = CATEGORY_ACCENTS[cat.id];

              return (
                <Tilt3DCard key={cat.id} className="h-full rounded-2xl">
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
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </a>
                </Tilt3DCard>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
