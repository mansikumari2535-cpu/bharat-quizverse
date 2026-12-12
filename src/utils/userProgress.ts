import type {
  DailyStreakState,
  ModeProgressStats,
  QuizAttemptRecord,
  QuizMode,
  UserProgressState,
} from '../types/bharat';
import { getLocalDateKey } from './quizEngine';

export const USER_PROGRESS_STORAGE_KEY = 'bharat_quizverse_progress_v1';
const MAX_HISTORY_RECORDS = 20;

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
  key?(index: number): string | null;
  length?: number;
}

export interface RecordQuizCompletionInput {
  mode: QuizMode;
  correctCount: number;
  totalQuestions: number;
  dateKey?: string;
  timestamp?: string;
}

export function createEmptyProgress(): UserProgressState {
  return {
    version: 1,
    totalQuizzesCompleted: 0,
    totalQuestionsAnswered: 0,
    totalCorrectAnswers: 0,
    dailyStreak: {
      current: 0,
      longest: 0,
      lastCompletedDate: null,
      completedDates: [],
    },
    modeStats: {},
    recentHistory: [],
  };
}

/**
 * Parses YYYY-MM-DD strictly in local calendar time (no UTC midnight off-by-one drift).
 */
export function parseLocalDateKey(dateKey: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

export function getPreviousLocalDateKey(dateKey: string): string | null {
  const parsed = parseLocalDateKey(dateKey);
  if (!parsed) return null;
  parsed.setDate(parsed.getDate() - 1);
  return getLocalDateKey(parsed);
}

/**
 * Computes consecutive day streak ending at `anchorDateKey` from a sorted/unique set of dates.
 */
function computeStreakEndingAt(dateSet: Set<string>, anchorDateKey: string): number {
  let streak = 0;
  let cursor: string | null = anchorDateKey;
  while (cursor && dateSet.has(cursor)) {
    streak += 1;
    cursor = getPreviousLocalDateKey(cursor);
  }
  return streak;
}

function normalizeProgress(raw: unknown): UserProgressState {
  if (!raw || typeof raw !== 'object') {
    return createEmptyProgress();
  }
  const obj = raw as Partial<UserProgressState>;
  const empty = createEmptyProgress();

  const dailyRaw = (obj.dailyStreak ?? {}) as Partial<DailyStreakState>;
  const completedDates = Array.isArray(dailyRaw.completedDates)
    ? Array.from(
        new Set(
          dailyRaw.completedDates.filter(
            (d): d is string => typeof d === 'string' && parseLocalDateKey(d) !== null,
          ),
        ),
      ).sort()
    : [];

  const lastCompletedDate =
    completedDates.length > 0 ? completedDates[completedDates.length - 1] : null;
  const dateSet = new Set(completedDates);
  const current = lastCompletedDate ? computeStreakEndingAt(dateSet, lastCompletedDate) : 0;
  const longest = Math.max(
    typeof dailyRaw.longest === 'number' && Number.isFinite(dailyRaw.longest)
      ? dailyRaw.longest
      : 0,
    current,
  );

  const modeStats: Partial<Record<QuizMode, ModeProgressStats>> = {};
  if (obj.modeStats && typeof obj.modeStats === 'object') {
    for (const [mode, stat] of Object.entries(obj.modeStats)) {
      if (stat && typeof stat === 'object') {
        const s = stat as Partial<ModeProgressStats>;
        if (typeof s.attempts === 'number' && typeof s.bestScore === 'number') {
          modeStats[mode as QuizMode] = {
            attempts: Math.max(0, s.attempts),
            bestScore: Math.max(0, s.bestScore),
            bestTotal: Math.max(0, s.bestTotal ?? 0),
            bestPercentage: Math.max(0, Math.min(100, s.bestPercentage ?? 0)),
            lastScore: Math.max(0, s.lastScore ?? s.bestScore),
            lastTotal: Math.max(0, s.lastTotal ?? s.bestTotal ?? 0),
            lastPlayedAt: typeof s.lastPlayedAt === 'string' ? s.lastPlayedAt : '',
          };
        }
      }
    }
  }

  const recentHistory = Array.isArray(obj.recentHistory)
    ? obj.recentHistory
        .filter(
          (item): item is QuizAttemptRecord =>
            Boolean(item) &&
            typeof item === 'object' &&
            typeof item.id === 'string' &&
            typeof item.mode === 'string' &&
            typeof item.correctCount === 'number' &&
            typeof item.totalQuestions === 'number',
        )
        .slice(0, MAX_HISTORY_RECORDS)
    : [];

  return {
    version: 1,
    totalQuizzesCompleted:
      typeof obj.totalQuizzesCompleted === 'number' && obj.totalQuizzesCompleted >= 0
        ? obj.totalQuizzesCompleted
        : empty.totalQuizzesCompleted,
    totalQuestionsAnswered:
      typeof obj.totalQuestionsAnswered === 'number' && obj.totalQuestionsAnswered >= 0
        ? obj.totalQuestionsAnswered
        : empty.totalQuestionsAnswered,
    totalCorrectAnswers:
      typeof obj.totalCorrectAnswers === 'number' && obj.totalCorrectAnswers >= 0
        ? obj.totalCorrectAnswers
        : empty.totalCorrectAnswers,
    dailyStreak: {
      current,
      longest,
      lastCompletedDate,
      completedDates,
    },
    modeStats,
    recentHistory,
  };
}

function getBrowserStorage(storage?: StorageLike | null): StorageLike | null {
  if (storage !== undefined) {
    return storage;
  }
  if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
    return window.localStorage;
  }
  return null;
}

/**
 * Loads user progress safely from browser localStorage, migrating any legacy `bharat_daily_YYYY-MM-DD` entry.
 */
export function loadUserProgress(storage?: StorageLike | null): UserProgressState {
  const store = getBrowserStorage(storage);
  if (!store) {
    return createEmptyProgress();
  }

  try {
    const raw = store.getItem(USER_PROGRESS_STORAGE_KEY);
    if (raw) {
      return normalizeProgress(JSON.parse(raw));
    }

    // Legacy migration from older `bharat_daily_YYYY-MM-DD` keys
    const todayKey = getLocalDateKey();
    const legacyToday = store.getItem(`bharat_daily_${todayKey}`);
    if (legacyToday) {
      const parsed = JSON.parse(legacyToday) as { correct?: number; total?: number };
      if (typeof parsed.correct === 'number' && typeof parsed.total === 'number' && parsed.total > 0) {
        const migrated = recordQuizCompletion(createEmptyProgress(), {
          mode: 'daily',
          correctCount: parsed.correct,
          totalQuestions: parsed.total,
          dateKey: todayKey,
        });
        saveUserProgress(migrated, store);
        return migrated;
      }
    }
  } catch {
    return createEmptyProgress();
  }

  return createEmptyProgress();
}

export function saveUserProgress(
  state: UserProgressState,
  storage?: StorageLike | null,
): void {
  const store = getBrowserStorage(storage);
  if (!store) return;
  try {
    store.setItem(USER_PROGRESS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota or private mode storage restrictions
  }
}

export function clearUserProgress(storage?: StorageLike | null): UserProgressState {
  const store = getBrowserStorage(storage);
  const empty = createEmptyProgress();
  if (!store) return empty;
  try {
    store.removeItem(USER_PROGRESS_STORAGE_KEY);
    const todayKey = getLocalDateKey();
    store.removeItem(`bharat_daily_${todayKey}`);
  } catch {
    // Ignore storage removal errors
  }
  return empty;
}

/**
 * Pure reducer recording a completed quiz attempt and updating streaks & best scores.
 */
export function recordQuizCompletion(
  prevState: UserProgressState,
  input: RecordQuizCompletionInput,
): UserProgressState {
  const totalQuestions = Math.max(0, input.totalQuestions);
  const correctCount = Math.max(0, Math.min(input.correctCount, totalQuestions));
  const percentage =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const band: QuizAttemptRecord['band'] =
    percentage >= 80 ? 'master' : percentage >= 50 ? 'explorer' : 'learner';

  const dateKey = input.dateKey ?? getLocalDateKey();
  const timestamp = input.timestamp ?? new Date().toISOString();

  const prevModeStat = prevState.modeStats[input.mode];
  const isBetterScore =
    !prevModeStat ||
    percentage > prevModeStat.bestPercentage ||
    (percentage === prevModeStat.bestPercentage && correctCount > prevModeStat.bestScore);

  const nextModeStat: ModeProgressStats = {
    attempts: (prevModeStat?.attempts ?? 0) + 1,
    bestScore: isBetterScore ? correctCount : prevModeStat.bestScore,
    bestTotal: isBetterScore ? totalQuestions : prevModeStat.bestTotal,
    bestPercentage: isBetterScore ? percentage : prevModeStat.bestPercentage,
    lastScore: correctCount,
    lastTotal: totalQuestions,
    lastPlayedAt: timestamp,
  };

  // Update Daily Challenge streak (only advance once per unique calendar day)
  let nextDailyStreak = prevState.dailyStreak;
  if (input.mode === 'daily' && parseLocalDateKey(dateKey)) {
    const dateSet = new Set(prevState.dailyStreak.completedDates);
    dateSet.add(dateKey);
    const completedDates = Array.from(dateSet).sort();
    const latestDate = completedDates[completedDates.length - 1];
    const currentStreak = latestDate ? computeStreakEndingAt(dateSet, latestDate) : 0;
    const longestStreak = Math.max(prevState.dailyStreak.longest, currentStreak);

    nextDailyStreak = {
      current: currentStreak,
      longest: longestStreak,
      lastCompletedDate: latestDate,
      completedDates,
    };
  }

  const attemptRecord: QuizAttemptRecord = {
    id: `${input.mode}-${timestamp}-${Math.random().toString(36).slice(2, 7)}`,
    mode: input.mode,
    dateKey,
    timestamp,
    correctCount,
    totalQuestions,
    percentage,
    band,
  };

  return {
    version: 1,
    totalQuizzesCompleted: prevState.totalQuizzesCompleted + 1,
    totalQuestionsAnswered: prevState.totalQuestionsAnswered + totalQuestions,
    totalCorrectAnswers: prevState.totalCorrectAnswers + correctCount,
    dailyStreak: nextDailyStreak,
    modeStats: {
      ...prevState.modeStats,
      [input.mode]: nextModeStat,
    },
    recentHistory: [attemptRecord, ...prevState.recentHistory].slice(0, MAX_HISTORY_RECORDS),
  };
}

/**
 * Convenience helper to record a completion directly to storage and return updated state.
 */
export function recordAndSaveQuizCompletion(
  input: RecordQuizCompletionInput,
  storage?: StorageLike | null,
): UserProgressState {
  const current = loadUserProgress(storage);
  const next = recordQuizCompletion(current, input);
  saveUserProgress(next, storage);

  // Also sync legacy daily key for compatibility
  const store = getBrowserStorage(storage);
  if (store && input.mode === 'daily') {
    const dateKey = input.dateKey ?? getLocalDateKey();
    const percentage =
      input.totalQuestions > 0
        ? Math.round((input.correctCount / input.totalQuestions) * 100)
        : 0;
    try {
      store.setItem(
        `bharat_daily_${dateKey}`,
        JSON.stringify({
          correct: input.correctCount,
          total: input.totalQuestions,
          percentage,
        }),
      );
    } catch {
      // Ignore storage error
    }
  }

  return next;
}

/**
 * Returns active daily streak as of `todayKey` (active if completed today OR yesterday).
 */
export function getDisplayStreak(
  state: UserProgressState,
  todayKey: string = getLocalDateKey(),
): {
  activeStreak: number;
  longestStreak: number;
  completedToday: boolean;
  todayAttempt: QuizAttemptRecord | null;
} {
  const dateSet = new Set(state.dailyStreak.completedDates);
  const completedToday = dateSet.has(todayKey);
  const yesterdayKey = getPreviousLocalDateKey(todayKey);

  let activeStreak = 0;
  if (completedToday) {
    activeStreak = computeStreakEndingAt(dateSet, todayKey);
  } else if (yesterdayKey && dateSet.has(yesterdayKey)) {
    activeStreak = computeStreakEndingAt(dateSet, yesterdayKey);
  }

  const todayAttempt =
    state.recentHistory.find((r) => r.mode === 'daily' && r.dateKey === todayKey) ?? null;

  return {
    activeStreak,
    longestStreak: state.dailyStreak.longest,
    completedToday,
    todayAttempt,
  };
}
