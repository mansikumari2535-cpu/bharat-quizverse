import type { Lang, UserProgressState } from '../types/bharat.ts';
import type { CheckInState } from './dailyCheckIn.ts';
import { getLocalDateKey } from './quizEngine.ts';
import { getIsoWeekKey } from './userProgress.ts';

export const LEADERBOARD_COLLECTION = 'leaderboard';
export const LEADERBOARD_LIMIT = 100;
export const LEADERBOARD_OPEN_EVENT = 'bharat-leaderboard-open';

export type LeaderboardSortKey = 'score' | 'weekly' | 'streak' | 'xp';

export interface LeaderboardRegionOption {
  code: string;
  flag: string;
  group: 'india' | 'global';
  label: { en: string; hi: string };
}

export const LEADERBOARD_REGIONS: LeaderboardRegionOption[] = [
  { code: 'IN', flag: '🇮🇳', group: 'india', label: { en: 'India (All States)', hi: 'भारत (सभी राज्य)' } },
  { code: 'IN-DL', flag: '🇮🇳', group: 'india', label: { en: 'Delhi NCR', hi: 'दिल्ली NCR' } },
  { code: 'IN-MH', flag: '🇮🇳', group: 'india', label: { en: 'Maharashtra', hi: 'महाराष्ट्र' } },
  { code: 'IN-UP', flag: '🇮🇳', group: 'india', label: { en: 'Uttar Pradesh', hi: 'उत्तर प्रदेश' } },
  { code: 'IN-KA', flag: '🇮🇳', group: 'india', label: { en: 'Karnataka', hi: 'कर्नाटक' } },
  { code: 'IN-TN', flag: '🇮🇳', group: 'india', label: { en: 'Tamil Nadu', hi: 'तमिलनाडु' } },
  { code: 'IN-GJ', flag: '🇮🇳', group: 'india', label: { en: 'Gujarat', hi: 'गुजरात' } },
  { code: 'IN-RJ', flag: '🇮🇳', group: 'india', label: { en: 'Rajasthan', hi: 'राजस्थान' } },
  { code: 'IN-WB', flag: '🇮🇳', group: 'india', label: { en: 'West Bengal', hi: 'पश्चिम बंगाल' } },
  { code: 'IN-TG', flag: '🇮🇳', group: 'india', label: { en: 'Telangana', hi: 'तेलंगाना' } },
  { code: 'IN-AP', flag: '🇮🇳', group: 'india', label: { en: 'Andhra Pradesh', hi: 'आंध्र प्रदेश' } },
  { code: 'IN-KL', flag: '🇮🇳', group: 'india', label: { en: 'Kerala', hi: 'केरल' } },
  { code: 'IN-BR', flag: '🇮🇳', group: 'india', label: { en: 'Bihar', hi: 'बिहार' } },
  { code: 'IN-MP', flag: '🇮🇳', group: 'india', label: { en: 'Madhya Pradesh', hi: 'मध्य प्रदेश' } },
  { code: 'IN-PB', flag: '🇮🇳', group: 'india', label: { en: 'Punjab', hi: 'पंजाब' } },
  { code: 'IN-HR', flag: '🇮🇳', group: 'india', label: { en: 'Haryana', hi: 'हरियाणा' } },
  { code: 'IN-OR', flag: '🇮🇳', group: 'india', label: { en: 'Odisha', hi: 'ओडिशा' } },
  { code: 'IN-AS', flag: '🇮🇳', group: 'india', label: { en: 'Assam', hi: 'असम' } },
  { code: 'IN-UK', flag: '🇮🇳', group: 'india', label: { en: 'Uttarakhand', hi: 'उत्तराखंड' } },
  { code: 'IN-JH', flag: '🇮🇳', group: 'india', label: { en: 'Jharkhand', hi: 'झारखंड' } },
  { code: 'IN-CG', flag: '🇮🇳', group: 'india', label: { en: 'Chhattisgarh', hi: 'छत्तीसगढ़' } },
  { code: 'IN-HP', flag: '🇮🇳', group: 'india', label: { en: 'Himachal Pradesh', hi: 'हिमाचल प्रदेश' } },
  { code: 'IN-JK', flag: '🇮🇳', group: 'india', label: { en: 'Jammu & Kashmir', hi: 'जम्मू-कश्मीर' } },
  { code: 'IN-GA', flag: '🇮🇳', group: 'india', label: { en: 'Goa', hi: 'गोवा' } },
  { code: 'IN-NE', flag: '🇮🇳', group: 'india', label: { en: 'North East India', hi: 'पूर्वोत्तर भारत' } },
  { code: 'US', flag: '🇺🇸', group: 'global', label: { en: 'United States', hi: 'संयुक्त राज्य (USA)' } },
  { code: 'GB', flag: '🇬🇧', group: 'global', label: { en: 'United Kingdom', hi: 'यूनाइटेड किंगडम (UK)' } },
  { code: 'AE', flag: '🇦🇪', group: 'global', label: { en: 'UAE', hi: 'संयुक्त अरब अमीरात' } },
  { code: 'CA', flag: '🇨🇦', group: 'global', label: { en: 'Canada', hi: 'कनाडा' } },
  { code: 'AU', flag: '🇦🇺', group: 'global', label: { en: 'Australia', hi: 'ऑस्ट्रेलिया' } },
  { code: 'SG', flag: '🇸🇬', group: 'global', label: { en: 'Singapore', hi: 'सिंगापुर' } },
  { code: 'DE', flag: '🇩🇪', group: 'global', label: { en: 'Germany', hi: 'जर्मनी' } },
  { code: 'GLOBAL', flag: '🌍', group: 'global', label: { en: 'Global / Diaspora', hi: 'विश्व / प्रवासी भारतीय' } },
];

const REGION_MAP = new Map<string, LeaderboardRegionOption>(
  LEADERBOARD_REGIONS.map((item) => [item.code, item]),
);

export interface LeaderboardEntry {
  userId: string;
  displayName: string;
  avatarEmoji: string;
  regionTag: string;
  bestPercentage: number;
  totalQuizzes: number;
  totalCorrect: number;
  currentStreak: number;
  longestStreak: number;
  checkInStreak: number;
  totalXp: number;
  weeklyXp: number;
  weekKey: string;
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
  weeklyXp: number;
  weekKey: string;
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
 * Enforces Firestore blueprint bounds (`minLength: 2, maxLength: 12, pattern: ^[A-Z0-9-]+$`).
 */
export function sanitizeRegionTag(raw: string | null | undefined, fallback = 'IN'): string {
  if (typeof raw !== 'string') return fallback;
  const upper = raw.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 12);
  if (upper.length < 2 || !/^[A-Z0-9-]+$/.test(upper)) return fallback;
  return upper;
}

/**
 * Enforces Firestore blueprint bounds (`YYYY-Www`).
 */
export function sanitizeWeekKey(raw: string | null | undefined, fallbackDateKey?: string): string {
  if (typeof raw === 'string' && /^[0-9]{4}-W[0-9]{2}$/.test(raw.trim())) {
    return raw.trim();
  }
  return getIsoWeekKey(fallbackDateKey ?? getLocalDateKey());
}

export function getRegionOption(regionTag?: string | null): LeaderboardRegionOption {
  const normalized = sanitizeRegionTag(regionTag, 'IN');
  return REGION_MAP.get(normalized) ?? REGION_MAP.get('IN')!;
}

export function formatRegionBadge(regionTag: string | undefined, lang: Lang): string {
  const option = getRegionOption(regionTag);
  return `${option.flag} ${option.label[lang]}`;
}

export function getEffectiveWeeklyXp(
  entry: Pick<LeaderboardEntry, 'weeklyXp' | 'weekKey'>,
  currentWeekKey: string = getIsoWeekKey(getLocalDateKey()),
): number {
  return entry.weekKey === currentWeekKey ? clampInt(entry.weeklyXp, 0, 10000000) : 0;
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
  todayDateKey: string = getLocalDateKey(),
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

  const weekKey = getIsoWeekKey(todayDateKey);
  let weeklyQuizXp =
    progress.weeklyStats?.weekKey === weekKey ? progress.weeklyStats.xpEarned : 0;
  if (weeklyQuizXp === 0 && Array.isArray(progress.recentHistory)) {
    for (const attempt of progress.recentHistory) {
      if (attempt && typeof attempt.dateKey === 'string' && getIsoWeekKey(attempt.dateKey) === weekKey) {
        weeklyQuizXp += (attempt.correctCount ?? 0) * 10 + 25;
      }
    }
  }
  const weeklyCheckInDays = (checkIn.checkedInDates ?? []).filter(
    (d) => typeof d === 'string' && getIsoWeekKey(d) === weekKey,
  ).length;
  const weeklyXp = clampInt(weeklyQuizXp + weeklyCheckInDays * 40, 0, 10000000);

  return {
    bestPercentage: clampInt(bestPercentage, 0, 100),
    totalQuizzes,
    totalCorrect,
    currentStreak,
    longestStreak,
    checkInStreak,
    totalXp,
    weeklyXp,
    weekKey,
  };
}

/** Pure deterministic sorter for leaderboard tabs with clean tie-breakers. */
export function sortLeaderboardEntries(
  entries: LeaderboardEntry[],
  sortBy: LeaderboardSortKey,
  currentWeekKey: string = getIsoWeekKey(getLocalDateKey()),
): LeaderboardEntry[] {
  return [...entries].sort((a, b) => {
    if (sortBy === 'score') {
      if (b.bestPercentage !== a.bestPercentage) return b.bestPercentage - a.bestPercentage;
      if (b.totalCorrect !== a.totalCorrect) return b.totalCorrect - a.totalCorrect;
      if (b.totalQuizzes !== a.totalQuizzes) return b.totalQuizzes - a.totalQuizzes;
      return b.totalXp - a.totalXp;
    }
    if (sortBy === 'weekly') {
      const aWeekly = getEffectiveWeeklyXp(a, currentWeekKey);
      const bWeekly = getEffectiveWeeklyXp(b, currentWeekKey);
      if (bWeekly !== aWeekly) return bWeekly - aWeekly;
      if (b.bestPercentage !== a.bestPercentage) return b.bestPercentage - a.bestPercentage;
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
