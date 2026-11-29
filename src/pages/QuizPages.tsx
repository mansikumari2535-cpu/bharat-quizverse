import { ArrowRight } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HeritageVisual } from '../components/HeritageVisual';
import { QuizRunner } from '../components/QuizRunner';
import { SeoHead } from '../components/SeoHead';
import { QUIZ_MODES } from '../data/quizzes';
import { UI_COPY, t } from '../data/translations';
import type { Lang } from '../types/bharat';
import { isValidQuizMode } from '../utils/quizEngine';
import { buildPath } from '../utils/routing';

interface QuizHubPageProps {
  lang: Lang;
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function QuizHubPage({ lang, currentPath, onNavigate }: QuizHubPageProps) {
  const title =
    lang === 'hi'
      ? 'सभी भारतीय क्विज़ – दैनिक चैलेंज, राज्य, स्मारक और व्यंजन | भारत क्विज़वर्स'
      : 'All India Quizzes – Daily Challenge, States, Monuments & Food | Bharat QuizVerse';
  const desc =
    lang === 'hi'
      ? 'भारत के सामान्य ज्ञान, राज्यों, प्रसिद्ध स्मारकों और क्षेत्रीय भोजन पर इंटरैक्टिव द्विभाषी क्विज़ खेलें।'
      : 'Play interactive bilingual quizzes on India GK, Guess the State, Guess the Monument, Indian Food, and Daily India Challenges.';

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead title={title} description={desc} lang={lang} pathname={currentPath} />
      <Breadcrumbs
        lang={lang}
        items={[{ label: t(UI_COPY.nav.quizzes, lang) }]}
        onNavigate={onNavigate}
      />

      <div className="max-w-2xl">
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

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {QUIZ_MODES.map((mode) => {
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
                <h2 className="text-lg font-bold text-[#0F2347]">{t(mode.title, lang)}</h2>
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
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0F2347] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#D96B12]"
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

      <AdSlot lang={lang} variant="leaderboard" slotName="quiz-hub-bottom" />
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
  if (!isValidQuizMode(modeSlug)) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <SeoHead
          title={`${t(UI_COPY.quiz.notFoundTitle, lang)} | ${t(UI_COPY.brandName, lang)}`}
          description={t(UI_COPY.quiz.notFoundDesc, lang)}
          lang={lang}
          pathname={currentPath}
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

  const meta = QUIZ_MODES.find((m) => m.id === modeSlug)!;
  const quizSchema = {
    '@context': 'https://schema.org',
    '@type': 'Quiz',
    name: t(meta.title, lang),
    description: t(meta.seoDescription, lang),
    inLanguage: lang,
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title={t(meta.seoTitle, lang)}
        description={t(meta.seoDescription, lang)}
        lang={lang}
        pathname={currentPath}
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

      <div className="mb-6">
        <h1
          className="text-3xl font-bold tracking-tight text-[#0F2347] sm:text-4xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {t(meta.title, lang)}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {t(meta.description, lang)}
        </p>
      </div>

      {/* Key resets QuizRunner cleanly when switching quiz modes */}
      <QuizRunner key={`${modeSlug}-${lang}`} mode={modeSlug} lang={lang} onNavigate={onNavigate} />

      <AdSlot lang={lang} variant="leaderboard" slotName={`quiz-${modeSlug}-bottom`} />
    </div>
  );
}
