import { ArrowRight } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { ARTICLE_CATEGORIES, KNOWLEDGE_ARTICLES } from '../data/articles';
import { QUIZ_MODES } from '../data/quizzes';
import { UI_COPY, t } from '../data/translations';
import type { Lang } from '../types/bharat';
import { buildPath } from '../utils/routing';

interface CategoriesPageProps {
  lang: Lang;
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function CategoriesPage({ lang, currentPath, onNavigate }: CategoriesPageProps) {
  const title =
    lang === 'hi'
      ? 'क्विज़ और ज्ञान श्रेणियां – भारत क्विज़वर्स'
      : 'Quiz & Knowledge Categories – Bharat QuizVerse';
  const desc = t(UI_COPY.home.popularCategoriesSubtitle, lang);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead title={title} description={desc} lang={lang} pathname={currentPath} />
      <Breadcrumbs
        lang={lang}
        items={[{ label: t(UI_COPY.nav.categories, lang) }]}
        onNavigate={onNavigate}
      />

      <div className="max-w-2xl">
        <h1
          className="text-3xl font-bold tracking-tight text-[#0F2347] sm:text-4xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {t(UI_COPY.home.popularCategoriesTitle, lang)}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">{desc}</p>
      </div>

      {/* Topic Categories */}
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
            const article = KNOWLEDGE_ARTICLES.find((a) => a.category === cat.id);
            const articlePath = article
              ? buildPath(`/knowledge/${article.slug}`, lang)
              : buildPath('/knowledge', lang);
            const quizPath = article
              ? buildPath(`/quiz/${article.relatedQuizMode}`, lang)
              : buildPath('/quiz', lang);

            return (
              <div
                key={cat.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <h3 className="text-lg font-bold text-[#0F2347]">{t(cat.label, lang)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {t(cat.description, lang)}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4 text-xs font-semibold">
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
                    className="inline-flex items-center gap-1 text-[#D96B12] hover:underline"
                  >
                    <span>{t(UI_COPY.home.playQuiz, lang)}</span>
                  </a>
                </div>
              </div>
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
            return (
              <a
                key={mode.id}
                href={path}
                onClick={(e) => handleNav(e, path)}
                className="group rounded-xl border border-slate-200 bg-[#FAFAF8] p-5 transition-colors hover:border-[#0F2347] hover:bg-white"
              >
                <h3 className="text-base font-bold text-[#0F2347] group-hover:text-[#D96B12]">
                  {t(mode.title, lang)}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{t(mode.description, lang)}</p>
              </a>
            );
          })}
        </div>
      </section>

      <AdSlot lang={lang} variant="leaderboard" slotName="categories-bottom" />
    </div>
  );
}
