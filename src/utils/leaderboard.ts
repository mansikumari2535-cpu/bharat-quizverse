import type { UserProgressState } from '../types/bharat.ts';
import type { CheckInState } from './dailyCheckIn.ts';

export const LEADERBOARD_COLLECTION = 'leaderboard';
export const LEADERBOARD_LIMIT = 50;
export const LEADERBOARD_OPEN_EVENT = 'bharat-leaderboard-open';

export type LeaderboardSortKey = 'score' | 'streak' | 'xp';

export interface LeaderboardEntry {
  userId: string;
  displayName: string;
  avatarEmoji: string;
  bestPercentage: number;
  totalQuizzes: number;
  totalCorrect: number;
  currentStreak: number;
  longestStreak: number;
  checkInStreak: number;
  totalXp: number;
  isPublic: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface LocalLeaderboardMetrics {
  bestPercentage: number;
  totalQuizzes: number;
  totalCorrect: number;
  currentStreak: number;
  longestStreak: number;
  checkInStreak: number;
  totalXp: number;
}

export function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, Math.round(value)));
}

export function sanitizeDisplayName(raw: string, fallback = 'Bharat Learner'): string {
  const cleaned = raw.replace(/\s+/g, ' ').trim();
  if (!cleaned) return fallback;
  return cleaned.slice(0, 40);
}

export function sanitizeAvatarEmoji(raw: string, fallback = '🦚'): string {
  const cleaned = raw.trim();
  if (!cleaned) return fallback;
  return cleaned.slice(0, 16);
}

/**
 * Pure helper computing bounded integer metrics from local quiz progress
 * and daily check-in state so outgoing writes match firestore.rules verbatim.
 */
export function computeLocalLeaderboardMetrics(
  progress: UserProgressState,
  checkIn: CheckInState,
  activeQuizStreak: number,
  activeCheckInStreak: number,
): LocalLeaderboardMetrics {
  let bestPercentage = 0;
  for (const stat of Object.values(progress.modeStats ?? {})) {
    if (stat && typeof stat.bestPercentage === 'number' && stat.bestPercentage > bestPercentage) {
      bestPercentage = stat.bestPercentage;
    }
  }
  const totalQuizzes = clampInt(progress.totalQuizzesCompleted ?? 0, 0, 100000);
  const totalCorrect = clampInt(progress.totalCorrectAnswers ?? 0, 0, 1000000);
  const currentStreak = clampInt(Math.max(activeQuizStreak, 0), 0, 10000);
  const longestStreak = clampInt(
    Math.max(progress.dailyStreak?.longest ?? 0, checkIn.longestStreak ?? 0, currentStreak),
    0,
    10000,
  );
  const checkInStreak = clampInt(Math.max(activeCheckInStreak, 0), 0, 10000);
  // Combine check-in XP with 10 XP per correct answer + 25 XP per quiz played
  const derivedXp = (checkIn.totalXp ?? 0) + totalCorrect * 10 + totalQuizzes * 25;
  const totalXp = clampInt(derivedXp, 0, 10000000);

  return {
    bestPercentage: clampInt(bestPercentage, 0, 100),
    totalQuizzes,
    totalCorrect,
    currentStreak,
    longestStreak,
    checkInStreak,
    totalXp,
  };
}

/** Pure deterministic sorter for leaderboard tabs with clean tie-breakers. */
export function sortLeaderboardEntries(
  entries: LeaderboardEntry[],
  sortBy: LeaderboardSortKey,
): LeaderboardEntry[] {
  return [...entries].sort((a, b) => {
    if (sortBy === 'score') {
      if (b.bestPercentage !== a.bestPercentage) return b.bestPercentage - a.bestPercentage;
      if (b.totalCorrect !== a.totalCorrect) return b.totalCorrect - a.totalCorrect;
      if (b.totalQuizzes !== a.totalQuizzes) return b.totalQuizzes - a.totalQuizzes;
      return b.totalXp - a.totalXp;
    }
    if (sortBy === 'streak') {
      const aBestActive = Math.max(a.currentStreak, a.checkInStreak);
      const bBestActive = Math.max(b.currentStreak, b.checkInStreak);
      if (bBestActive !== aBestActive) return bBestActive - aBestActive;
      if (b.longestStreak !== a.longestStreak) return b.longestStreak - a.longestStreak;
      if (b.totalXp !== a.totalXp) return b.totalXp - a.totalXp;
      return b.bestPercentage - a.bestPercentage;
    }
    if (b.totalXp !== a.totalXp) return b.totalXp - a.totalXp;
    if (b.totalQuizzes !== a.totalQuizzes) return b.totalQuizzes - a.totalQuizzes;
    return b.bestPercentage - a.bestPercentage;
  });
}

export function openGlobalLeaderboard(initialTab?: LeaderboardSortKey): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent<{ tab?: LeaderboardSortKey }>(LEADERBOARD_OPEN_EVENT, {
      detail: { tab: initialTab },
    }),
  );
}

export function subscribeToLeaderboardOpen(
  handler: (tab?: LeaderboardSortKey) => void,
): () => void {
  if (typeof window === 'undefined') return () => {};
  const listener = (event: Event) => {
    const custom = event as CustomEvent<{ tab?: LeaderboardSortKey }>;
    handler(custom.detail?.tab);
  };
  window.addEventListener(LEADERBOARD_OPEN_EVENT, listener);
  return () => window.removeEventListener(LEADERBOARD_OPEN_EVENT, listener);
}
