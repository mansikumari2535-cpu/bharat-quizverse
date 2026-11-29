import { useEffect, useState } from 'react';
import { ArrowRight, Calendar, Compass, Landmark, MapPin, Utensils } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import { HeritageVisual } from '../components/HeritageVisual';
import { SeoHead } from '../components/SeoHead';
import { ARTICLE_CATEGORIES, KNOWLEDGE_ARTICLES } from '../data/articles';
import { QUIZ_MODES } from '../data/quizzes';
import { UI_COPY, t } from '../data/translations';
import type { Lang, QuizMode } from '../types/bharat';
import { getLocalDateKey } from '../utils/quizEngine';
import { buildPath } from '../utils/routing';

interface HomePageProps {
  lang: Lang;
  currentPath: string;
  onNavigate: (path: string) => void;
}

function QuizModeIcon({ mode }: { mode: QuizMode }) {
  switch (mode) {
    case 'guess-state':
      return <MapPin className="h-5 w-5 text-[#D96B12]" aria-hidden="true" />;
    case 'guess-monument':
      return <Landmark className="h-5 w-5 text-[#D96B12]" aria-hidden="true" />;
    case 'indian-food':
      return <Utensils className="h-5 w-5 text-[#D96B12]" aria-hidden="true" />;
    default:
      return <Compass className="h-5 w-5 text-[#D96B12]" aria-hidden="true" />;
  }
}

export function HomePage({ lang, currentPath, onNavigate }: HomePageProps) {
  const dateKey = getLocalDateKey();
  const [dailyScore, setDailyScore] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`bharat_daily_${dateKey}`);
      if (saved) {
        const parsed = JSON.parse(saved) as { correct: number; total: number };
        setDailyScore(`${parsed.correct}/${parsed.total}`);
      } else {
        setDailyScore(null);
      }
    } catch {
      setDailyScore(null);
    }
  }, [dateKey]);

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

  return (
    <>
      <SeoHead
        title={seoTitle}
        description={seoDesc}
        lang={lang}
        pathname={currentPath}
        schema={homeSchema}
      />

      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-[#FAFAF8]">
        <div className="mx-auto grid max-w-6xl items-stretch gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:py-14">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#D96B12]">
              {t(UI_COPY.hero.kicker, lang)}
            </p>
            <h1
              className="mt-3 text-3xl font-bold tracking-tight text-[#0F2347] sm:text-5xl sm:leading-[1.12]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(UI_COPY.hero.title, lang)}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              {t(UI_COPY.hero.subtitle, lang)}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={buildPath('/quiz/daily', lang)}
                onClick={(e) => handleNav(e, buildPath('/quiz/daily', lang))}
                className="inline-flex items-center gap-2 rounded-lg bg-[#D96B12] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B85408] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2347]"
              >
                <span>{t(UI_COPY.hero.primaryCta, lang)}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={buildPath('/knowledge', lang)}
                onClick={(e) => handleNav(e, buildPath('/knowledge', lang))}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F2347] transition-colors duration-150 hover:border-[#0F2347] hover:bg-slate-50"
              >
                <span>{t(UI_COPY.hero.secondaryCta, lang)}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-[#0F2347]">
              <HeritageVisual
                image="/src/assets/images/hero_india_heritage_1795925508911.jpg"
                alt={t(UI_COPY.hero.heroImageAlt, lang)}
                motif="india-heritage"
                aspectClass="aspect-[16/9] lg:aspect-auto lg:h-full"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Daily Quiz Spotlight */}
        <section aria-labelledby="daily-quiz-heading" className="mt-10">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-[#0F2347] p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-amber-300">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(UI_COPY.home.dailyKicker, lang)}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{dateKey}</span>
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
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {t(UI_COPY.home.dailyDesc, lang)}
              </p>
            </div>
            <div className="shrink-0">
              <a
                href={buildPath('/quiz/daily', lang)}
                onClick={(e) => handleNav(e, buildPath('/quiz/daily', lang))}
                className="inline-flex items-center gap-2 rounded-lg bg-[#D96B12] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B85408] whitespace-nowrap"
              >
                <span>{t(UI_COPY.home.startDaily, lang)}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Interactive Quiz Arenas: Guess State, Guess Monument, Food, India GK */}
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

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredModes.map((mode) => {
              const path = buildPath(`/quiz/${mode.id}`, lang);
              return (
                <article
                  key={mode.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-[#0F2347]"
                >
                  <HeritageVisual
                    image={mode.image}
                    alt={mode.imageAlt ? t(mode.imageAlt, lang) : t(mode.title, lang)}
                    motif={mode.motif}
                    caption={t(mode.shortTitle, lang)}
                    aspectClass="aspect-[4/3]"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2">
                      <QuizModeIcon mode={mode.id} />
                      <h3 className="text-base font-bold text-[#0F2347]">
                        {t(mode.title, lang)}
                      </h3>
                    </div>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {t(mode.description, lang)}
                    </p>
                    <div className="mt-4 pt-2">
                      <a
                        href={path}
                        onClick={(e) => handleNav(e, path)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D96B12] group-hover:underline"
                      >
                        <span>{t(UI_COPY.home.playQuiz, lang)}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* AdSense-Ready Leaderboard Slot */}
        <AdSlot lang={lang} variant="leaderboard" slotName="home-mid-leaderboard" />

        {/* Latest Knowledge Articles */}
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
              return (
                <article
                  key={article.slug}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-[#0F2347]"
                >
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
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-medium text-[#D96B12]">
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
              );
            })}
          </div>
        </section>

        {/* Popular Quiz Categories */}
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

              return (
                <a
                  key={cat.id}
                  href={targetPath}
                  onClick={(e) => handleNav(e, targetPath)}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-[#FAFAF8] p-5 transition-colors hover:border-[#D96B12] hover:bg-white"
                >
                  <div>
                    <h3 className="text-base font-bold text-[#0F2347] group-hover:text-[#D96B12]">
                      {t(cat.label, lang)}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {t(cat.description, lang)}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F2347] group-hover:text-[#D96B12]">
                    <span>{t(UI_COPY.home.exploreCategory, lang)}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
