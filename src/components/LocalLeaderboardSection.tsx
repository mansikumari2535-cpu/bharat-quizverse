import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Crown,
  Flame,
  Globe,
  History,
  Medal,
  RotateCcw,
  Trash2,
  Trophy,
} from 'lucide-react';
import { QUIZ_MODES } from '../data/quizzes';
import { UI_COPY, t } from '../data/translations';
import type { Lang, QuizMode, UserProgressState } from '../types/bharat';
import { openGlobalLeaderboard } from '../utils/leaderboard';
import {
  clearLocalLeaderboard,
  computePersonalBestSummary,
  getNextStreakMilestone,
  loadLocalLeaderboard,
  MAX_LOCAL_LEADERBOARD_ENTRIES,
  subscribeToLocalLeaderboard,
  type LocalScoreEntry,
} from '../utils/localLeaderboard';
import { getLocalDateKey } from '../utils/quizEngine';
import { buildPath } from '../utils/routing';
import { MODE_PALETTES } from '../utils/themeColors';
import {
  getDisplayStreak,
  getRecentStreakDays,
  loadUserProgress,
  subscribeToUserProgress,
} from '../utils/userProgress';

interface LocalLeaderboardSectionProps {
  lang: Lang;
  onNavigate: (path: string) => void;
  id?: string;
  compact?: boolean;
}

type LocalTabKey = 'leaderboard' | 'history';

function getRankBadgeClass(rank: number): string {
  if (rank === 1) return 'bg-gradient-to-br from-amber-400 to-yellow-500 text-amber-950 shadow-sm';
  if (rank === 2) return 'bg-gradient-to-br from-slate-200 to-slate-300 text-slate-800 shadow-sm';
  if (rank === 3) return 'bg-gradient-to-br from-amber-600 to-orange-700 text-white shadow-sm';
  return 'bg-slate-100 text-slate-700 border border-slate-200';
}

export function LocalLeaderboardSection({
  lang,
  onNavigate,
  id = 'local-leaderboard',
  compact = false,
}: LocalLeaderboardSectionProps) {
  const [entries, setEntries] = useState<LocalScoreEntry[]>(() => loadLocalLeaderboard());
  const [progress, setProgress] = useState<UserProgressState>(() => loadUserProgress());
  const [highlightId, setHighlightId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<LocalTabKey>('leaderboard');
  const [modeFilter, setModeFilter] = useState<'all' | QuizMode>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const todayKey = getLocalDateKey();

  useEffect(() => {
    const unsubLb = subscribeToLocalLeaderboard((newHighlightId) => {
      setEntries(loadLocalLeaderboard());
      if (newHighlightId) {
        setHighlightId(newHighlightId);
        setActiveTab('leaderboard');
      }
    });
    const unsubProgress = subscribeToUserProgress(() => {
      setProgress(loadUserProgress());
    });
    return () => {
      unsubLb();
      unsubProgress();
    };
  }, []);

  const streakInfo = useMemo(
    () => getDisplayStreak(progress, todayKey),
    [progress, todayKey],
  );
  const streakDays = useMemo(
    () => getRecentStreakDays(progress, todayKey, compact ? 7 : 14),
    [progress, todayKey, compact],
  );
  const nextMilestone = useMemo(
    () => getNextStreakMilestone(streakInfo.activeStreak),
    [streakInfo.activeStreak],
  );
  const bestSummary = useMemo(
    () => computePersonalBestSummary(progress, entries),
    [progress, entries],
  );

  const visibleEntries = useMemo(() => {
    const filtered =
      modeFilter === 'all' ? entries : entries.filter((item) => item.mode === modeFilter);
    return filtered.slice(0, MAX_LOCAL_LEADERBOARD_ENTRIES);
  }, [entries, modeFilter]);

  const visibleHistory = useMemo(() => {
    const filtered =
      modeFilter === 'all'
        ? progress.recentHistory
        : progress.recentHistory.filter((item) => item.mode === modeFilter);
    return compact ? filtered.slice(0, 8) : filtered.slice(0, 25);
  }, [progress.recentHistory, modeFilter, compact]);

  const handleClear = () => {
    clearLocalLeaderboard();
    setEntries([]);
    setHighlightId(null);
    setConfirmClear(false);
  };

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const overallBestMode = bestSummary.overallBest
    ? QUIZ_MODES.find((m) => m.id === bestSummary.overallBest?.mode)
    : undefined;

  const streakUnit =
    streakInfo.activeStreak === 1
      ? t(UI_COPY.progress.oneDayUnit, lang)
      : t(UI_COPY.progress.dayUnit, lang);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-24 rounded-2xl border border-amber-200/90 bg-gradient-to-br from-[#FFFDF9] via-white to-[#FFF7ED]/70 shadow-xs ${
        compact ? 'p-5 sm:p-6' : 'p-5 sm:p-7'
      }`}
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D96B12]">
            <Trophy className="h-4 w-4" aria-hidden="true" />
            <span>
              {lang === 'hi'
                ? 'स्थानीय लीडरबोर्ड और स्ट्रीक ट्रैकर'
                : 'Local Leaderboard & Streak Tracker'}
            </span>
          </div>
          <h2
            id={`${id}-heading`}
            className="mt-1 text-xl font-bold text-[#0F2347] sm:text-2xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {lang === 'hi'
              ? 'शीर्ष 10 स्कोर, पिछले प्रयास और दैनिक स्ट्रीक'
              : 'Top 10 Scores, Past Runs & Daily Streak'}
          </h2>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            {lang === 'hi'
              ? 'बिना किसी लॉगिन या डेटाबेस के आपके सभी स्कोर, व्यक्तिगत सर्वश्रेष्ठ और दैनिक स्ट्रीक इसी ब्राउज़र में सुरक्षित रहते हैं।'
              : 'Saved privately in your browser — track your personal best, consecutive Daily Challenge days, and past scores with no account needed.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label={lang === 'hi' ? 'क्विज़ श्रेणी फ़िल्टर' : 'Filter by quiz mode'}
            value={modeFilter}
            onChange={(e) => setModeFilter(e.target.value as 'all' | QuizMode)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2347] focus:border-[#D96B12] focus:outline-none"
          >
            <option value="all">{lang === 'hi' ? 'सभी क्विज़ मोड' : 'All Quiz Modes'}</option>
            {QUIZ_MODES.map((m) => (
              <option key={m.id} value={m.id}>
                {t(m.shortTitle, lang)}
              </option>
            ))}
          </select>

          <button
            type="button"
            data-sound="custom"
            onClick={() => openGlobalLeaderboard('score')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-900 hover:bg-indigo-100"
          >
            <Globe className="h-3.5 w-3.5 text-indigo-700" aria-hidden="true" />
            <span>{lang === 'hi' ? 'ग्लोबल' : 'Global'}</span>
          </button>
        </div>
      </div>

      {/* Personal Best Score Card + Consecutive Daily Challenge Streak Card */}
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {/* Personal Best Score Card */}
        <article
          aria-labelledby={`${id}-personal-best-title`}
          className="flex flex-col justify-between rounded-2xl border border-amber-300/80 bg-gradient-to-br from-[#FFFBEB] via-white to-[#FFEDD5]/75 p-4 shadow-xs sm:p-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-[#B45309]">
                <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                <span id={`${id}-personal-best-title`}>
                  {lang === 'hi' ? 'व्यक्तिगत सर्वश्रेष्ठ स्कोर' : 'Personal Best Score'}
                </span>
              </div>

              {bestSummary.overallBest ? (
                <>
                  <div className="mt-2 flex flex-wrap items-baseline gap-2 tabular-nums">
                    <span className="text-3xl font-extrabold text-[#0F2347]">
                      {bestSummary.overallBest.percentage}%
                    </span>
                    <span className="text-sm font-bold text-[#D96B12]">
                      {bestSummary.overallBest.score}/{bestSummary.overallBest.total}
                    </span>
                    {bestSummary.overallBest.initials ? (
                      <span className="rounded-md bg-[#0F2347] px-1.5 py-0.5 text-[10px] font-extrabold tracking-widest text-white">
                        {bestSummary.overallBest.initials}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600">
                    {overallBestMode ? t(overallBestMode.title, lang) : bestSummary.overallBest.mode}
                    {bestSummary.overallBest.dateKey ? (
                      <span className="ml-1.5 text-slate-500 tabular-nums">
                        · {bestSummary.overallBest.dateKey}
                      </span>
                    ) : null}
                  </p>
                </>
              ) : (
                <>
                  <div className="mt-2 text-2xl font-bold text-[#0F2347]">—</div>
                  <p className="mt-1 text-xs text-slate-600">
                    {lang === 'hi'
                      ? 'अपना पहला व्यक्तिगत रिकॉर्ड बनाने के लिए कोई भी क्विज़ खेलें।'
                      : 'Complete any quiz to lock in your first personal best score.'}
                  </p>
                </>
              )}
            </div>

            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-sm">
              <Trophy className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-amber-200/80 pt-3 text-xs">
            <span className="text-slate-600 tabular-nums">
              {bestSummary.dailyBest ? (
                <>
                  {lang === 'hi' ? 'दैनिक सर्वश्रेष्ठ:' : 'Daily Best:'}{' '}
                  <strong className="text-[#0F2347]">
                    {bestSummary.dailyBest.score}/{bestSummary.dailyBest.total} (
                    {bestSummary.dailyBest.percentage}%)
                  </strong>
                </>
              ) : (
                <>
                  {lang === 'hi' ? 'कुल खेले गए क्विज़:' : 'Total Runs:'}{' '}
                  <strong className="text-[#0F2347]">{progress.totalQuizzesCompleted}</strong>
                </>
              )}
            </span>

            <a
              href={buildPath(
                bestSummary.overallBest ? `/quiz/${bestSummary.overallBest.mode}` : '/quiz',
                lang,
              )}
              onClick={(e) =>
                handleNav(
                  e,
                  buildPath(
                    bestSummary.overallBest ? `/quiz/${bestSummary.overallBest.mode}` : '/quiz',
                    lang,
                  ),
                )
              }
              className="inline-flex items-center gap-1 font-bold text-[#B45309] hover:underline"
            >
              <span>
                {bestSummary.overallBest
                  ? lang === 'hi'
                    ? 'रिकॉर्ड तोड़ें'
                    : 'Beat Your Best'
                  : lang === 'hi'
                    ? 'क्विज़ शुरू करें'
                    : 'Play a Quiz'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </article>

        {/* Daily Challenge Consecutive Streak Card */}
        <article
          aria-labelledby={`${id}-streak-card-title`}
          className="flex flex-col justify-between rounded-2xl border border-rose-200/90 bg-gradient-to-br from-[#FFF1F2]/70 via-white to-[#FFF7ED]/80 p-4 shadow-xs sm:p-5"
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-[#BE123C]">
                  <Flame className="h-3.5 w-3.5 animate-flame-pulse" aria-hidden="true" />
                  <span id={`${id}-streak-card-title`}>
                    {lang === 'hi' ? 'दैनिक चैलेंज स्ट्रीक' : 'Daily Challenge Streak'}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap items-baseline gap-2 tabular-nums">
                  <span className="text-3xl font-extrabold text-[#0F2347]">
                    {streakInfo.activeStreak}
                  </span>
                  <span className="text-sm font-bold text-[#BE123C]">{streakUnit}</span>
                  <span className="text-xs text-slate-500">
                    ({t(UI_COPY.progress.longestStreak, lang)}: {streakInfo.longestStreak})
                  </span>
                </div>
              </div>

              <span
                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-bold ${
                  streakInfo.completedToday
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                    : 'border-amber-300 bg-amber-50 text-amber-900'
                }`}
              >
                {streakInfo.completedToday ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'आज पूर्ण' : 'Done Today'}</span>
                  </>
                ) : (
                  <span>{lang === 'hi' ? 'आज शेष' : 'Play Today'}</span>
                )}
              </span>
            </div>

            {/* Consecutive Day Mini Calendar */}
            <div
              role="list"
              aria-label={
                lang === 'hi'
                  ? `पिछले ${streakDays.length} दिनों की स्ट्रीक`
                  : `Last ${streakDays.length} days streak tracker`
              }
              className={`mt-3 grid gap-1.5 ${compact ? 'grid-cols-7' : 'grid-cols-7 sm:grid-cols-14'}`}
            >
              {streakDays.map((day) => (
                <div
                  key={day.dateKey}
                  role="listitem"
                  title={`${day.dateKey}${day.isCompleted ? ' ✓' : ''}`}
                  className={`flex flex-col items-center justify-center rounded-lg border px-1 py-1.5 text-center ${
                    day.isCompleted
                      ? 'border-amber-400 bg-gradient-to-b from-amber-100 to-orange-100 text-[#9A3412]'
                      : day.isToday
                        ? 'border-dashed border-rose-400 bg-white text-rose-700'
                        : 'border-slate-200 bg-slate-50/70 text-slate-400'
                  }`}
                >
                  <span className="text-[9px] font-semibold">
                    {lang === 'hi' ? day.weekdayHi : day.weekdayEn}
                  </span>
                  <span className="text-[11px] font-bold tabular-nums">{day.dayNumber}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 border-t border-rose-200/70 pt-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span className="font-semibold text-slate-600 tabular-nums">
                {lang === 'hi'
                  ? `अगला लक्ष्य (${nextMilestone.target} दिन): ${nextMilestone.remaining} दिन शेष`
                  : `Next goal (${nextMilestone.target}-day streak): ${nextMilestone.remaining} day${nextMilestone.remaining === 1 ? '' : 's'} left`}
              </span>
              <a
                href={buildPath('/quiz/daily', lang)}
                onClick={(e) => handleNav(e, buildPath('/quiz/daily', lang))}
                className="inline-flex items-center gap-1 font-bold text-[#BE123C] hover:underline"
              >
                <span>
                  {streakInfo.completedToday
                    ? lang === 'hi'
                      ? 'फिर से खेलें'
                      : 'Replay Daily'
                    : lang === 'hi'
                      ? 'दैनिक चैलेंज खेलें'
                      : 'Play Daily'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-rose-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#F97316] to-[#E11D48] transition-all duration-500"
                style={{ width: `${nextMilestone.progressPct}%` }}
              />
            </div>
          </div>
        </article>
      </div>

      {/* View Switcher Tabs: Top 10 Leaderboard vs Past Scores */}
      <div
        role="tablist"
        aria-label={lang === 'hi' ? 'स्थानीय स्कोर दृश्य' : 'Local score views'}
        className="mt-5 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'leaderboard'}
          onClick={() => setActiveTab('leaderboard')}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors ${
            activeTab === 'leaderboard'
              ? 'border-[#0F2347] bg-[#0F2347] text-white'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{lang === 'hi' ? 'शीर्ष 10 लीडरबोर्ड' : 'Top 10 Leaderboard'}</span>
          <span
            className={`rounded-md px-1.5 py-0.5 text-[10px] tabular-nums ${
              activeTab === 'leaderboard'
                ? 'bg-white/20 text-amber-200'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {entries.length}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'history'}
          onClick={() => setActiveTab('history')}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors ${
            activeTab === 'history'
              ? 'border-[#0F2347] bg-[#0F2347] text-white'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          <History className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{lang === 'hi' ? 'पिछले स्कोर' : 'Past Scores'}</span>
          <span
            className={`rounded-md px-1.5 py-0.5 text-[10px] tabular-nums ${
              activeTab === 'history'
                ? 'bg-white/20 text-amber-200'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {progress.recentHistory.length}
          </span>
        </button>
      </div>

      {/* Tab Panel: Top 10 Leaderboard */}
      {activeTab === 'leaderboard' ? (
        <>
          {visibleEntries.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-amber-300/80 bg-white/80 p-6 text-center sm:p-8">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-[#D96B12]">
                <Medal className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-base font-bold text-[#0F2347]">
                {entries.length === 0
                  ? lang === 'hi'
                    ? 'अभी कोई स्कोर सहेजा नहीं गया है'
                    : 'No local scores saved yet'
                  : lang === 'hi'
                    ? 'इस श्रेणी में कोई स्कोर नहीं है'
                    : 'No saved scores for this quiz mode yet'}
              </h3>
              <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-slate-600 sm:text-sm">
                {lang === 'hi'
                  ? 'शीर्ष 10 में अपना नाम दर्ज करने के लिए किसी भी क्विज़ को पूरा करें और परिणाम स्क्रीन पर अपने इनिशियल्स सहेजें।'
                  : 'Complete any Bharat QuizVerse challenge and save your initials on the results screen to claim a spot in the Top 10.'}
              </p>
              <a
                href={buildPath('/quiz', lang)}
                onClick={(e) => handleNav(e, buildPath('/quiz', lang))}
                className="btn-3d-saffron mt-4 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold text-white"
              >
                <span>{lang === 'hi' ? 'क्विज़ खेलें' : 'Start a Quiz'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[460px] border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-[#0F2347]">
                      <th scope="col" className="w-16 px-4 py-3 font-bold">
                        {lang === 'hi' ? 'रैंक' : 'Rank'}
                      </th>
                      <th scope="col" className="px-4 py-3 font-bold">
                        {lang === 'hi' ? 'इनिशियल्स' : 'Initials'}
                      </th>
                      <th scope="col" className="px-4 py-3 font-bold">
                        {lang === 'hi' ? 'क्विज़ श्रेणी' : 'Quiz Mode'}
                      </th>
                      <th scope="col" className="px-4 py-3 text-right font-bold">
                        {lang === 'hi' ? 'स्कोर' : 'Score'}
                      </th>
                      <th scope="col" className="px-4 py-3 text-right font-bold">
                        {lang === 'hi' ? 'तिथि' : 'Date'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {visibleEntries.map((entry, idx) => {
                      const rank = idx + 1;
                      const modeMeta = QUIZ_MODES.find((m) => m.id === entry.mode);
                      const palette = MODE_PALETTES[entry.mode];
                      const isHighlighted = highlightId === entry.id;

                      return (
                        <tr
                          key={entry.id}
                          className={`transition-colors ${
                            isHighlighted
                              ? 'bg-amber-50/90'
                              : rank === 1
                                ? 'bg-amber-50/35'
                                : idx % 2 === 1
                                  ? 'bg-slate-50/50'
                                  : 'bg-white'
                          }`}
                        >
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold tabular-nums ${getRankBadgeClass(
                                rank,
                              )}`}
                            >
                              {rank === 1 ? (
                                <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                rank
                              )}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <span className="inline-flex min-w-[2.75rem] items-center justify-center rounded-lg border border-slate-200 bg-[#0F2347] px-2 py-1 text-xs font-extrabold tracking-widest text-white">
                                {entry.initials}
                              </span>
                              {isHighlighted ? (
                                <span className="rounded-md border border-emerald-300 bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                                  {lang === 'hi' ? 'नया!' : 'New!'}
                                </span>
                              ) : null}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${palette.border} ${palette.softBg} ${palette.accentText}`}
                            >
                              {modeMeta ? t(modeMeta.shortTitle, lang) : entry.mode}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right tabular-nums">
                            <span className="font-bold text-[#0F2347]">
                              {entry.score}/{entry.total}
                            </span>
                            <span className="ml-1.5 text-xs font-semibold text-emerald-700">
                              ({entry.percentage}%)
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right text-xs text-slate-500 tabular-nums">
                            {entry.dateKey}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Footer: Count & Safe Clear Control */}
          {entries.length > 0 ? (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
              <span className="tabular-nums">
                {lang === 'hi'
                  ? `${entries.length} / ${MAX_LOCAL_LEADERBOARD_ENTRIES} शीर्ष स्कोर सहेजे गए`
                  : `Showing ${visibleEntries.length} of ${entries.length} saved score${entries.length === 1 ? '' : 's'} (Top ${MAX_LOCAL_LEADERBOARD_ENTRIES} kept)`}
              </span>

              {!confirmClear ? (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:border-red-300 hover:text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'स्कोर साफ़ करें' : 'Clear Leaderboard'}</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-red-700">
                    {lang === 'hi' ? 'सभी स्थानीय स्कोर हटाएं?' : 'Delete all local scores?'}
                  </span>
                  <button
                    type="button"
                    onClick={handleClear}
                    className="rounded-lg bg-red-600 px-2.5 py-1 text-xs font-bold text-white hover:bg-red-700"
                  >
                    {lang === 'hi' ? 'हटाएं' : 'Confirm'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'रद्द करें' : 'Cancel'}</span>
                  </button>
                </div>
              )}
            </div>
          ) : null}
        </>
      ) : (
        /* Tab Panel: Past Scores (from local quiz history) */
        <>
          {visibleHistory.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white/80 p-6 text-center sm:p-8">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                <History className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-base font-bold text-[#0F2347]">
                {progress.recentHistory.length === 0
                  ? lang === 'hi'
                    ? 'अभी तक कोई पिछला स्कोर नहीं है'
                    : 'No past quiz scores recorded yet'
                  : lang === 'hi'
                    ? 'इस श्रेणी में कोई पिछला प्रयास नहीं मिला'
                    : 'No past runs found for this quiz mode'}
              </h3>
              <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-slate-600 sm:text-sm">
                {lang === 'hi'
                  ? 'आपके द्वारा पूरा किया गया हर क्विज़ यहाँ अपने आप सहेजा जाता है।'
                  : 'Every quiz you complete is saved automatically here in your browser — no sign-in needed.'}
              </p>
              <a
                href={buildPath('/quiz', lang)}
                onClick={(e) => handleNav(e, buildPath('/quiz', lang))}
                className="btn-3d-saffron mt-4 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold text-white"
              >
                <span>{lang === 'hi' ? 'क्विज़ शुरू करें' : 'Play Your First Quiz'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <>
              <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
                <ul className="divide-y divide-slate-100">
                  {visibleHistory.map((item) => {
                    const modeMeta = QUIZ_MODES.find((m) => m.id === item.mode);
                    const palette = MODE_PALETTES[item.mode];
                    const bandStyle =
                      item.band === 'master'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                        : item.band === 'explorer'
                          ? 'border-amber-200 bg-amber-50 text-amber-800'
                          : 'border-slate-200 bg-slate-100 text-slate-700';
                    const bandLabel =
                      item.band === 'master'
                        ? lang === 'hi'
                          ? 'मास्टर'
                          : 'Master'
                        : item.band === 'explorer'
                          ? lang === 'hi'
                            ? 'एक्सप्लोरर'
                            : 'Explorer'
                          : lang === 'hi'
                            ? 'लर्नर'
                            : 'Learner';
                    const replayPath = buildPath(`/quiz/${item.mode}`, lang);

                    return (
                      <li
                        key={item.id}
                        className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs transition-colors hover:bg-slate-50/70 sm:text-sm"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-r ${palette.barGradient}`}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-semibold text-[#0F2347]">
                                {modeMeta ? t(modeMeta.title, lang) : item.mode}
                              </span>
                              <span
                                className={`rounded-md border px-1.5 py-0.5 text-[10px] font-bold uppercase ${bandStyle}`}
                              >
                                {bandLabel}
                              </span>
                            </div>
                            <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-500 tabular-nums">
                              <Calendar className="h-3 w-3" aria-hidden="true" />
                              <span>{item.dateKey}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="text-right tabular-nums">
                            <span className="font-bold text-[#0F2347]">
                              {item.correctCount}/{item.totalQuestions}
                            </span>
                            <span className={`ml-1.5 text-xs font-semibold ${palette.accentText}`}>
                              ({item.percentage}%)
                            </span>
                          </div>
                          <a
                            href={replayPath}
                            onClick={(e) => handleNav(e, replayPath)}
                            className="hidden rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F2347] hover:border-[#D96B12] hover:text-[#D96B12] sm:inline-flex"
                          >
                            {lang === 'hi' ? 'फिर खेलें' : 'Replay'}
                          </a>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {compact && progress.recentHistory.length > visibleHistory.length ? (
                <div className="mt-3 text-right">
                  <a
                    href={buildPath('/profile', lang)}
                    onClick={(e) => handleNav(e, buildPath('/profile', lang))}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#D96B12] hover:underline"
                  >
                    <span>
                      {lang === 'hi'
                        ? `सभी ${progress.recentHistory.length} पिछले स्कोर देखें`
                        : `View all ${progress.recentHistory.length} past scores`}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              ) : null}
            </>
          )}
        </>
      )}
    </section>
  );
}
