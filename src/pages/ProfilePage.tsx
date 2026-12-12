import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Flame,
  RotateCcw,
  Sparkles,
  Trash2,
  Trophy,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { CULTURE_STUDY_MODULES } from '../data/cultureStudy';
import { QUIZ_MODES } from '../data/quizzes';
import { UI_COPY, t } from '../data/translations';
import type { Lang, UserProgressState } from '../types/bharat';
import { getLocalDateKey } from '../utils/quizEngine';
import { buildPath } from '../utils/routing';
import { LEVEL_ACCENTS, MODE_PALETTES } from '../utils/themeColors';
import {
  clearUserProgress,
  getDisplayStreak,
  loadUserProgress,
} from '../utils/userProgress';

const CULTURE_STUDIED_KEY = 'bharat_culture_studied_v1';

function loadStudiedCultureIds(): string[] {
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

interface ProfilePageProps {
  lang: Lang;
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function ProfilePage({ lang, currentPath, onNavigate }: ProfilePageProps) {
  const [progress, setProgress] = useState<UserProgressState>(() => loadUserProgress());
  const [studiedCultureIds] = useState<string[]>(() => loadStudiedCultureIds());
  const [confirmReset, setConfirmReset] = useState(false);

  const dateKey = getLocalDateKey();
  const streakInfo = getDisplayStreak(progress, dateKey);

  const cultureSummary = useMemo(() => {
    const studiedSet = new Set(studiedCultureIds);
    const total = CULTURE_STUDY_MODULES.length;
    const done = CULTURE_STUDY_MODULES.filter((m) => studiedSet.has(m.id)).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    const byLevel = (['beginner', 'intermediate', 'advanced'] as const).map((lvl) => {
      const levelMods = CULTURE_STUDY_MODULES.filter((m) => m.level === lvl);
      const levelDone = levelMods.filter((m) => studiedSet.has(m.id)).length;
      return { level: lvl, done: levelDone, total: levelMods.length };
    });
    return { done, total, pct, byLevel };
  }, [studiedCultureIds]);

  const overallAccuracy =
    progress.totalQuestionsAnswered > 0
      ? Math.round((progress.totalCorrectAnswers / progress.totalQuestionsAnswered) * 100)
      : 0;

  const title =
    lang === 'hi'
      ? 'मेरी प्रगति और दैनिक स्ट्रीक – भारत क्विज़वर्स'
      : 'My Quiz Progress & Daily Streaks – Bharat QuizVerse';
  const desc = t(UI_COPY.progress.pageSubtitle, lang);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleConfirmClear = () => {
    const empty = clearUserProgress();
    setProgress(empty);
    setConfirmReset(false);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead title={title} description={desc} lang={lang} pathname={currentPath} />
      <Breadcrumbs
        lang={lang}
        items={[{ label: t(UI_COPY.nav.progress, lang) }]}
        onNavigate={onNavigate}
      />

      {/* Colorful Streak Hero */}
      <section className="card-3d-elevated overflow-hidden rounded-2xl border border-indigo-200 bg-gradient-to-r from-[#0F2347] via-[#1E3A8A] to-[#B45309] p-6 text-white sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-300">
              <Flame className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_COPY.home.dailyKicker, lang)}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{dateKey}</span>
            </div>
            <h1
              className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(UI_COPY.progress.pageTitle, lang)}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">{desc}</p>
          </div>

          <div className="shrink-0">
            <a
              href={buildPath('/quiz/daily', lang)}
              onClick={(e) => handleNav(e, buildPath('/quiz/daily', lang))}
              className="btn-3d-saffron inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white whitespace-nowrap"
            >
              <span>
                {streakInfo.completedToday
                  ? t(UI_COPY.home.completedToday, lang)
                  : t(UI_COPY.home.startDaily, lang)}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* KPI Metrics Strip */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-white/15 bg-white/10 p-4">
            <div className="flex items-center gap-1.5 text-xs text-amber-200">
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.progress.currentStreak, lang)}</span>
            </div>
            <div className="mt-1 text-2xl font-bold tabular-nums">
              {streakInfo.activeStreak}{' '}
              {streakInfo.activeStreak === 1
                ? t(UI_COPY.progress.oneDayUnit, lang)
                : t(UI_COPY.progress.dayUnit, lang)}
            </div>
          </div>

          <div className="rounded-xl border border-white/15 bg-white/10 p-4">
            <div className="flex items-center gap-1.5 text-xs text-amber-200">
              <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.progress.longestStreak, lang)}</span>
            </div>
            <div className="mt-1 text-2xl font-bold tabular-nums">
              {streakInfo.longestStreak} {t(UI_COPY.progress.dayUnit, lang)}
            </div>
          </div>

          <div className="rounded-xl border border-white/15 bg-white/10 p-4">
            <div className="flex items-center gap-1.5 text-xs text-amber-200">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.progress.completedQuizzes, lang)}</span>
            </div>
            <div className="mt-1 text-2xl font-bold tabular-nums">
              {progress.totalQuizzesCompleted}
            </div>
          </div>

          <div className="rounded-xl border border-white/15 bg-white/10 p-4">
            <div className="flex items-center gap-1.5 text-xs text-amber-200">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.progress.overallAccuracy, lang)}</span>
            </div>
            <div className="mt-1 text-2xl font-bold tabular-nums">{overallAccuracy}%</div>
          </div>
        </div>
      </section>

      {/* Indian Culture Study Studio Mastery Card */}
      <section
        aria-labelledby="culture-mastery-heading"
        className="mt-8 rounded-2xl border border-violet-200 bg-gradient-to-r from-[#F5F3FF] via-white to-[#FFF7ED] p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6D28D9]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.nav.cultureStudy, lang)}</span>
            </div>
            <h2
              id="culture-mastery-heading"
              className="mt-1 text-xl font-bold text-[#0F2347]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(UI_COPY.progress.cultureProgressTitle, lang)}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right tabular-nums">
              <div className="text-xl font-bold text-[#0F2347]">
                {cultureSummary.done} / {cultureSummary.total}
              </div>
              <div className="text-xs text-slate-500">
                {cultureSummary.pct}% {t(UI_COPY.cultureStudy.modulesStudied, lang)}
              </div>
            </div>
            <a
              href={buildPath('/culture-study', lang)}
              onClick={(e) => handleNav(e, buildPath('/culture-study', lang))}
              className="btn-3d-navy inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white whitespace-nowrap"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.knowledge.cultureStudioBtn, lang)}</span>
            </a>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {cultureSummary.byLevel.map((item) => {
            const accent = LEVEL_ACCENTS[item.level];
            return (
              <div
                key={item.level}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs"
              >
                <span className={`font-bold ${accent.text}`}>
                  {t(UI_COPY.levels[item.level], lang)}
                </span>
                <span className="font-bold text-[#0F2347] tabular-nums">
                  {item.done} / {item.total}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {progress.totalQuizzesCompleted === 0 ? (
        <section className="mt-8 rounded-2xl border border-amber-200 bg-gradient-to-br from-[#FFF7ED] via-white to-[#EEF2FF] p-8 text-center">
          <Trophy className="mx-auto h-10 w-10 text-[#D96B12]" aria-hidden="true" />
          <h2
            className="mt-3 text-xl font-bold text-[#0F2347]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t(UI_COPY.progress.emptyTitle, lang)}
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-600">
            {t(UI_COPY.progress.emptyDesc, lang)}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={buildPath('/quiz/daily', lang)}
              onClick={(e) => handleNav(e, buildPath('/quiz/daily', lang))}
              className="btn-3d-saffron inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
            >
              <span>{t(UI_COPY.home.startDaily, lang)}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={buildPath('/quiz', lang)}
              onClick={(e) => handleNav(e, buildPath('/quiz', lang))}
              className="btn-3d-navy inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
            >
              <span>{t(UI_COPY.quiz.allQuizzes, lang)}</span>
            </a>
          </div>
        </section>
      ) : (
        <>
          {/* Performance by Quiz Arena */}
          <section aria-labelledby="arena-breakdown-heading" className="mt-10">
            <h2
              id="arena-breakdown-heading"
              className="text-xl font-bold text-[#0F2347] sm:text-2xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(UI_COPY.progress.modeBreakdownTitle, lang)}
            </h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {QUIZ_MODES.map((mode) => {
                const palette = MODE_PALETTES[mode.id];
                const stat = progress.modeStats[mode.id];
                const path = buildPath(`/quiz/${mode.id}`, lang);

                return (
                  <Tilt3DCard key={mode.id} className="h-full rounded-2xl">
                    <article
                      className={`card-3d-elevated flex h-full flex-col justify-between overflow-hidden rounded-2xl border ${palette.border} ${palette.softBg}`}
                    >
                      <div className={`h-1.5 w-full bg-gradient-to-r ${palette.barGradient}`} />
                      <div className="flex flex-1 flex-col p-5">
                        <div className={`text-xs font-bold ${palette.accentText}`}>
                          {t(mode.shortTitle, lang)}
                        </div>
                        <h3 className="mt-1 text-lg font-bold text-[#0F2347]">
                          {t(mode.title, lang)}
                        </h3>

                        {stat ? (
                          <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-slate-200/80 bg-white p-3.5 text-xs">
                            <div>
                              <div className="text-slate-500">
                                {t(UI_COPY.progress.bestScoreLabel, lang)}
                              </div>
                              <div className="mt-0.5 text-base font-bold text-[#0F2347] tabular-nums">
                                {stat.bestScore}/{stat.bestTotal} ({stat.bestPercentage}%)
                              </div>
                            </div>
                            <div>
                              <div className="text-slate-500">
                                {t(UI_COPY.progress.attemptsLabel, lang)}
                              </div>
                              <div className="mt-0.5 text-base font-bold text-[#0F2347] tabular-nums">
                                {stat.attempts}
                              </div>
                            </div>
                          </div>
                        ) : (
                          <p className="mt-4 text-xs text-slate-500">
                            {t(UI_COPY.progress.noAttemptsYet, lang)}
                          </p>
                        )}

                        <div className="mt-5">
                          <a
                            href={path}
                            onClick={(e) => handleNav(e, path)}
                            className={`${palette.buttonClass} inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold`}
                          >
                            <span>
                              {stat
                                ? t(UI_COPY.quiz.playAgain, lang)
                                : t(UI_COPY.home.playQuiz, lang)}
                            </span>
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

          {/* Recent Quiz Activity */}
          {progress.recentHistory.length > 0 ? (
            <section aria-labelledby="recent-activity-heading" className="mt-10">
              <h2
                id="recent-activity-heading"
                className="text-xl font-bold text-[#0F2347] sm:text-2xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {t(UI_COPY.progress.recentHistoryTitle, lang)}
              </h2>
              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
                <ul className="divide-y divide-slate-200">
                  {progress.recentHistory.slice(0, 8).map((entry) => {
                    const modeInfo = QUIZ_MODES.find((m) => m.id === entry.mode);
                    const palette = MODE_PALETTES[entry.mode];
                    return (
                      <li
                        key={entry.id}
                        className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-sm"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-r ${palette.barGradient}`}
                            aria-hidden="true"
                          />
                          <div>
                            <div className="font-semibold text-[#0F2347]">
                              {modeInfo ? t(modeInfo.title, lang) : entry.mode}
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-slate-500 tabular-nums">
                              <Calendar className="h-3 w-3" aria-hidden="true" />
                              <span>{entry.dateKey}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right font-bold text-[#0F2347] tabular-nums">
                          {entry.correctCount}/{entry.totalQuestions}{' '}
                          <span className={`ml-1 text-xs ${palette.accentText}`}>
                            ({entry.percentage}%)
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </section>
          ) : null}

          {/* Reset Local Progress (Inline confirmation, no window.confirm) */}
          <section className="mt-10 rounded-2xl border border-slate-200 bg-[#FAFAF8] p-5 sm:p-6">
            {!confirmReset ? (
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-600">{t(UI_COPY.progress.emptyDesc, lang)}</p>
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-red-300 bg-white px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(UI_COPY.progress.resetProgress, lang)}</span>
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm font-semibold text-red-900">
                  {t(UI_COPY.progress.resetConfirmPrompt, lang)}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleConfirmClear}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t(UI_COPY.progress.confirmReset, lang)}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    {t(UI_COPY.progress.cancelReset, lang)}
                  </button>
                </div>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
