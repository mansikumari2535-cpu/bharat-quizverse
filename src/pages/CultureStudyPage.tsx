import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HeritageVisual } from '../components/HeritageVisual';
import { SeoHead } from '../components/SeoHead';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { CULTURE_STUDY_MODULES } from '../data/cultureStudy';
import { UI_COPY, t } from '../data/translations';
import type { DifficultyLevel, Lang, QuizLevelFilter } from '../types/bharat';
import { buildPath } from '../utils/routing';
import { LEVEL_ACCENTS } from '../utils/themeColors';

const CULTURE_STUDIED_KEY = 'bharat_culture_studied_v1';

function loadStudiedModuleIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CULTURE_STUDIED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

interface CultureStudyPageProps {
  lang: Lang;
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function CultureStudyPage({ lang, currentPath, onNavigate }: CultureStudyPageProps) {
  const [selectedLevel, setSelectedLevel] = useState<QuizLevelFilter>('all');
  const [studiedIds, setStudiedIds] = useState<string[]>(() => loadStudiedModuleIds());
  const [openInsightIds, setOpenInsightIds] = useState<Record<string, boolean>>({});
  const [revealedAnswerIds, setRevealedAnswerIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(CULTURE_STUDIED_KEY, JSON.stringify(studiedIds));
    } catch {
      // Ignore storage quota / private mode restrictions
    }
  }, [studiedIds]);

  const filteredModules = useMemo(() => {
    if (selectedLevel === 'all') return CULTURE_STUDY_MODULES;
    return CULTURE_STUDY_MODULES.filter((mod) => mod.level === selectedLevel);
  }, [selectedLevel]);

  const studiedSet = useMemo(() => new Set(studiedIds), [studiedIds]);
  const studiedCount = studiedIds.filter((id) =>
    CULTURE_STUDY_MODULES.some((m) => m.id === id),
  ).length;
  const totalModules = CULTURE_STUDY_MODULES.length;
  const progressPct = Math.round((studiedCount / totalModules) * 100);

  const toggleStudied = (id: string) => {
    setStudiedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleInsight = (id: string) => {
    setOpenInsightIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAnswer = (id: string) => {
    setRevealedAnswerIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allVisibleExpanded =
    filteredModules.length > 0 && filteredModules.every((m) => Boolean(openInsightIds[m.id]));

  const toggleExpandAllVisible = () => {
    setOpenInsightIds((prev) => {
      const next = { ...prev };
      for (const mod of filteredModules) {
        next[mod.id] = !allVisibleExpanded;
      }
      return next;
    });
  };

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const levelOptions: Array<{ id: QuizLevelFilter; label: string }> = [
    { id: 'all', label: t(UI_COPY.levels.all, lang) },
    { id: 'beginner', label: t(UI_COPY.levels.beginner, lang) },
    { id: 'intermediate', label: t(UI_COPY.levels.intermediate, lang) },
    { id: 'advanced', label: t(UI_COPY.levels.advanced, lang) },
  ];

  const seoTitle =
    lang === 'hi'
      ? 'भारतीय संस्कृति अध्ययन गाइड (Study Guide) | Bharat QuizVerse'
      : 'Indian Culture Study Guide & Notes | Bharat QuizVerse';
  const seoDesc =
    lang === 'hi'
      ? t(UI_COPY.cultureStudy.subtitle, lang)
      : 'Study India’s classical dances, music lineages, GI-tagged handlooms, temple architecture, tribal arts, and heritage across three levels.';
  const cultureSchema = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: t(UI_COPY.cultureStudy.title, lang),
    description: seoDesc,
    inLanguage: lang,
    url: `https://bharat-quizverse.vercel.app${buildPath('/culture-study', lang)}`,
    educationalLevel: 'Beginner to Advanced',
    learningResourceType: 'Interactive Study Guide',
    provider: {
      '@type': 'Organization',
      name: 'Bharat QuizVerse',
      url: 'https://bharat-quizverse.vercel.app/',
    },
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
            ? 'भारतीय संस्कृति, शास्त्रीय नृत्य, हिंदुस्तानी संगीत, कर्नाटक संगीत, लोक कला, यूनेस्को विरासत'
            : 'Indian culture study, classical dances of India, Hindustani music, Carnatic music, GI handlooms, UNESCO heritage India'
        }
        breadcrumbs={[
          { name: t(UI_COPY.nav.knowledge, lang), path: buildPath('/knowledge', lang) },
          { name: t(UI_COPY.nav.cultureStudy, lang), path: buildPath('/culture-study', lang) },
        ]}
        schema={cultureSchema}
      />
      <Breadcrumbs
        lang={lang}
        items={[
          { label: t(UI_COPY.nav.knowledge, lang), to: buildPath('/knowledge', lang) },
          { label: t(UI_COPY.nav.cultureStudy, lang) },
        ]}
        onNavigate={onNavigate}
      />

      {/* Vibrant Culture Study Header */}
      <section className="card-3d-elevated overflow-hidden rounded-2xl border border-fuchsia-300/60 bg-gradient-to-r from-[#1E1B4B] via-[#7E22CE] via-[#BE185D] to-[#EA580C] p-6 text-white sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-amber-300">
              {t(UI_COPY.cultureStudy.kicker, lang)}
            </p>
            <h1
              className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(UI_COPY.cultureStudy.title, lang)}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-100 sm:text-base">
              {t(UI_COPY.cultureStudy.subtitle, lang)}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={buildPath('/quiz/indian-culture', lang)}
                onClick={(e) => handleNav(e, buildPath('/quiz/indian-culture', lang))}
                className="btn-3d-saffron inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
              >
                <span>{t(UI_COPY.cultureStudy.playCultureQuiz, lang)}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={buildPath('/knowledge', lang)}
                onClick={(e) => handleNav(e, buildPath('/knowledge', lang))}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>{t(UI_COPY.cultureStudy.backToKnowledgeHub, lang)}</span>
              </a>
            </div>
          </div>

          {/* Local Study Progress Box */}
          <div className="w-full shrink-0 rounded-xl border border-white/20 bg-white/10 p-5 backdrop-blur-xs lg:w-72">
            <div className="flex items-center justify-between text-xs font-semibold text-amber-200">
              <span>{t(UI_COPY.cultureStudy.progressHeading, lang)}</span>
              <span className="tabular-nums">{progressPct}%</span>
            </div>
            <div className="mt-2 text-2xl font-bold tabular-nums">
              {studiedCount} / {totalModules}{' '}
              <span className="text-sm font-medium text-white/85">
                {t(UI_COPY.cultureStudy.modulesStudied, lang)}
              </span>
            </div>
            <div
              role="progressbar"
              aria-label={t(UI_COPY.cultureStudy.progressHeading, lang)}
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/20"
            >
              <div
                className="h-full bg-gradient-to-r from-[#F97316] via-[#FACC15] to-[#14B8A6] transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Study Level Tabs + Expand/Collapse Control */}
      <section aria-label={t(UI_COPY.levels.filterLabel, lang)} className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex flex-wrap items-center gap-2" role="group">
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
                  className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-all ${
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
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleExpandAllVisible}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2347] hover:border-[#D96B12] hover:text-[#D96B12]"
            >
              {allVisibleExpanded
                ? t(UI_COPY.cultureStudy.collapseAll, lang)
                : t(UI_COPY.cultureStudy.expandAll, lang)}
            </button>
            <div className="text-xs font-semibold text-slate-600 tabular-nums">
              {filteredModules.length} {t(UI_COPY.cultureStudy.modulesStudied, lang)}
            </div>
          </div>
        </div>
      </section>

      {/* Culture Study Module Cards */}
      <section className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredModules.map((mod) => {
          const levelAccent = LEVEL_ACCENTS[mod.level];
          const isStudied = studiedSet.has(mod.id);
          const isInsightOpen = Boolean(openInsightIds[mod.id]);
          const isAnswerVisible = Boolean(revealedAnswerIds[mod.id]);
          const articlePath = buildPath(`/knowledge/${mod.relatedArticleSlug}`, lang);

          return (
            <Tilt3DCard key={mod.id} className="h-full rounded-2xl">
              <article
                className={`card-3d-elevated flex h-full flex-col overflow-hidden rounded-2xl border ${levelAccent.surface}`}
              >
                <div className={`h-2 w-full bg-gradient-to-r ${levelAccent.bar}`} />
                <HeritageVisual
                  image={mod.image}
                  alt={t(mod.imageAlt, lang)}
                  motif="gk-dance"
                  caption={t(mod.region, lang)}
                  aspectClass="aspect-[4/3]"
                />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className={`font-bold ${levelAccent.text}`}>
                      {t(UI_COPY.levels.short[mod.level], lang)}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className="font-medium text-slate-600">{t(mod.region, lang)}</span>
                  </div>

                  <h2
                    className="mt-2 text-lg font-bold leading-snug text-[#0F2347]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {t(mod.title, lang)}
                  </h2>

                  {mod.stateFocus ? (
                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D96B12]" aria-hidden="true" />
                      <span>{t(mod.stateFocus, lang)}</span>
                    </div>
                  ) : null}

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {t(mod.summary, lang)}
                  </p>

                  {/* Detailed Lesson Notes, Cultural Vocabulary & Self-Check Drawer */}
                  <div className="mt-4 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => toggleInsight(mod.id)}
                      aria-expanded={isInsightOpen}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2347] hover:text-[#D96B12]"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#D96B12]" aria-hidden="true" />
                      <span>
                        {isInsightOpen
                          ? t(UI_COPY.cultureStudy.hideInsight, lang)
                          : t(UI_COPY.cultureStudy.showInsight, lang)}
                      </span>
                    </button>

                    {isInsightOpen ? (
                      <div
                        className={`mt-3 space-y-3 rounded-xl border p-3.5 text-xs ${levelAccent.surface}`}
                      >
                        {/* Detailed Study Notes */}
                        <div>
                          <div className="font-bold text-[#0F2347]">
                            {t(UI_COPY.cultureStudy.detailedNotesLabel, lang)}
                          </div>
                          <ul className="mt-1.5 space-y-1.5 text-slate-700">
                            {mod.detailedNotes[lang].map((note, nIdx) => (
                              <li key={nIdx} className="flex items-start gap-2 leading-relaxed">
                                <span
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D96B12]"
                                  aria-hidden="true"
                                />
                                <span>{note}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Key Cultural Terms */}
                        {mod.keyTerms.length > 0 ? (
                          <div className="border-t border-slate-200/70 pt-2.5">
                            <div className="font-bold text-[#0F2347]">
                              {t(UI_COPY.cultureStudy.keyTermsLabel, lang)}
                            </div>
                            <dl className="mt-1.5 space-y-1.5">
                              {mod.keyTerms.map((kt, kIdx) => (
                                <div key={kIdx} className="rounded-lg bg-white/80 p-2">
                                  <dt className="font-bold text-[#0F2347]">{t(kt.term, lang)}</dt>
                                  <dd className="mt-0.5 text-slate-600 leading-relaxed">
                                    {t(kt.meaning, lang)}
                                  </dd>
                                </div>
                              ))}
                            </dl>
                          </div>
                        ) : null}

                        {/* Deep Cultural Insight */}
                        <div className="border-t border-slate-200/70 pt-2.5">
                          <div className="font-bold text-[#0F2347]">
                            {t(UI_COPY.cultureStudy.deepInsightLabel, lang)}
                          </div>
                          <p className="mt-1 leading-relaxed text-slate-700">
                            {t(mod.deepInsight, lang)}
                          </p>
                        </div>

                        {/* Self-Check */}
                        <div className="border-t border-slate-200/70 pt-2.5">
                          <p className="font-semibold text-[#0F2347]">
                            {t(mod.recallPrompt, lang)}
                          </p>
                          <button
                            type="button"
                            onClick={() => toggleAnswer(mod.id)}
                            className="mt-2 inline-flex items-center gap-1 font-bold text-[#D96B12] hover:underline"
                          >
                            {isAnswerVisible ? (
                              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>
                              {isAnswerVisible
                                ? t(UI_COPY.cultureStudy.hideAnswer, lang)
                                : t(UI_COPY.cultureStudy.revealAnswer, lang)}
                            </span>
                          </button>
                          {isAnswerVisible ? (
                            <p className="mt-1.5 rounded-lg bg-white/90 p-2.5 font-medium text-emerald-900">
                              {t(mod.recallAnswer, lang)}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    ) : null}
                  </div>

                  {/* Card Actions */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => toggleStudied(mod.id)}
                      aria-pressed={isStudied}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        isStudied
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-300 bg-[#FAFAF8] text-[#0F2347] hover:border-emerald-600 hover:text-emerald-700'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {isStudied
                          ? t(UI_COPY.cultureStudy.studiedLabel, lang)
                          : t(UI_COPY.cultureStudy.markStudied, lang)}
                      </span>
                    </button>

                    <a
                      href={articlePath}
                      onClick={(e) => handleNav(e, articlePath)}
                      className="text-xs font-semibold text-[#0F2347] hover:text-[#D96B12] hover:underline"
                    >
                      {t(UI_COPY.home.readArticle, lang)}
                    </a>
                  </div>
                </div>
              </article>
            </Tilt3DCard>
          );
        })}
      </section>
    </div>
  );
}
