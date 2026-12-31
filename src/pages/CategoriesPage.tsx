import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HeritageVisual } from '../components/HeritageVisual';
import { SeoHead } from '../components/SeoHead';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { ARTICLE_CATEGORIES, KNOWLEDGE_ARTICLE_SUMMARIES } from '../data/articleSummaries';
import { CULTURE_STUDY_META } from '../data/cultureStudyMeta';
import { QUIZ_MODES } from '../data/quizzes';
import { UI_COPY, t } from '../data/translations';
import type { Lang } from '../types/bharat';
import { buildPath } from '../utils/routing';
import { CATEGORY_ACCENTS, LEVEL_ACCENTS, MODE_PALETTES } from '../utils/themeColors';

interface CategoriesPageProps {
  lang: Lang;
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function CategoriesPage({ lang, currentPath, onNavigate }: CategoriesPageProps) {
  const title =
    lang === 'hi'
      ? 'क्विज़ और ज्ञान श्रेणियां | Bharat QuizVerse'
      : 'India GK Quiz & Study Categories | Bharat QuizVerse';
  const desc = t(UI_COPY.home.popularCategoriesSubtitle, lang);
  const seoDesc =
    lang === 'hi'
      ? 'भारत क्विज़वर्स की सभी क्विज़ और अध्ययन श्रेणियां देखें—भारतीय राज्य, स्मारक, इतिहास, भूगोल, संस्कृति, त्योहार और क्षेत्रीय व्यंजन।'
      : 'Browse Bharat QuizVerse categories across Indian states, monuments, history, geography, culture, festivals, and cuisine with linked quizzes.';

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const categoriesSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: title,
        description: seoDesc,
        inLanguage: lang,
        url: `https://bharat-quizverse.vercel.app${buildPath('/categories', lang)}`,
      },
      {
        '@type': 'ItemList',
        name: title,
        itemListElement: ARTICLE_CATEGORIES.map((cat, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: t(cat.label, lang),
          url: `https://bharat-quizverse.vercel.app${buildPath('/categories', lang)}`,
        })),
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title={title}
        description={seoDesc}
        lang={lang}
        pathname={currentPath}
        keywords={
          lang === 'hi'
            ? 'भारत क्विज़ श्रेणियां, ज्ञान विषय, भारतीय संस्कृति, स्मारक, राज्य, इतिहास'
            : 'India quiz categories, knowledge topics, Indian culture, monuments, states, history, food'
        }
        breadcrumbs={[{ name: t(UI_COPY.nav.categories, lang), path: buildPath('/categories', lang) }]}
        schema={categoriesSchema}
      />
      <Breadcrumbs
        lang={lang}
        items={[{ label: t(UI_COPY.nav.categories, lang) }]}
        onNavigate={onNavigate}
      />

      <div className="rounded-2xl border border-pink-200 bg-gradient-to-r from-[#FFEDD5] via-[#FCE7F3]/80 to-[#CCFBF1]/75 bg-festive-rangoli p-6 sm:p-8">
        <div className="max-w-3xl">
          <h1
            className="text-3xl font-bold tracking-tight text-[#0F2347] sm:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t(UI_COPY.home.popularCategoriesTitle, lang)}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">{desc}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-600 tabular-nums">
            <span>
              {KNOWLEDGE_ARTICLE_SUMMARIES.length} {t(UI_COPY.nav.knowledge, lang)}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {CULTURE_STUDY_META.length} {t(UI_COPY.nav.cultureStudy, lang)}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {QUIZ_MODES.length} {t(UI_COPY.nav.quizzes, lang)}
            </span>
          </div>
        </div>
      </div>

      {/* Topic Categories with Matching Articles & Quizzes */}
      <section aria-labelledby="study-topics-heading" className="mt-10">
        <h2
          id="study-topics-heading"
          className="text-xl font-bold text-[#0F2347]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {t(UI_COPY.nav.knowledge, lang)}
        </h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ARTICLE_CATEGORIES.map((cat) => {
            const matchingArticles = KNOWLEDGE_ARTICLE_SUMMARIES.filter((a) => a.category === cat.id);
            const primaryArticle = matchingArticles[0];
            const articlePath = primaryArticle
              ? buildPath(`/knowledge/${primaryArticle.slug}`, lang)
              : buildPath('/knowledge', lang);
            const quizPath = primaryArticle
              ? buildPath(`/quiz/${primaryArticle.relatedQuizMode}`, lang)
              : buildPath('/quiz', lang);
            const accent = CATEGORY_ACCENTS[cat.id];

            return (
              <Tilt3DCard key={cat.id} className="h-full rounded-2xl">
                <div
                  className={`card-3d-elevated flex h-full flex-col overflow-hidden rounded-2xl border ${accent.surface}`}
                >
                  <div className={`h-1.5 w-full bg-gradient-to-r ${accent.bar}`} />
                  {primaryArticle ? (
                    <a
                      href={articlePath}
                      onClick={(e) => handleNav(e, articlePath)}
                      className="block"
                    >
                      <HeritageVisual
                        image={primaryArticle.image}
                        alt={t(primaryArticle.imageAlt, lang)}
                        motif={primaryArticle.motif}
                        caption={t(cat.label, lang)}
                        aspectClass="aspect-[4/3]"
                      />
                    </a>
                  ) : null}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        {primaryArticle ? (
                          <span className={`font-semibold ${LEVEL_ACCENTS[primaryArticle.level].text}`}>
                            {t(UI_COPY.levels.short[primaryArticle.level], lang)}
                          </span>
                        ) : null}
                        {primaryArticle ? <span aria-hidden="true">·</span> : null}
                        <span className="tabular-nums">
                          {matchingArticles.length}{' '}
                          {lang === 'hi'
                            ? 'अध्ययन लेख'
                            : matchingArticles.length === 1
                              ? 'study guide'
                              : 'study guides'}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-lg font-bold text-[#0F2347]">
                        {t(cat.label, lang)}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {t(cat.description, lang)}
                      </p>

                      {matchingArticles.length > 0 ? (
                        <ul className="mt-4 space-y-1.5 border-t border-slate-200/70 pt-3 text-xs">
                          {matchingArticles.map((art) => {
                            const p = buildPath(`/knowledge/${art.slug}`, lang);
                            return (
                              <li key={art.slug}>
                                <a
                                  href={p}
                                  onClick={(e) => handleNav(e, p)}
                                  className="inline-flex items-start gap-1.5 font-medium text-[#0F2347] hover:text-[#D96B12]"
                                >
                                  <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D96B12]" aria-hidden="true" />
                                  <span>{t(art.title, lang)}</span>
                                </a>
                              </li>
                            );
                          })}
                        </ul>
                      ) : null}
                    </div>
                    <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-200/70 pt-4 text-xs font-bold">
                      <a
                        href={articlePath}
                        onClick={(e) => handleNav(e, articlePath)}
                        className="inline-flex items-center gap-1 text-[#0F2347] hover:text-[#D96B12]"
                      >
                        <span>{t(UI_COPY.home.readArticle, lang)}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={quizPath}
                        onClick={(e) => handleNav(e, quizPath)}
                        className={`inline-flex items-center gap-1 ${accent.text} hover:underline`}
                      >
                        <span>{t(UI_COPY.home.playQuiz, lang)}</span>
                      </a>
                      {cat.id === 'culture' || cat.id === 'festivals' ? (
                        <a
                          href={buildPath('/culture-study', lang)}
                          onClick={(e) => handleNav(e, buildPath('/culture-study', lang))}
                          className="inline-flex items-center gap-1 text-[#6D28D9] hover:underline"
                        >
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t(UI_COPY.nav.cultureStudy, lang)}</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>
      </section>

      {/* Quiz Formats */}
      <section aria-labelledby="quiz-formats-heading" className="mt-12">
        <h2
          id="quiz-formats-heading"
          className="text-xl font-bold text-[#0F2347]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {t(UI_COPY.home.interactiveTitle, lang)}
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {QUIZ_MODES.map((mode) => {
            const path = buildPath(`/quiz/${mode.id}`, lang);
            const palette = MODE_PALETTES[mode.id];
            return (
              <Tilt3DCard key={mode.id} className="h-full rounded-2xl">
                <a
                  href={path}
                  onClick={(e) => handleNav(e, path)}
                  className={`card-3d-elevated group flex h-full flex-col overflow-hidden rounded-2xl border transition-colors ${palette.border} ${palette.softBg} ${palette.hoverBorder}`}
                >
                  <div className={`h-1.5 w-full bg-gradient-to-r ${palette.barGradient}`} />
                  <HeritageVisual
                    image={mode.image}
                    alt={mode.imageAlt ? t(mode.imageAlt, lang) : t(mode.title, lang)}
                    motif={mode.motif}
                    caption={t(mode.shortTitle, lang)}
                    aspectClass="aspect-[4/3]"
                  />
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="text-base font-bold text-[#0F2347] group-hover:text-[#D96B12]">
                        {t(mode.title, lang)}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600">{t(mode.description, lang)}</p>
                    </div>
                    <span
                      className={`mt-4 inline-flex items-center gap-1 text-xs font-bold ${palette.accentText}`}
                    >
                      <span>{t(UI_COPY.home.playQuiz, lang)}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </Tilt3DCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}
