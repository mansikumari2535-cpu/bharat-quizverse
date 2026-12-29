import type { BadgeTier, LocalizedText } from '../types/bharat.ts';
import { getLocalDateKey } from './quizEngine.ts';

export const CHECK_IN_STORAGE_KEY = 'bharat_quizverse_check_in_v1';
export const CHECK_IN_EVENT = 'bharat-check-in-updated';
export const BADGE_POPUP_EVENT = 'bharat-badge-celebration';

export interface CheckInRewardDay {
  day: number; // 1..7
  xp: number;
  emoji: string;
  label: LocalizedText;
  isGrandPrize?: boolean;
}

export const CHECK_IN_REWARD_CYCLE: CheckInRewardDay[] = [
  { day: 1, xp: 25, emoji: '🪔', label: { en: 'Welcome Spark', hi: 'स्वागत दीप' } },
  { day: 2, xp: 40, emoji: '🔥', label: { en: 'Rising Flame', hi: 'बढ़ती ज्योति' } },
  { day: 3, xp: 60, emoji: '🥉', label: { en: 'Streak Bonus', hi: 'स्ट्रीक बोनस' } },
  { day: 4, xp: 80, emoji: '🪷', label: { en: 'Lotus Token', hi: 'कमल उपहार' } },
  { day: 5, xp: 100, emoji: '🦚', label: { en: 'Peacock Crest', hi: 'मयूर चिह्न' } },
  { day: 6, xp: 125, emoji: '📜', label: { en: 'Golden Scroll', hi: 'स्वर्ण पत्र' } },
  {
    day: 7,
    xp: 200,
    emoji: '👑',
    label: { en: 'Royal Crown Chest', hi: 'शाही मुकुट पेटी' },
    isGrandPrize: true,
  },
];

export interface CheckInBadgeDef {
  id: string;
  streakRequired: number;
  tier: BadgeTier;
  emoji: string;
  bonusXp: number;
  title: LocalizedText;
  description: LocalizedText;
}

export const CHECK_IN_BADGES: CheckInBadgeDef[] = [
  {
    id: 'checkin-first-day',
    streakRequired: 1,
    tier: 'bronze',
    emoji: '🪔',
    bonusXp: 15,
    title: { en: 'First Check-In', hi: 'पहली उपस्थिति' },
    description: {
      en: 'Started your daily learning streak on Bharat QuizVerse!',
      hi: 'भारत क्विज़वर्स पर अपनी दैनिक उपस्थिति स्ट्रीक की शुरुआत की!',
    },
  },
  {
    id: 'checkin-3-day',
    streakRequired: 3,
    tier: 'silver',
    emoji: '🔥',
    bonusXp: 50,
    title: { en: 'Streak Starter', hi: 'स्ट्रीक आरंभकर्ता' },
    description: {
      en: 'Checked in 3 days in a row and lit the flame of consistency.',
      hi: 'लगातार 3 दिन चेक-इन कर नियमितता की ज्योति जलाई।',
    },
  },
  {
    id: 'checkin-7-day',
    streakRequired: 7,
    tier: 'gold',
    emoji: '👑',
    bonusXp: 120,
    title: { en: 'Weekly Champion', hi: 'साप्ताहिक विजेता' },
    description: {
      en: 'Completed a full 7-day check-in cycle and unlocked the Royal Chest.',
      hi: 'पूरा 7-दिवसीय चेक-इन चक्र पूरा कर शाही पेटी अनलॉक की।',
    },
  },
  {
    id: 'checkin-14-day',
    streakRequired: 14,
    tier: 'gold',
    emoji: '🌟',
    bonusXp: 250,
    title: { en: 'Fortnight Devotee', hi: 'पाक्षिक साधक' },
    description: {
      en: 'Kept a 14-day streak shining bright with unwavering dedication.',
      hi: 'अटूट लगन के साथ लगातार 14 दिनों तक चेक-इन जारी रखा।',
    },
  },
  {
    id: 'checkin-30-day',
    streakRequired: 30,
    tier: 'diamond',
    emoji: '💎',
    bonusXp: 500,
    title: { en: 'Bharat Legend', hi: 'भारत किंवदंती' },
    description: {
      en: 'Reached an extraordinary 30-day daily check-in streak!',
      hi: 'असाधारण 30-दिवसीय दैनिक चेक-इन स्ट्रीक हासिल की!',
    },
  },
];

export interface CheckInState {
  version: 1;
  currentStreak: number;
  longestStreak: number;
  totalCheckIns: number;
  totalXp: number;
  lastCheckInDate: string | null;
  checkedInDates: string[];
  unlockedBadgeIds: Record<string, string>; // badgeId -> ISO timestamp
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface BadgeCelebrationItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  tier: BadgeTier;
  emoji: string;
  xpAwarded?: number;
  streakCount?: number;
  kind: 'badge' | 'check-in' | 'badge-preview';
  unlockedAt?: string | null;
  requirementLabel?: LocalizedText;
}

export function createEmptyCheckInState(): CheckInState {
  return {
    version: 1,
    currentStreak: 0,
    longestStreak: 0,
    totalCheckIns: 0,
    totalXp: 0,
    lastCheckInDate: null,
    checkedInDates: [],
    unlockedBadgeIds: {},
  };
}

function parseLocalDate(dateKey: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const dt = new Date(year, month - 1, day);
  if (dt.getFullYear() !== year || dt.getMonth() !== month - 1 || dt.getDate() !== day) {
    return null;
  }
  return dt;
}

function getPrevDateKey(dateKey: string): string | null {
  const dt = parseLocalDate(dateKey);
  if (!dt) return null;
  dt.setDate(dt.getDate() - 1);
  return getLocalDateKey(dt);
}

function normalizeCheckInState(raw: unknown): CheckInState {
  if (!raw || typeof raw !== 'object') return createEmptyCheckInState();
  const obj = raw as Partial<CheckInState>;
  const dates = Array.isArray(obj.checkedInDates)
    ? Array.from(
        new Set(
          obj.checkedInDates.filter(
            (d): d is string => typeof d === 'string' && parseLocalDate(d) !== null,
          ),
        ),
      ).sort()
    : [];
  const lastDate = dates.length > 0 ? dates[dates.length - 1] : null;
  const unlockedBadgeIds: Record<string, string> = {};
  if (obj.unlockedBadgeIds && typeof obj.unlockedBadgeIds === 'object') {
    for (const [id, ts] of Object.entries(obj.unlockedBadgeIds)) {
      if (typeof id === 'string' && typeof ts === 'string') {
        unlockedBadgeIds[id] = ts;
      }
    }
  }
  return {
    version: 1,
    currentStreak:
      typeof obj.currentStreak === 'number' && Number.isFinite(obj.currentStreak) && obj.currentStreak >= 0
        ? Math.floor(obj.currentStreak)
        : 0,
    longestStreak:
      typeof obj.longestStreak === 'number' && Number.isFinite(obj.longestStreak) && obj.longestStreak >= 0
        ? Math.floor(obj.longestStreak)
        : 0,
    totalCheckIns:
      typeof obj.totalCheckIns === 'number' && Number.isFinite(obj.totalCheckIns) && obj.totalCheckIns >= 0
        ? Math.floor(obj.totalCheckIns)
        : dates.length,
    totalXp:
      typeof obj.totalXp === 'number' && Number.isFinite(obj.totalXp) && obj.totalXp >= 0
        ? Math.floor(obj.totalXp)
        : 0,
    lastCheckInDate: lastDate,
    checkedInDates: dates,
    unlockedBadgeIds,
  };
}

function getStorage(storage?: StorageLike | null): StorageLike | null {
  if (storage !== undefined) return storage;
  if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
    return window.localStorage;
  }
  return null;
}

export function loadCheckInState(storage?: StorageLike | null): CheckInState {
  const store = getStorage(storage);
  if (!store) return createEmptyCheckInState();
  try {
    const raw = store.getItem(CHECK_IN_STORAGE_KEY);
    if (!raw) return createEmptyCheckInState();
    return normalizeCheckInState(JSON.parse(raw));
  } catch {
    return createEmptyCheckInState();
  }
}

export function saveCheckInState(state: CheckInState, storage?: StorageLike | null): void {
  const store = getStorage(storage);
  if (!store) return;
  try {
    store.setItem(CHECK_IN_STORAGE_KEY, JSON.stringify(state));
    if (storage === undefined && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(CHECK_IN_EVENT));
    }
  } catch {
    // Ignore storage quota / private mode restrictions
  }
}

export function subscribeToCheckIn(onChange: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handleCustom = () => onChange();
  const handleStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === CHECK_IN_STORAGE_KEY) onChange();
  };
  window.addEventListener(CHECK_IN_EVENT, handleCustom);
  window.addEventListener('storage', handleStorage);
  return () => {
    window.removeEventListener(CHECK_IN_EVENT, handleCustom);
    window.removeEventListener('storage', handleStorage);
  };
}

/** Event bus to trigger interactive badge/reward celebration popups globally */
export function emitBadgeCelebration(items: BadgeCelebrationItem[]): void {
  if (typeof window === 'undefined' || items.length === 0) return;
  window.dispatchEvent(new CustomEvent<BadgeCelebrationItem[]>(BADGE_POPUP_EVENT, { detail: items }));
}

export function subscribeToBadgeCelebrations(
  handler: (items: BadgeCelebrationItem[]) => void,
): () => void {
  if (typeof window === 'undefined') return () => {};
  const listener = (e: Event) => {
    const custom = e as CustomEvent<BadgeCelebrationItem[]>;
    if (Array.isArray(custom.detail) && custom.detail.length > 0) {
      handler(custom.detail);
    }
  };
  window.addEventListener(BADGE_POPUP_EVENT, listener);
  return () => window.removeEventListener(BADGE_POPUP_EVENT, listener);
}

export interface PerformCheckInResult {
  state: CheckInState;
  claimed: boolean;
  reward: CheckInRewardDay;
  bonusXpFromBadges: number;
  totalXpAwarded: number;
  newlyUnlockedBadges: CheckInBadgeDef[];
}

/** Pure reducer that claims today's daily check-in reward and unlocks streak badges. */
export function performDailyCheckIn(
  prevState: CheckInState,
  dateKey: string = getLocalDateKey(),
  timestamp: string = new Date().toISOString(),
): PerformCheckInResult {
  const checkedSet = new Set(prevState.checkedInDates);
  const yesterdayKey = getPrevDateKey(dateKey);

  // Prevent double claiming on the same local calendar day
  if (checkedSet.has(dateKey) || !parseLocalDate(dateKey)) {
    const cycleDay = Math.max(1, ((Math.max(1, prevState.currentStreak) - 1) % 7) + 1);
    return {
      state: prevState,
      claimed: false,
      reward: CHECK_IN_REWARD_CYCLE[cycleDay - 1],
      bonusXpFromBadges: 0,
      totalXpAwarded: 0,
      newlyUnlockedBadges: [],
    };
  }

  const continuedStreak = Boolean(yesterdayKey && checkedSet.has(yesterdayKey));
  const nextStreak = continuedStreak ? prevState.currentStreak + 1 : 1;
  const nextLongest = Math.max(prevState.longestStreak, nextStreak);
  const cycleDay = ((nextStreak - 1) % 7) + 1;
  const reward = CHECK_IN_REWARD_CYCLE[cycleDay - 1];

  const unlockedMap = { ...prevState.unlockedBadgeIds };
  const newlyUnlockedBadges: CheckInBadgeDef[] = [];
  let bonusXpFromBadges = 0;

  for (const badge of CHECK_IN_BADGES) {
    if (nextLongest >= badge.streakRequired && !unlockedMap[badge.id]) {
      unlockedMap[badge.id] = timestamp;
      newlyUnlockedBadges.push(badge);
      bonusXpFromBadges += badge.bonusXp;
    }
  }

  const totalXpAwarded = reward.xp + bonusXpFromBadges;
  checkedSet.add(dateKey);

  const nextState: CheckInState = {
    version: 1,
    currentStreak: nextStreak,
    longestStreak: nextLongest,
    totalCheckIns: prevState.totalCheckIns + 1,
    totalXp: prevState.totalXp + totalXpAwarded,
    lastCheckInDate: dateKey,
    checkedInDates: Array.from(checkedSet).sort(),
    unlockedBadgeIds: unlockedMap,
  };

  return {
    state: nextState,
    claimed: true,
    reward,
    bonusXpFromBadges,
    totalXpAwarded,
    newlyUnlockedBadges,
  };
}

export function claimAndSaveDailyCheckIn(
  dateKey: string = getLocalDateKey(),
  storage?: StorageLike | null,
): PerformCheckInResult {
  const current = loadCheckInState(storage);
  const result = performDailyCheckIn(current, dateKey);
  if (result.claimed) {
    saveCheckInState(result.state, storage);
  }
  return result;
}

export interface CheckInSlotView {
  reward: CheckInRewardDay;
  status: 'claimed' | 'today' | 'upcoming';
}

export interface CheckInSummary {
  canCheckInToday: boolean;
  checkedInToday: boolean;
  activeStreak: number;
  longestStreak: number;
  totalCheckIns: number;
  totalXp: number;
  todayReward: CheckInRewardDay;
  slots: CheckInSlotView[];
  badges: Array<CheckInBadgeDef & { isUnlocked: boolean; unlockedAt: string | null; progress: number }>;
  nextBadge: (CheckInBadgeDef & { progress: number }) | null;
}

export function getCheckInSummary(
  state: CheckInState,
  todayKey: string = getLocalDateKey(),
): CheckInSummary {
  const checkedSet = new Set(state.checkedInDates);
  const checkedInToday = checkedSet.has(todayKey);
  const yesterdayKey = getPrevDateKey(todayKey);
  const continuedFromYesterday = Boolean(yesterdayKey && checkedSet.has(yesterdayKey));

  let activeStreak = 0;
  if (checkedInToday) {
    activeStreak = Math.max(1, state.currentStreak);
  } else if (continuedFromYesterday) {
    activeStreak = state.currentStreak;
  }

  const nextStreakIfClaimed = checkedInToday ? activeStreak : activeStreak + 1;
  const activeCycleDay = ((Math.max(1, nextStreakIfClaimed) - 1) % 7) + 1;
  const todayReward = CHECK_IN_REWARD_CYCLE[activeCycleDay - 1];

  const slots: CheckInSlotView[] = CHECK_IN_REWARD_CYCLE.map((reward) => {
    if (checkedInToday) {
      return {
        reward,
        status: reward.day <= activeCycleDay ? 'claimed' : 'upcoming',
      };
    }
    if (reward.day < activeCycleDay) {
      return { reward, status: 'claimed' };
    }
    if (reward.day === activeCycleDay) {
      return { reward, status: 'today' };
    }
    return { reward, status: 'upcoming' };
  });

  const bestStreak = Math.max(state.longestStreak, activeStreak);
  const badges = CHECK_IN_BADGES.map((def) => {
    const unlockedAt = state.unlockedBadgeIds[def.id] ?? null;
    const isUnlocked = Boolean(unlockedAt) || bestStreak >= def.streakRequired;
    const progress = isUnlocked
      ? 100
      : Math.min(100, Math.round((activeStreak / def.streakRequired) * 100));
    return {
      ...def,
      isUnlocked,
      unlockedAt,
      progress,
    };
  });

  const lockedNext = badges.find((b) => !b.isUnlocked) ?? null;

  return {
    canCheckInToday: !checkedInToday,
    checkedInToday,
    activeStreak,
    longestStreak: state.longestStreak,
    totalCheckIns: state.totalCheckIns,
    totalXp: state.totalXp,
    todayReward,
    slots,
    badges,
    nextBadge: lockedNext,
  };
}
