import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CHECK_IN_STORAGE_KEY,
  claimAndSaveDailyCheckIn,
  createEmptyCheckInState,
  getCheckInSummary,
  loadCheckInState,
  performDailyCheckIn,
  type StorageLike,
} from './dailyCheckIn.ts';

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike {
  const map = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
    removeItem: (key) => {
      map.delete(key);
    },
  };
}

test('Day 1 check-in awards base XP and unlocks First Check-In badge bonus', () => {
  const initial = createEmptyCheckInState();
  const result = performDailyCheckIn(initial, '2026-12-20', '2026-12-20T09:00:00.000Z');

  assert.equal(result.claimed, true);
  assert.equal(result.reward.day, 1);
  assert.equal(result.reward.xp, 25);
  assert.equal(result.newlyUnlockedBadges.length, 1);
  assert.equal(result.newlyUnlockedBadges[0].id, 'checkin-first-day');
  assert.equal(result.bonusXpFromBadges, 15);
  assert.equal(result.totalXpAwarded, 40);
  assert.equal(result.state.currentStreak, 1);
  assert.equal(result.state.longestStreak, 1);
  assert.equal(result.state.totalCheckIns, 1);
  assert.equal(result.state.totalXp, 40);
  assert.equal(result.state.lastCheckInDate, '2026-12-20');
});

test('Prevents double check-in on the same local date', () => {
  const day1 = performDailyCheckIn(
    createEmptyCheckInState(),
    '2026-12-20',
    '2026-12-20T09:00:00.000Z',
  );
  const duplicate = performDailyCheckIn(
    day1.state,
    '2026-12-20',
    '2026-12-20T18:00:00.000Z',
  );

  assert.equal(duplicate.claimed, false);
  assert.equal(duplicate.totalXpAwarded, 0);
  assert.equal(duplicate.newlyUnlockedBadges.length, 0);
  assert.deepEqual(duplicate.state, day1.state);
});

test('Consecutive 3-day streak unlocks Streak Starter badge', () => {
  let state = createEmptyCheckInState();
  state = performDailyCheckIn(state, '2026-12-20', '2026-12-20T09:00:00.000Z').state;
  state = performDailyCheckIn(state, '2026-12-21', '2026-12-21T09:00:00.000Z').state;
  const day3 = performDailyCheckIn(state, '2026-12-22', '2026-12-22T09:00:00.000Z');

  assert.equal(day3.claimed, true);
  assert.equal(day3.state.currentStreak, 3);
  assert.equal(day3.state.longestStreak, 3);
  assert.equal(day3.reward.day, 3);
  assert.equal(day3.reward.xp, 60);
  assert.equal(day3.newlyUnlockedBadges.length, 1);
  assert.equal(day3.newlyUnlockedBadges[0].id, 'checkin-3-day');
  assert.equal(day3.bonusXpFromBadges, 50);
  assert.equal(day3.totalXpAwarded, 110);
});

test('Missed day resets currentStreak to 1 while preserving longestStreak and totalXp', () => {
  let state = createEmptyCheckInState();
  state = performDailyCheckIn(state, '2026-12-01', '2026-12-01T08:00:00.000Z').state;
  state = performDailyCheckIn(state, '2026-12-02', '2026-12-02T08:00:00.000Z').state;
  state = performDailyCheckIn(state, '2026-12-03', '2026-12-03T08:00:00.000Z').state;

  const xpBeforeGap = state.totalXp;
  const afterGap = performDailyCheckIn(state, '2026-12-05', '2026-12-05T08:00:00.000Z');

  assert.equal(afterGap.claimed, true);
  assert.equal(afterGap.state.currentStreak, 1);
  assert.equal(afterGap.state.longestStreak, 3);
  assert.equal(afterGap.state.totalCheckIns, 4);
  assert.equal(afterGap.reward.day, 1);
  assert.equal(afterGap.newlyUnlockedBadges.length, 0);
  assert.equal(afterGap.state.totalXp, xpBeforeGap + 25);
});

test('Day 7 awards Royal Crown Chest grand prize and unlocks Weekly Champion badge', () => {
  let state = createEmptyCheckInState();
  const dates = [
    '2026-12-10',
    '2026-12-11',
    '2026-12-12',
    '2026-12-13',
    '2026-12-14',
    '2026-12-15',
  ];
  for (const date of dates) {
    state = performDailyCheckIn(state, date, `${date}T09:00:00.000Z`).state;
  }

  const day7 = performDailyCheckIn(state, '2026-12-16', '2026-12-16T09:00:00.000Z');
  assert.equal(day7.claimed, true);
  assert.equal(day7.state.currentStreak, 7);
  assert.equal(day7.reward.day, 7);
  assert.equal(day7.reward.xp, 200);
  assert.equal(day7.reward.isGrandPrize, true);
  assert.equal(day7.newlyUnlockedBadges.length, 1);
  assert.equal(day7.newlyUnlockedBadges[0].id, 'checkin-7-day');
  assert.equal(day7.bonusXpFromBadges, 120);
  assert.equal(day7.totalXpAwarded, 320);

  // Day 8 wraps reward cycle cleanly back to day 1 while incrementing streak to 8
  const day8 = performDailyCheckIn(day7.state, '2026-12-17', '2026-12-17T09:00:00.000Z');
  assert.equal(day8.state.currentStreak, 8);
  assert.equal(day8.reward.day, 1);
  assert.equal(day8.reward.xp, 25);
});

test('loadCheckInState recovers from malformed JSON and claimAndSaveDailyCheckIn persists', () => {
  const brokenStorage = createMemoryStorage({
    [CHECK_IN_STORAGE_KEY]: '{not valid json',
  });
  const recovered = loadCheckInState(brokenStorage);
  assert.deepEqual(recovered, createEmptyCheckInState());

  const saved = claimAndSaveDailyCheckIn('2026-12-25', brokenStorage);
  assert.equal(saved.claimed, true);
  const reloaded = loadCheckInState(brokenStorage);
  assert.equal(reloaded.currentStreak, 1);
  assert.equal(reloaded.lastCheckInDate, '2026-12-25');
});

test('getCheckInSummary computes claimed, today, and upcoming slot statuses accurately', () => {
  let state = createEmptyCheckInState();
  state = performDailyCheckIn(state, '2026-12-20', '2026-12-20T09:00:00.000Z').state;
  state = performDailyCheckIn(state, '2026-12-21', '2026-12-21T09:00:00.000Z').state;

  // Viewing on Day 3 before claiming
  const beforeClaim = getCheckInSummary(state, '2026-12-22');
  assert.equal(beforeClaim.canCheckInToday, true);
  assert.equal(beforeClaim.checkedInToday, false);
  assert.equal(beforeClaim.activeStreak, 2);
  assert.equal(beforeClaim.todayReward.day, 3);
  assert.deepEqual(
    beforeClaim.slots.map((s) => s.status),
    ['claimed', 'claimed', 'today', 'upcoming', 'upcoming', 'upcoming', 'upcoming'],
  );
  assert.equal(beforeClaim.nextBadge?.id, 'checkin-3-day');

  // Viewing after claiming Day 2 on Day 2 itself
  const onDay2 = getCheckInSummary(state, '2026-12-21');
  assert.equal(onDay2.canCheckInToday, false);
  assert.equal(onDay2.checkedInToday, true);
  assert.deepEqual(
    onDay2.slots.map((s) => s.status),
    ['claimed', 'claimed', 'upcoming', 'upcoming', 'upcoming', 'upcoming', 'upcoming'],
  );
});
