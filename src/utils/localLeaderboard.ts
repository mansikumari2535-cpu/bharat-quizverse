import type { QuizMode, UserProgressState } from '../types/bharat.ts';
import { getLocalDateKey } from './quizEngine.ts';
import type { StorageLike } from './userProgress.ts';

export const LOCAL_LEADERBOARD_STORAGE_KEY = 'bharat_quizverse_local_leaderboard_v1';
export const LOCAL_LEADERBOARD_EVENT = 'bharat-local-leaderboard-updated';
export const MAX_LOCAL_LEADERBOARD_ENTRIES = 10;

export interface LocalScoreEntry {
  id: string;
  initials: string;
  mode: QuizMode;
  score: number;
  total: number;
  percentage: number;
  dateKey: string;
  createdAt: string;
}

export interface AddLocalScoreInput {
  initials: string;
  mode: QuizMode;
  score: number;
  total: number;
  dateKey?: string;
  createdAt?: string;
  id?: string;
}

const VALID_MODES = new Set<string>([
  'daily',
  'india-gk',
  'guess-monument',
  'guess-state',
  'indian-food',
  'indian-culture',
]);

function getStorage(storage?: StorageLike | null): StorageLike | null {
  if (storage !== undefined) return storage;
  if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
    return window.localStorage;
  }
  return null;
}

function emitLocalLeaderboardUpdated(highlightId?: string): void {
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(
      new CustomEvent<{ highlightId?: string }>(LOCAL_LEADERBOARD_EVENT, {
        detail: { highlightId },
      }),
    );
  }
}

/**
 * Sanitizes player initials to 1–4 uppercase alphanumeric characters.
 */
export function sanitizeInitials(raw: string): string {
  return raw
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 4);
}

/**
 * Deterministically orders scores: highest percentage, then highest raw score, then most recent.
 */
export function sortLocalScores(entries: LocalScoreEntry[]): LocalScoreEntry[] {
  return [...entries].sort((a, b) => {
    if (b.percentage !== a.percentage) return b.percentage - a.percentage;
    if (b.score !== a.score) return b.score - a.score;
    return b.createdAt.localeCompare(a.createdAt);
  });
}

function computePercentage(score: number, total: number): number {
  if (!Number.isFinite(total) || total <= 0) return 0;
  const clampedScore = Math.max(0, Math.min(Math.round(score), Math.round(total)));
  return Math.round((clampedScore / Math.round(total)) * 100);
}

function normalizeEntries(raw: unknown): LocalScoreEntry[] {
  if (!Array.isArray(raw)) return [];
  const valid: LocalScoreEntry[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Partial<LocalScoreEntry>;
    const initials = typeof obj.initials === 'string' ? sanitizeInitials(obj.initials) : '';
    const mode = typeof obj.mode === 'string' && VALID_MODES.has(obj.mode) ? (obj.mode as QuizMode) : null;
    if (!initials || !mode) continue;
    const total =
      typeof obj.total === 'number' && Number.isFinite(obj.total) && obj.total > 0
        ? Math.round(obj.total)
        : 0;
    if (total <= 0) continue;
    const score =
      typeof obj.score === 'number' && Number.isFinite(obj.score)
        ? Math.max(0, Math.min(Math.round(obj.score), total))
        : 0;
    const percentage = computePercentage(score, total);
    const createdAt =
      typeof obj.createdAt === 'string' && obj.createdAt.length > 0
        ? obj.createdAt
        : new Date().toISOString();
    const dateKey =
      typeof obj.dateKey === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(obj.dateKey)
        ? obj.dateKey
        : getLocalDateKey();
    const id =
      typeof obj.id === 'string' && obj.id.trim().length > 0
        ? obj.id
        : `${mode}-${createdAt}-${initials}`;
    valid.push({ id, initials, mode, score, total, percentage, dateKey, createdAt });
  }
  return sortLocalScores(valid).slice(0, MAX_LOCAL_LEADERBOARD_ENTRIES);
}

/**
 * Checks whether a finished run qualifies for the Top 10 local leaderboard.
 */
export function qualifiesForTopTen(
  entries: LocalScoreEntry[],
  score: number,
  total: number,
): boolean {
  const sorted = sortLocalScores(entries);
  if (sorted.length < MAX_LOCAL_LEADERBOARD_ENTRIES) return true;
  const tenth = sorted[MAX_LOCAL_LEADERBOARD_ENTRIES - 1];
  const pct = computePercentage(score, total);
  if (pct > tenth.percentage) return true;
  if (pct === tenth.percentage && score >= tenth.score) return true;
  return false;
}

/**
 * Pure helper inserting a new score, sorting, and capping at Top 10.
 */
export function addLocalScoreEntry(
  prevEntries: LocalScoreEntry[],
  input: AddLocalScoreInput,
): {
  entries: LocalScoreEntry[];
  savedEntry: LocalScoreEntry | null;
  rank: number | null;
} {
  const initials = sanitizeInitials(input.initials);
  if (!initials || !VALID_MODES.has(input.mode) || input.total <= 0) {
    return { entries: sortLocalScores(prevEntries).slice(0, MAX_LOCAL_LEADERBOARD_ENTRIES), savedEntry: null, rank: null };
  }

  const total = Math.max(1, Math.round(input.total));
  const score = Math.max(0, Math.min(Math.round(input.score), total));
  const percentage = computePercentage(score, total);
  const createdAt = input.createdAt ?? new Date().toISOString();
  const dateKey = input.dateKey ?? getLocalDateKey();
  const id = input.id ?? `${input.mode}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  const newEntry: LocalScoreEntry = {
    id,
    initials,
    mode: input.mode,
    score,
    total,
    percentage,
    dateKey,
    createdAt,
  };

  const sorted = sortLocalScores([newEntry, ...prevEntries]).slice(
    0,
    MAX_LOCAL_LEADERBOARD_ENTRIES,
  );
  const idx = sorted.findIndex((e) => e.id === newEntry.id);
  return {
    entries: sorted,
    savedEntry: idx >= 0 ? newEntry : null,
    rank: idx >= 0 ? idx + 1 : null,
  };
}

export function loadLocalLeaderboard(storage?: StorageLike | null): LocalScoreEntry[] {
  const store = getStorage(storage);
  if (!store) return [];
  try {
    const raw = store.getItem(LOCAL_LEADERBOARD_STORAGE_KEY);
    if (!raw) return [];
    return normalizeEntries(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function saveLocalLeaderboard(
  entries: LocalScoreEntry[],
  storage?: StorageLike | null,
): void {
  const store = getStorage(storage);
  if (!store) return;
  try {
    const capped = sortLocalScores(entries).slice(0, MAX_LOCAL_LEADERBOARD_ENTRIES);
    store.setItem(LOCAL_LEADERBOARD_STORAGE_KEY, JSON.stringify(capped));
  } catch {
    // Ignore storage quota/access errors
  }
}

export function saveLocalScoreAndNotify(
  input: AddLocalScoreInput,
  storage?: StorageLike | null,
): {
  entries: LocalScoreEntry[];
  savedEntry: LocalScoreEntry | null;
  rank: number | null;
} {
  const current = loadLocalLeaderboard(storage);
  const result = addLocalScoreEntry(current, input);
  if (result.savedEntry) {
    saveLocalLeaderboard(result.entries, storage);
    emitLocalLeaderboardUpdated(result.savedEntry.id);
  }
  return result;
}

export function clearLocalLeaderboard(storage?: StorageLike | null): LocalScoreEntry[] {
  const store = getStorage(storage);
  if (store) {
    try {
      store.removeItem(LOCAL_LEADERBOARD_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  }
  emitLocalLeaderboardUpdated();
  return [];
}

export function subscribeToLocalLeaderboard(
  handler: (highlightId?: string) => void,
): () => void {
  if (typeof window === 'undefined') return () => {};
  const listener = (event: Event) => {
    const custom = event as CustomEvent<{ highlightId?: string }>;
    handler(custom.detail?.highlightId);
  };
  const storageListener = (event: StorageEvent) => {
    if (event.key === null || event.key === LOCAL_LEADERBOARD_STORAGE_KEY) {
      handler();
    }
  };
  window.addEventListener(LOCAL_LEADERBOARD_EVENT, listener);
  window.addEventListener('storage', storageListener);
  return () => {
    window.removeEventListener(LOCAL_LEADERBOARD_EVENT, listener);
    window.removeEventListener('storage', storageListener);
  };
}

export interface PersonalBestSummary {
  score: number;
  total: number;
  percentage: number;
  mode: QuizMode;
  dateKey: string;
  source: 'saved' | 'history';
  initials?: string;
}

export interface StreakMilestone {
  target: number;
  remaining: number;
  progressPct: number;
}

const STREAK_MILESTONES = [3, 7, 14, 30, 60, 100];

/**
 * Computes the next Daily Challenge streak milestone and percentage progress.
 */
export function getNextStreakMilestone(activeStreak: number): StreakMilestone {
  const safeStreak = Math.max(0, Math.floor(activeStreak));
  const target =
    STREAK_MILESTONES.find((milestone) => milestone > safeStreak) ??
    Math.ceil((safeStreak + 1) / 50) * 50;
  const remaining = Math.max(0, target - safeStreak);
  const progressPct = target > 0 ? Math.min(100, Math.round((safeStreak / target) * 100)) : 0;
  return { target, remaining, progressPct };
}

/**
 * Computes the player's highest recorded score across both saved Top-10 entries
 * and local quiz history (plus per-mode bests), requiring no backend database.
 */
export function computePersonalBestSummary(
  progress: UserProgressState,
  localEntries: LocalScoreEntry[],
): {
  overallBest: PersonalBestSummary | null;
  dailyBest: PersonalBestSummary | null;
} {
  const candidates: PersonalBestSummary[] = [];

  for (const entry of localEntries) {
    if (entry.total > 0) {
      candidates.push({
        score: entry.score,
        total: entry.total,
        percentage: entry.percentage,
        mode: entry.mode,
        dateKey: entry.dateKey,
        source: 'saved',
        initials: entry.initials,
      });
    }
  }

  for (const attempt of progress.recentHistory) {
    if (attempt.totalQuestions > 0) {
      candidates.push({
        score: attempt.correctCount,
        total: attempt.totalQuestions,
        percentage: attempt.percentage,
        mode: attempt.mode,
        dateKey: attempt.dateKey,
        source: 'history',
      });
    }
  }

  // Fallback for modeStats records older than the 50-item history cap
  for (const [modeKey, stat] of Object.entries(progress.modeStats)) {
    if (stat && stat.bestTotal > 0 && VALID_MODES.has(modeKey)) {
      candidates.push({
        score: stat.bestScore,
        total: stat.bestTotal,
        percentage: stat.bestPercentage,
        mode: modeKey as QuizMode,
        dateKey: stat.lastPlayedAt ? stat.lastPlayedAt.slice(0, 10) : '',
        source: 'history',
      });
    }
  }

  const pickBest = (list: PersonalBestSummary[]): PersonalBestSummary | null => {
    if (list.length === 0) return null;
    const sorted = [...list].sort((a, b) => {
      if (b.percentage !== a.percentage) return b.percentage - a.percentage;
      if (b.score !== a.score) return b.score - a.score;
      // Prefer saved initials entry on exact tie so the user sees their tag
      if (a.source !== b.source) return a.source === 'saved' ? -1 : 1;
      return b.dateKey.localeCompare(a.dateKey);
    });
    return sorted[0];
  };

  return {
    overallBest: pickBest(candidates),
    dailyBest: pickBest(candidates.filter((c) => c.mode === 'daily')),
  };
}

