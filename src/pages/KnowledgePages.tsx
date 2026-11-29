import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Search } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HeritageVisual } from '../components/HeritageVisual';
import { SeoHead } from '../components/SeoHead';
import { ARTICLE_CATEGORIES, KNOWLEDGE_ARTICLES } from '../data/articles';
import { UI_COPY, t } from '../data/translations';
import type { ArticleCategory, Lang } from '../types/bharat';
import { buildPath } from '../utils/routing';

interface KnowledgeHubPageProps {
  lang: Lang;
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function KnowledgeHubPage({ lang, currentPath, onNavigate }: KnowledgeHubPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory | 'all'>('all');
  const [query, setQuery] = useState('');

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KNOWLEDGE_ARTICLES.filter((article) => {
      const categoryMatch =
        selectedCategory === 'all' || article.category === selectedCategory;
      if (!categoryMatch) {
        return false;
      }
      if (!q) {
        return true;
      }
      const titleText = t(article.title, lang).toLowerCase();
      const subText = t(article.subtitle, lang).toLowerCase();
      const catText = t(article.categoryLabel, lang).toLowerCase();
      return titleText.includes(q) || subText.includes(q) || catText.includes(q);
    });
  }, [selectedCategory, query, lang]);

  const seoTitle =
    lang === 'hi'
      ? 'भारत ज्ञान केंद्र – राज्य, स्मारक, इतिहास और संस्कृति पर लेख | भारत क्विज़वर्स'
      : 'Bharat Knowledge Hub – States, Monuments, History & Culture Guides | Bharat QuizVerse';
  const seoDesc = t(UI_COPY.knowledge.hubSubtitle, lang);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead title={seoTitle} description={seoDesc} lang={lang} pathname={currentPath} />
      <Breadcrumbs
        lang={lang}
        items={[{ label: t(UI_COPY.nav.knowledge, lang) }]}
        onNavigate={onNavigate}
      />

      <div className="max-w-2xl">
        <h1
          className="text-3xl font-bold tracking-tight text-[#0F2347] sm:text-4xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {t(UI_COPY.knowledge.hubTitle, lang)}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          {t(UI_COPY.knowledge.hubSubtitle, lang)}
        </p>
      </div>

      {/* Search & Category Filters */}
      <div className="mt-8 flex flex-col gap-4 border-b border-slate-200 pb-6">
        <div className="relative max-w-md">
          <label htmlFor="knowledge-search" className="sr-only">
            {t(UI_COPY.knowledge.searchPlaceholder, lang)}
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="knowledge-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(UI_COPY.knowledge.searchPlaceholder, lang)}
            className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-[#0F2347] placeholder:text-slate-400 focus:border-[#D96B12] focus:outline-none"
          />
        </div>

        <div
          role="group"
          aria-label={lang === 'hi' ? 'विषय फ़िल्टर' : 'Topic filter'}
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              selectedCategory === 'all'
                ? 'bg-[#0F2347] text-white'
                : 'border border-slate-200 bg-[#FAFAF8] text-slate-700 hover:border-[#0F2347]'
            }`}
          >
            {t(UI_COPY.knowledge.allFilter, lang)}
          </button>
          {ARTICLE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-[#D96B12] text-white'
                  : 'border border-slate-200 bg-[#FAFAF8] text-slate-700 hover:border-[#0F2347]'
              }`}
            >
              {t(cat.label, lang)}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid or Empty State */}
      {filteredArticles.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-slate-200 bg-[#FAFAF8] p-10 text-center">
          <h2 className="text-lg font-bold text-[#0F2347]">
            {t(UI_COPY.knowledge.emptyTitle, lang)}
          </h2>
          <p className="mt-2 text-sm text-slate-600">{t(UI_COPY.knowledge.emptyDesc, lang)}</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setQuery('');
            }}
            className="mt-5 rounded-lg bg-[#0F2347] px-4 py-2 text-sm font-semibold text-white hover:bg-[#173363]"
          >
            {t(UI_COPY.knowledge.clearFilters, lang)}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => {
            const path = buildPath(`/knowledge/${article.slug}`, lang);
            return (
              <article
                key={article.slug}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-[#0F2347]"
              >
                <a
                  href={path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(path);
                  }}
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
                    <span className="font-semibold text-[#D96B12]">
                      {t(article.categoryLabel, lang)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {article.readMinutes} {t(UI_COPY.knowledge.minRead, lang)}
                    </span>
                  </div>
                  <h2 className="mt-2 text-lg font-bold leading-snug text-[#0F2347] group-hover:text-[#D96B12]">
                    <a
                      href={path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(path);
                      }}
                    >
                      {t(article.title, lang)}
                    </a>
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {t(article.subtitle, lang)}
                  </p>
                  <div className="mt-4">
                    <a
                      href={path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(path);
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2347] hover:text-[#D96B12]"
                    >
                      <span>{t(UI_COPY.home.readArticle, lang)}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <AdSlot lang={lang} variant="leaderboard" slotName="knowledge-hub-bottom" />
    </div>
  );
}

interface ArticleDetailPageProps {
  lang: Lang;
  slug: string;
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function ArticleDetailPage({
  lang,
  slug,
  currentPath,
  onNavigate,
}: ArticleDetailPageProps) {
  const article = KNOWLEDGE_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <SeoHead
          title={`${t(UI_COPY.knowledge.notFoundTitle, lang)} | ${t(UI_COPY.brandName, lang)}`}
          description={t(UI_COPY.knowledge.notFoundDesc, lang)}
          lang={lang}
          pathname={currentPath}
        />
        <Breadcrumbs
          lang={lang}
          items={[
            { label: t(UI_COPY.nav.knowledge, lang), to: buildPath('/knowledge', lang) },
            { label: t(UI_COPY.knowledge.notFoundTitle, lang) },
          ]}
          onNavigate={onNavigate}
        />
        <div className="rounded-2xl border border-slate-200 bg-[#FAFAF8] p-8 text-center">
          <h1
            className="text-2xl font-bold text-[#0F2347]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t(UI_COPY.knowledge.notFoundTitle, lang)}
          </h1>
          <p className="mt-2 text-sm text-slate-600">{t(UI_COPY.knowledge.notFoundDesc, lang)}</p>
          <a
            href={buildPath('/knowledge', lang)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(buildPath('/knowledge', lang));
            }}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0F2347] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#173363]"
          >
            {t(UI_COPY.home.viewAllArticles, lang)}
          </a>
        </div>
      </div>
    );
  }

  const relatedArticles = article.relatedArticleSlugs
    .map((relSlug) => KNOWLEDGE_ARTICLES.find((a) => a.slug === relSlug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: t(article.title, lang),
    description: t(article.seoDescription, lang),
    datePublished: article.publishedDate,
    inLanguage: lang,
    publisher: {
      '@type': 'Organization',
      name: t(UI_COPY.brandName, lang),
    },
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title={t(article.seoTitle, lang)}
        description={t(article.seoDescription, lang)}
        lang={lang}
        pathname={currentPath}
        schema={articleSchema}
      />
      <Breadcrumbs
        lang={lang}
        items={[
          { label: t(UI_COPY.nav.knowledge, lang), to: buildPath('/knowledge', lang) },
          { label: t(article.categoryLabel, lang) },
        ]}
        onNavigate={onNavigate}
      />

      <header className="border-b border-slate-200 pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span className="font-semibold text-[#D96B12]">{t(article.categoryLabel, lang)}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.publishedDate} className="tabular-nums">
            {article.publishedDate}
          </time>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {article.readMinutes} {t(UI_COPY.knowledge.minRead, lang)}
          </span>
        </div>

        <h1
          className="mt-3 text-3xl font-bold leading-tight text-[#0F2347] sm:text-4xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {t(article.title, lang)}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
          {t(article.subtitle, lang)}
        </p>
      </header>

      <figure className="mt-6">
        <HeritageVisual
          image={article.image}
          alt={t(article.imageAlt, lang)}
          motif={article.motif}
          caption={t(article.categoryLabel, lang)}
          aspectClass="aspect-[16/9]"
          className="rounded-xl border border-slate-200"
        />
        <figcaption className="mt-2 text-xs italic text-slate-500">
          {t(article.imageAlt, lang)}
        </figcaption>
      </figure>

      {/* Editorial Body */}
      <div className="mt-8 max-w-prose space-y-6 text-base leading-[1.8] text-slate-800">
        <p className="text-lg font-medium leading-relaxed text-[#0F2347]">
          {t(article.intro, lang)}
        </p>

        {/* Key Takeaways Box */}
        <section
          aria-labelledby="key-takeaways-heading"
          className="rounded-xl border border-slate-200 bg-[#FAFAF8] p-5 sm:p-6"
        >
          <h2 id="key-takeaways-heading" className="text-base font-bold text-[#0F2347]">
            {t(UI_COPY.knowledge.keyFactsTitle, lang)}
          </h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
            {article.keyFacts[lang].map((fact, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-1 h-4 w-4 shrink-0 text-[#D96B12]"
                  aria-hidden="true"
                />
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </section>

        {article.sections.map((section, idx) => (
          <section key={idx} className="space-y-4 pt-2">
            <h2
              className="text-2xl font-bold text-[#0F2347]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(section.h2, lang)}
            </h2>
            {section.paragraphs[lang].map((para, pIdx) => (
              <p key={pIdx}>{para}</p>
            ))}

            {section.subsections?.map((sub, subIdx) => (
              <div key={subIdx} className="space-y-2 pt-2">
                <h3 className="text-lg font-bold text-[#0F2347]">{t(sub.h3, lang)}</h3>
                {sub.paragraphs[lang].map((sp, spIdx) => (
                  <p key={spIdx}>{sp}</p>
                ))}
              </div>
            ))}

            {idx === 0 ? (
              <AdSlot lang={lang} variant="rectangle" slotName={`article-${article.slug}-mid`} />
            ) : null}
          </section>
        ))}
      </div>

      {/* Internal Links: Matching Quiz & Related Articles */}
      <aside className="mt-12 space-y-8 border-t border-slate-200 pt-8">
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-[#0F2347] p-6 text-white sm:flex-row sm:items-center">
          <div>
            <div className="text-xs font-semibold text-amber-300">
              {t(article.categoryLabel, lang)}
            </div>
            <h2 className="mt-1 text-xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
              {t(UI_COPY.knowledge.testYourself, lang)}
            </h2>
          </div>
          <a
            href={buildPath(`/quiz/${article.relatedQuizMode}`, lang)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(buildPath(`/quiz/${article.relatedQuizMode}`, lang));
            }}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#D96B12] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B85408]"
          >
            <span>{t(UI_COPY.home.playQuiz, lang)}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {relatedArticles.length > 0 ? (
          <div>
            <h2 className="text-lg font-bold text-[#0F2347]">
              {t(UI_COPY.knowledge.relatedArticles, lang)}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {relatedArticles.map((rel) => {
                const path = buildPath(`/knowledge/${rel.slug}`, lang);
                return (
                  <a
                    key={rel.slug}
                    href={path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(path);
                    }}
                    className="group rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#D96B12]"
                  >
                    <div className="text-xs font-semibold text-[#D96B12]">
                      {t(rel.categoryLabel, lang)}
                    </div>
                    <h3 className="mt-1 text-base font-bold text-[#0F2347] group-hover:text-[#D96B12]">
                      {t(rel.title, lang)}
                    </h3>
                  </a>
                );
              })}
            </div>
          </div>
        ) : null}
      </aside>
    </article>
  );
}
