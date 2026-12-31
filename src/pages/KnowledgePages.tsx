import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  ListChecks,
  Search,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HeritageVisual } from '../components/HeritageVisual';
import { SeoHead } from '../components/SeoHead';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { ARTICLE_CATEGORIES, KNOWLEDGE_ARTICLE_SUMMARIES } from '../data/articleSummaries';
import { QUIZ_MODES } from '../data/quizzes';
import { UI_COPY, t } from '../data/translations';
import type {
  ArticleCategory,
  DifficultyLevel,
  KnowledgeArticle,
  Lang,
  QuizLevelFilter,
} from '../types/bharat';
import { evaluateUserBadges, getBadgeCelebrationEmoji } from '../utils/achievementBadges';
import { emitBadgeCelebration } from '../utils/dailyCheckIn';
import { buildPath } from '../utils/routing';
import { CATEGORY_ACCENTS, LEVEL_ACCENTS } from '../utils/themeColors';
import {
  loadUserProgress,
  recordArticleReadWithHighlights,
  subscribeToUserProgress,
} from '../utils/userProgress';

interface KnowledgeHubPageProps {
  lang: Lang;
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function KnowledgeHubPage({ lang, currentPath, onNavigate }: KnowledgeHubPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory | 'all'>('all');
  const [selectedLevel, setSelectedLevel] = useState<QuizLevelFilter>('all');
  const [query, setQuery] = useState('');
  const [readSlugs, setReadSlugs] = useState<string[]>(
    () => loadUserProgress().readArticleSlugs ?? [],
  );

  useEffect(() => {
    return subscribeToUserProgress(() => {
      setReadSlugs(loadUserProgress().readArticleSlugs ?? []);
    });
  }, []);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KNOWLEDGE_ARTICLE_SUMMARIES.filter((article) => {
      const categoryMatch =
        selectedCategory === 'all' || article.category === selectedCategory;
      if (!categoryMatch) {
        return false;
      }
      const levelMatch = selectedLevel === 'all' || article.level === selectedLevel;
      if (!levelMatch) {
        return false;
      }
      if (!q) {
        return true;
      }
      const titleText = t(article.title, lang).toLowerCase();
      const subText = t(article.subtitle, lang).toLowerCase();
      const catText = t(article.categoryLabel, lang).toLowerCase();
      const introText = t(article.intro, lang).toLowerCase();
      return (
        titleText.includes(q) ||
        subText.includes(q) ||
        catText.includes(q) ||
        introText.includes(q)
      );
    });
  }, [selectedCategory, selectedLevel, query, lang]);

  const seoTitle =
    lang === 'hi'
      ? 'ज्ञान केंद्र – भारत GK अध्ययन गाइड | Bharat QuizVerse'
      : 'Knowledge Hub – India GK Study Guides | Bharat QuizVerse';
  const seoDesc =
    lang === 'hi'
      ? 'भारत के 28 राज्यों, प्रसिद्ध स्मारकों, इतिहास, संस्कृति, भूगोल और व्यंजनों पर निःशुल्क GK अध्ययन गाइड, संदर्भ तालिकाएं और अभ्यास क्विज़।'
      : 'Read free India GK study guides covering 28 states, famous monuments, history, culture, geography, and food with tables and linked quizzes.';

  const levelOptions: Array<{ id: QuizLevelFilter; label: string }> = [
    { id: 'all', label: t(UI_COPY.levels.all, lang) },
    { id: 'beginner', label: t(UI_COPY.levels.beginner, lang) },
    { id: 'intermediate', label: t(UI_COPY.levels.intermediate, lang) },
    { id: 'advanced', label: t(UI_COPY.levels.advanced, lang) },
  ];

  const studyTiers: DifficultyLevel[] = ['beginner', 'intermediate', 'advanced'];

  const hubSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: seoTitle,
        description: seoDesc,
        inLanguage: lang,
        url: `https://bharat-quizverse.vercel.app${buildPath('/knowledge', lang)}`,
      },
      {
        '@type': 'ItemList',
        name: t(UI_COPY.knowledge.hubTitle, lang),
        itemListElement: KNOWLEDGE_ARTICLE_SUMMARIES.map((art, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: t(art.title, lang),
          url: `https://bharat-quizverse.vercel.app${buildPath(`/knowledge/${art.slug}`, lang)}`,
        })),
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title={seoTitle}
        description={seoDesc}
        lang={lang}
        pathname={currentPath}
        keywords={
          lang === 'hi'
            ? 'भारत सामान्य ज्ञान गाइड, भारतीय राज्य और राजधानियां, प्रसिद्ध स्मारक, भारतीय संस्कृति, इतिहास और भूगोल नोट्स'
            : 'India study guides, Indian states and capitals, famous monuments of India, Indian culture, geography of India, Indian history notes'
        }
        breadcrumbs={[{ name: t(UI_COPY.nav.knowledge, lang), path: buildPath('/knowledge', lang) }]}
        schema={hubSchema}
      />
      <Breadcrumbs
        lang={lang}
        items={[{ label: t(UI_COPY.nav.knowledge, lang) }]}
        onNavigate={onNavigate}
      />

      <div className="rounded-2xl border border-amber-300/80 bg-gradient-to-r from-[#FFEDD5] via-[#FDF2F8]/80 to-[#CCFBF1]/70 bg-festive-rangoli p-6 sm:p-8">
        <div className="max-w-3xl">
          <h1
            className="text-3xl font-bold tracking-tight text-[#0F2347] sm:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t(UI_COPY.knowledge.hubTitle, lang)}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {t(UI_COPY.knowledge.hubSubtitle, lang)}
          </p>
          <div className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-xl border border-teal-200 bg-white/85 px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs">
            <Trophy className="h-4 w-4 text-[#D96B12]" aria-hidden="true" />
            <span className="tabular-nums">
              {lang === 'hi'
                ? `${readSlugs.length} / ${KNOWLEDGE_ARTICLE_SUMMARIES.length} लेख पढ़े गए`
                : `${readSlugs.length} / ${KNOWLEDGE_ARTICLE_SUMMARIES.length} guides read`}
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={buildPath('/profile', lang)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(buildPath('/profile', lang));
              }}
              className="font-bold text-[#0F2347] hover:text-[#D96B12]"
            >
              {lang === 'hi' ? 'अध्ययन पदक देखें' : 'View Reading Badges'}
            </a>
          </div>
        </div>

        {/* 3-Level Study Roadmap Cards */}
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {studyTiers.map((lvl) => {
            const accent = LEVEL_ACCENTS[lvl];
            const count = KNOWLEDGE_ARTICLE_SUMMARIES.filter((a) => a.level === lvl).length;
            const isActive = selectedLevel === lvl;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => setSelectedLevel(isActive ? 'all' : lvl)}
                aria-pressed={isActive}
                className={`rounded-xl border p-4 text-left transition-all ${
                  isActive
                    ? 'border-[#0F2347] bg-white shadow-sm ring-1 ring-[#0F2347]/20'
                    : `${accent.surface} hover:border-[#0F2347]`
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold">
                  <span className={accent.text}>{t(UI_COPY.levels[lvl], lang)}</span>
                  <span className="text-slate-500 tabular-nums">
                    {count} {lang === 'hi' ? 'लेख' : count === 1 ? 'guide' : 'guides'}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {t(UI_COPY.levels.descriptions[lvl], lang)}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dedicated Indian Culture Study Studio Spotlight */}
      <section
        aria-labelledby="culture-studio-heading"
        className="card-3d-elevated mt-8 overflow-hidden rounded-2xl border border-fuchsia-300/60 bg-gradient-to-r from-[#1E1B4B] via-[#7E22CE] via-[#BE185D] to-[#EA580C] p-6 text-white sm:p-8"
      >
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.knowledge.cultureStudioKicker, lang)}</span>
            </div>
            <h2
              id="culture-studio-heading"
              className="mt-1.5 text-2xl font-bold tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(UI_COPY.knowledge.cultureStudioTitle, lang)}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-100">
              {t(UI_COPY.knowledge.cultureStudioDesc, lang)}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={buildPath('/culture-study', lang)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(buildPath('/culture-study', lang));
              }}
              className="btn-3d-saffron inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap"
            >
              <span>{t(UI_COPY.knowledge.cultureStudioBtn, lang)}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={buildPath('/quiz/indian-culture', lang)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(buildPath('/quiz/indian-culture', lang));
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/20 whitespace-nowrap"
            >
              <span>{t(UI_COPY.home.playQuiz, lang)}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Search, Study Level & Colorful Category Filters */}
      <div className="mt-8 flex flex-col gap-5 border-b border-slate-200 pb-6">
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

        {/* Difficulty Level Filter */}
        <div>
          <div className="mb-2 text-xs font-semibold text-slate-600">
            {t(UI_COPY.knowledge.studyLevelsHeading, lang)}
          </div>
          <div
            role="group"
            aria-label={t(UI_COPY.knowledge.studyLevelsHeading, lang)}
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
                      : 'border-slate-200 bg-[#FAFAF8] text-slate-700 hover:border-[#0F2347]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Topic Filter */}
        <div
          role="group"
          aria-label={lang === 'hi' ? 'विषय फ़िल्टर' : 'Topic filter'}
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              selectedCategory === 'all'
                ? 'btn-3d-navy text-white'
                : 'border border-slate-200 bg-[#FAFAF8] text-slate-700 hover:border-[#0F2347]'
            }`}
          >
            {t(UI_COPY.knowledge.allFilter, lang)}
          </button>
          {ARTICLE_CATEGORIES.map((cat) => {
            const accent = CATEGORY_ACCENTS[cat.id];
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isSelected
                    ? `${accent.ring} shadow-sm`
                    : 'border border-slate-200 bg-[#FAFAF8] text-slate-700 hover:border-[#0F2347]'
                }`}
              >
                {t(cat.label, lang)}
              </button>
            );
          })}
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
              setSelectedLevel('all');
              setQuery('');
            }}
            className="btn-3d-navy mt-5 rounded-lg px-4 py-2 text-sm font-semibold text-white"
          >
            {t(UI_COPY.knowledge.clearFilters, lang)}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => {
            const path = buildPath(`/knowledge/${article.slug}`, lang);
            const accent = CATEGORY_ACCENTS[article.category];
            const levelAccent = LEVEL_ACCENTS[article.level];
            return (
              <Tilt3DCard key={article.slug} className="h-full rounded-2xl">
                <article
                  className={`card-3d-elevated group flex h-full flex-col overflow-hidden rounded-2xl border transition-colors ${accent.surface}`}
                >
                  <div className={`h-2 w-full bg-gradient-to-r ${accent.bar}`} />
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
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className={`font-semibold ${levelAccent.text}`}>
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
                    <div className="mt-4 flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="tabular-nums">
                        {article.sectionCount}{' '}
                        {lang === 'hi' ? 'अध्याय खंड' : 'sections'}
                      </span>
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
              </Tilt3DCard>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface ArticleDetailPageProps {
  lang: Lang;
  slug: string;
  currentPath: string;
  onNavigate: (path: string) => void;
}

let cachedFullArticles: KnowledgeArticle[] | null = null;

export function ArticleDetailPage({
  lang,
  slug,
  currentPath,
  onNavigate,
}: ArticleDetailPageProps) {
  const [selectedQuickIdx, setSelectedQuickIdx] = useState<number | null>(null);
  const [quickSlug, setQuickSlug] = useState<string>(slug);
  const [isArticleRead, setIsArticleRead] = useState<boolean>(() =>
    (loadUserProgress().readArticleSlugs ?? []).includes(slug),
  );
  const [fullArticles, setFullArticles] = useState<KnowledgeArticle[] | null>(
    () => cachedFullArticles,
  );

  useEffect(() => {
    if (cachedFullArticles) return;
    let active = true;
    void import('../data/articles').then((mod) => {
      cachedFullArticles = mod.KNOWLEDGE_ARTICLES;
      if (active) {
        setFullArticles(mod.KNOWLEDGE_ARTICLES);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  if (quickSlug !== slug) {
    setQuickSlug(slug);
    setSelectedQuickIdx(null);
    setIsArticleRead((loadUserProgress().readArticleSlugs ?? []).includes(slug));
  }

  const summaryMatch = KNOWLEDGE_ARTICLE_SUMMARIES.find((a) => a.slug === slug);
  const article = fullArticles?.find((a) => a.slug === slug);

  const handleMarkAsRead = () => {
    if (!article) return;
    const result = recordArticleReadWithHighlights(article.slug);
    setIsArticleRead(true);
    if (result.newlyUnlockedBadgeIds.length > 0) {
      const items = evaluateUserBadges(result.state)
        .badges.filter((b) => result.newlyUnlockedBadgeIds.includes(b.id))
        .map((b) => ({
          id: b.id,
          title: b.title,
          description: b.description,
          tier: b.tier,
          emoji: b.emoji ?? getBadgeCelebrationEmoji(b.iconName),
          xpAwarded: b.xpReward,
          kind: 'badge' as const,
          unlockedAt: b.unlockedAt ?? new Date().toISOString(),
        }));
      emitBadgeCelebration(items);
    }
  };

  useEffect(() => {
    if (!article) return;
    const timer = window.setTimeout(() => {
      const result = recordArticleReadWithHighlights(article.slug);
      setIsArticleRead(true);
      if (result.newlyUnlockedBadgeIds.length > 0) {
        const items = evaluateUserBadges(result.state)
          .badges.filter((b) => result.newlyUnlockedBadgeIds.includes(b.id))
          .map((b) => ({
            id: b.id,
            title: b.title,
            description: b.description,
            tier: b.tier,
            emoji: b.emoji ?? getBadgeCelebrationEmoji(b.iconName),
            xpAwarded: b.xpReward,
            kind: 'badge' as const,
            unlockedAt: b.unlockedAt ?? new Date().toISOString(),
          }));
        emitBadgeCelebration(items);
      }
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [article]);

  if (!summaryMatch) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <SeoHead
          title={`${t(UI_COPY.knowledge.notFoundTitle, lang)} | ${t(UI_COPY.brandName, lang)}`}
          description={t(UI_COPY.knowledge.notFoundDesc, lang)}
          lang={lang}
          pathname={currentPath}
          robots="noindex, follow"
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
            className="btn-3d-navy mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
          >
            {t(UI_COPY.home.viewAllArticles, lang)}
          </a>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <SeoHead
          title={t(summaryMatch.seoTitle, lang)}
          description={t(summaryMatch.seoDescription, lang)}
          lang={lang}
          pathname={currentPath}
        />
        <div className="min-h-[65vh] rounded-2xl border border-slate-200/80 bg-[#FAFAF8] p-6 sm:p-8">
          <p className="text-xs font-semibold text-[#D96B12]">
            {t(summaryMatch.categoryLabel, lang)}
          </p>
          <h1
            className="mt-2 text-3xl font-bold text-[#0F2347] sm:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t(summaryMatch.title, lang)}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {t(summaryMatch.subtitle, lang)}
          </p>
        </div>
      </div>
    );
  }

  const accent = CATEGORY_ACCENTS[article.category];
  const relatedQuiz = QUIZ_MODES.find((q) => q.id === article.relatedQuizMode);
  const relatedQuizPath = buildPath(`/quiz/${article.relatedQuizMode}`, lang);
  const relatedArticles = article.relatedArticleSlugs
    .map((relSlug) => KNOWLEDGE_ARTICLE_SUMMARIES.find((a) => a.slug === relSlug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const canonicalArticleUrl = `https://bharat-quizverse.vercel.app${buildPath(`/knowledge/${article.slug}`, lang)}`;
  const absoluteArticleImage = article.image
    ? article.image.startsWith('http')
      ? article.image
      : `https://bharat-quizverse.vercel.app${article.image}`
    : 'https://bharat-quizverse.vercel.app/api/og-image';
  const wordCount = article.sections
    .flatMap((s) => s.paragraphs[lang])
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const articleNode: Record<string, unknown> = {
    '@type': 'Article',
    headline: t(article.title, lang),
    description: t(article.seoDescription, lang),
    image: [absoluteArticleImage],
    datePublished: article.publishedDate,
    dateModified: '2026-12-31',
    inLanguage: lang,
    wordCount,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalArticleUrl,
    },
    author: {
      '@type': 'Organization',
      name: 'Bharat QuizVerse',
      url: 'https://bharat-quizverse.vercel.app/',
    },
    publisher: {
      '@type': 'Organization',
      name: t(UI_COPY.brandName, lang),
      logo: {
        '@type': 'ImageObject',
        url: 'https://bharat-quizverse.vercel.app/favicon.svg',
      },
    },
  };

  const quickCheck = article.quickCheck;
  const faqItems = article.faqs ?? [];
  const faqSchemaEntities =
    faqItems.length > 0
      ? faqItems.map((faq) => ({
          '@type': 'Question',
          name: t(faq.question, lang),
          acceptedAnswer: {
            '@type': 'Answer',
            text: t(faq.answer, lang),
          },
        }))
      : quickCheck
        ? [
            {
              '@type': 'Question',
              name: t(quickCheck.question, lang),
              acceptedAnswer: {
                '@type': 'Answer',
                text: `${quickCheck.options[lang][quickCheck.correctIndex] ?? ''} — ${t(quickCheck.explanation, lang)}`,
              },
            },
          ]
        : [];

  const articleSchema: Record<string, unknown> =
    faqSchemaEntities.length > 0
      ? {
          '@context': 'https://schema.org',
          '@graph': [
            articleNode,
            {
              '@type': 'FAQPage',
              mainEntity: faqSchemaEntities,
            },
          ],
        }
      : {
          '@context': 'https://schema.org',
          ...articleNode,
        };

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title={t(article.seoTitle, lang)}
        description={t(article.seoDescription, lang)}
        lang={lang}
        pathname={currentPath}
        image={article.image}
        type="article"
        publishedTime={article.publishedDate}
        keywords={`${t(article.title, lang)}, ${t(article.categoryLabel, lang)}, India general knowledge, Indian culture, Indian history, Bharat QuizVerse`}
        breadcrumbs={[
          { name: t(UI_COPY.nav.knowledge, lang), path: buildPath('/knowledge', lang) },
          { name: t(article.title, lang), path: buildPath(`/knowledge/${article.slug}`, lang) },
        ]}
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
          <span className={`font-semibold ${LEVEL_ACCENTS[article.level].text}`}>
            {t(UI_COPY.levels.short[article.level], lang)}
          </span>
          <span aria-hidden="true">·</span>
          <span className={`font-semibold ${accent.text}`}>{t(article.categoryLabel, lang)}</span>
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
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleMarkAsRead}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
              isArticleRead
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                : 'border-amber-300 bg-amber-50 text-[#9A3412] hover:bg-amber-100'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {isArticleRead
                ? lang === 'hi'
                  ? 'अध्ययन पूर्ण (बैज में जोड़ा गया)'
                  : 'Marked Read (Badge Progress Saved)'
                : lang === 'hi'
                  ? 'पढ़ा हुआ चिह्नित करें'
                  : 'Mark Guide as Read'}
            </span>
          </button>
        </div>
      </header>

      <figure className="mt-6">
        <HeritageVisual
          image={article.image}
          alt={t(article.imageAlt, lang)}
          motif={article.motif}
          caption={t(article.categoryLabel, lang)}
          aspectClass="aspect-[16/9]"
          className="rounded-xl border border-slate-200 shadow-md"
          priority
        />
        <figcaption className="mt-2 text-xs italic text-slate-500">
          {t(article.imageAlt, lang)}
        </figcaption>
      </figure>

      {/* Editorial Body */}
      <div className="mt-8 space-y-8 text-base leading-[1.8] text-slate-800">
        <p className="max-w-prose text-lg font-medium leading-relaxed text-[#0F2347]">
          {t(article.intro, lang)}
        </p>

        {/* Key Takeaways & Table of Contents */}
        <div className="grid gap-5 md:grid-cols-12">
          <section
            aria-labelledby="key-takeaways-heading"
            className={`rounded-xl border p-5 sm:p-6 md:col-span-7 ${accent.surface}`}
          >
            <h2 id="key-takeaways-heading" className="text-base font-bold text-[#0F2347]">
              {t(UI_COPY.knowledge.keyFactsTitle, lang)}
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
              {article.keyFacts[lang].map((fact, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className={`mt-1 h-4 w-4 shrink-0 ${accent.text}`}
                    aria-hidden="true"
                  />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </section>

          <nav
            aria-label={t(UI_COPY.knowledge.tocHeading, lang)}
            className="rounded-xl border border-slate-200 bg-[#FAFAF8] p-5 md:col-span-5"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-[#0F2347]">
              <BookOpen className="h-4 w-4 text-[#D96B12]" aria-hidden="true" />
              <span>{t(UI_COPY.knowledge.tocHeading, lang)}</span>
            </div>
            <ol className="mt-3 space-y-2 text-sm text-slate-700">
              {article.sections.map((section, idx) => (
                <li key={idx}>
                  <a
                    href={`#article-sec-${idx}`}
                    className="block rounded-md px-2 py-1 font-medium hover:bg-white hover:text-[#D96B12]"
                  >
                    {t(section.h2, lang)}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        {/* Detailed Sections */}
        {article.sections.map((section, idx) => (
          <section key={idx} id={`article-sec-${idx}`} className="space-y-4 scroll-mt-24 pt-2">
            <h2
              className="max-w-prose text-2xl font-bold text-[#0F2347]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(section.h2, lang)}
            </h2>
            {section.paragraphs[lang].map((para, pIdx) => (
              <p key={pIdx} className="max-w-prose">
                {para}
              </p>
            ))}

            {section.bullets?.[lang]?.length ? (
              <ul className="max-w-prose space-y-2 rounded-xl border border-slate-200 bg-[#FAFAF8] p-5 text-sm leading-relaxed text-slate-700">
                {section.bullets[lang].map((item, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D96B12]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            {section.subsections?.map((sub, subIdx) => (
              <div key={subIdx} className="max-w-prose space-y-2 pt-2">
                <h3 className="text-lg font-bold text-[#0F2347]">{t(sub.h3, lang)}</h3>
                {sub.paragraphs[lang].map((sp, spIdx) => (
                  <p key={spIdx}>{sp}</p>
                ))}
              </div>
            ))}

            {section.table ? (
              <div className="my-4 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
                <div className="border-b border-slate-200 bg-[#FAFAF8] px-4 py-3 text-sm font-bold text-[#0F2347]">
                  {t(section.table.caption, lang)}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-[#0F2347]">
                        {section.table.headers[lang].map((header, hIdx) => (
                          <th key={hIdx} scope="col" className="px-4 py-3 font-bold">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {section.table.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className={rIdx % 2 === 1 ? 'bg-[#FAFAF8]' : 'bg-white'}
                        >
                          {row[lang].map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-2.5 align-top leading-relaxed ${
                                cIdx === 0 ? 'font-semibold text-[#0F2347]' : 'text-slate-700'
                              } tabular-nums`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : null}

            {idx === 0 && relatedQuiz ? (
              <div className="my-6 flex flex-col justify-between gap-4 rounded-xl border border-amber-200/90 bg-gradient-to-r from-[#FFF7ED] via-white to-[#EEF2FF] p-4 shadow-xs sm:flex-row sm:items-center sm:p-5">
                <div className="space-y-1">
                  <div className="text-xs font-bold tracking-wide text-[#D96B12] uppercase">
                    {lang === 'hi' ? 'अभ्यास क्विज़ लिंक' : 'Interactive Quiz Practice'}
                  </div>
                  <p className="text-sm font-bold text-[#0F2347] sm:text-base">
                    {lang === 'hi'
                      ? `पढ़े गए तथ्यों को जांचें: ${t(relatedQuiz.title, lang)} खेलें`
                      : `Test what you just learned in the ${t(relatedQuiz.title, lang)} arena`}
                  </p>
                </div>
                <a
                  href={relatedQuizPath}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(relatedQuizPath);
                  }}
                  className="btn-3d-saffron inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white sm:text-sm"
                >
                  <span>{lang === 'hi' ? 'क्विज़ खेलें' : 'Play Quiz'}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            ) : null}
          </section>
        ))}

        {/* Quick Comprehension Check */}
        {quickCheck ? (
          <section
            aria-labelledby="article-quickcheck-heading"
            className="rounded-2xl border border-amber-200 bg-gradient-to-br from-[#FFF7ED] via-white to-[#EEF2FF] p-5 sm:p-6"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-[#D96B12]">
              <ListChecks className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_COPY.knowledge.quickCheckHeading, lang)}</span>
            </div>
            <h2
              id="article-quickcheck-heading"
              className="mt-2 text-lg font-bold text-[#0F2347]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(quickCheck.question, lang)}
            </h2>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {quickCheck.options[lang].map((opt, oIdx) => {
                const answered = selectedQuickIdx !== null;
                const isSelected = selectedQuickIdx === oIdx;
                const isCorrect = oIdx === quickCheck.correctIndex;
                let style =
                  'border-slate-200 bg-white text-[#0F2347] hover:border-[#0F2347]';
                if (answered) {
                  if (isCorrect) {
                    style = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold';
                  } else if (isSelected) {
                    style = 'border-red-600 bg-red-50 text-red-950';
                  } else {
                    style = 'border-slate-200 bg-slate-50 text-slate-500';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={answered}
                    onClick={() => setSelectedQuickIdx(oIdx)}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${style}`}
                  >
                    <span>{opt}</span>
                    {answered && isCorrect ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                    ) : null}
                    {answered && isSelected && !isCorrect ? (
                      <XCircle className="h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                    ) : null}
                  </button>
                );
              })}
            </div>
            {selectedQuickIdx !== null ? (
              <p className="mt-3 rounded-xl border border-slate-200 bg-white p-3.5 text-sm leading-relaxed text-slate-700">
                {t(quickCheck.explanation, lang)}
              </p>
            ) : null}
          </section>
        ) : null}

        {/* Frequently Asked Questions (4 Q&A) */}
        {faqItems.length > 0 ? (
          <section
            aria-labelledby="article-faq-heading"
            className="rounded-2xl border border-slate-200 bg-[#FAFAF8] p-5 sm:p-6"
          >
            <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#D96B12] uppercase">
              <HelpCircle className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'hi' ? 'अक्सर पूछे जाने वाले प्रश्न (FAQ)' : 'Frequently Asked Questions'}</span>
            </div>
            <h2
              id="article-faq-heading"
              className="mt-1.5 text-xl font-bold text-[#0F2347]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {lang === 'hi'
                ? `${t(article.categoryLabel, lang)} से जुड़े प्रमुख प्रश्न और उत्तर`
                : `Quick Study FAQs: ${t(article.categoryLabel, lang)}`}
            </h2>
            <div className="mt-4 space-y-3">
              {faqItems.map((faq, fIdx) => (
                <details
                  key={fIdx}
                  open={fIdx === 0}
                  className="group rounded-xl border border-slate-200 bg-white px-4 py-3.5 transition-colors open:border-amber-300 open:shadow-xs"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#0F2347] sm:text-base [&::-webkit-details-marker]:hidden">
                    <h3>{t(faq.question, lang)}</h3>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180 group-open:text-[#D96B12]"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-2.5 border-t border-slate-100 pt-2.5 text-sm leading-relaxed text-slate-700">
                    {t(faq.answer, lang)}
                  </p>
                </details>
              ))}
            </div>
          </section>
        ) : null}
      </div>

      {/* Internal Links: Matching Quiz & Related Articles */}
      <aside className="mt-12 space-y-8 border-t border-slate-200 pt-8">
        <div className="card-3d-elevated flex flex-col justify-between gap-4 rounded-2xl border border-indigo-200 bg-gradient-to-r from-[#0F2347] via-[#1E3A8A] to-[#B45309] p-6 text-white sm:flex-row sm:items-center">
          <div>
            <div className="text-xs font-semibold text-amber-300">
              {relatedQuiz ? t(relatedQuiz.title, lang) : t(article.categoryLabel, lang)}
            </div>
            <h2 className="mt-1 text-xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
              {t(UI_COPY.knowledge.testYourself, lang)}
            </h2>
            {relatedQuiz ? (
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-white/85 sm:text-sm">
                {t(relatedQuiz.description, lang)}
              </p>
            ) : null}
          </div>
          <a
            href={relatedQuizPath}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(relatedQuizPath);
            }}
            className="btn-3d-saffron inline-flex shrink-0 items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
          >
            <span>
              {relatedQuiz
                ? lang === 'hi'
                  ? `${t(relatedQuiz.shortTitle, lang)} क्विज़ खेलें`
                  : `Play ${t(relatedQuiz.shortTitle, lang)} Quiz`
                : t(UI_COPY.home.playQuiz, lang)}
            </span>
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
                const relAccent = CATEGORY_ACCENTS[rel.category];
                return (
                  <Tilt3DCard key={rel.slug} className="rounded-xl">
                    <a
                      href={path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(path);
                      }}
                      className={`group block rounded-xl border p-5 transition-colors ${relAccent.surface}`}
                    >
                      <div className={`text-xs font-semibold ${relAccent.text}`}>
                        {t(rel.categoryLabel, lang)}
                      </div>
                      <h3 className="mt-1 text-base font-bold text-[#0F2347] group-hover:text-[#D96B12]">
                        {t(rel.title, lang)}
                      </h3>
                    </a>
                  </Tilt3DCard>
                );
              })}
            </div>
          </div>
        ) : null}
      </aside>
    </article>
  );
}
