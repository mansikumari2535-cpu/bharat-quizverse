import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Crown, Globe, Medal, RotateCcw, Trash2, Trophy } from 'lucide-react';
import { QUIZ_MODES } from '../data/quizzes';
import { t } from '../data/translations';
import type { Lang, QuizMode } from '../types/bharat';
import { openGlobalLeaderboard } from '../utils/leaderboard';
import {
  clearLocalLeaderboard,
  loadLocalLeaderboard,
  MAX_LOCAL_LEADERBOARD_ENTRIES,
  subscribeToLocalLeaderboard,
  type LocalScoreEntry,
} from '../utils/localLeaderboard';
import { buildPath } from '../utils/routing';
import { MODE_PALETTES } from '../utils/themeColors';

interface LocalLeaderboardSectionProps {
  lang: Lang;
  onNavigate: (path: string) => void;
  id?: string;
  compact?: boolean;
}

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
  const [highlightId, setHighlightId] = useState<string | null>(null);
  const [modeFilter, setModeFilter] = useState<'all' | QuizMode>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    return subscribeToLocalLeaderboard((newHighlightId) => {
      setEntries(loadLocalLeaderboard());
      if (newHighlightId) {
        setHighlightId(newHighlightId);
      }
    });
  }, []);

  const visibleEntries = useMemo(() => {
    const filtered =
      modeFilter === 'all' ? entries : entries.filter((item) => item.mode === modeFilter);
    return filtered.slice(0, MAX_LOCAL_LEADERBOARD_ENTRIES);
  }, [entries, modeFilter]);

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
              {lang === 'hi' ? 'स्थानीय शीर्ष 10 लीडरबोर्ड' : 'Local Top 10 Leaderboard'}
            </span>
          </div>
          <h2
            id={`${id}-heading`}
            className="mt-1 text-xl font-bold text-[#0F2347] sm:text-2xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {lang === 'hi' ? 'ब्राउज़र के शीर्ष 10 स्कोर' : 'Top 10 Local High Scores'}
          </h2>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            {lang === 'hi'
              ? 'कोई भी क्विज़ पूरा करने के बाद अपने इनिशियल्स और स्कोर इस डिवाइस पर सुरक्षित रखें।'
              : 'Save your initials and final score after any quiz run — stored privately in your browser.'}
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

      {/* Entries Table or Empty State */}
      {visibleEntries.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-amber-300/80 bg-white/80 p-6 text-center sm:p-8">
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
        <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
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
    </section>
  );
}
