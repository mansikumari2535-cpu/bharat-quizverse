import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clearUserProgress,
  createEmptyProgress,
  getDisplayStreak,
  loadUserProgress,
  recordAndSaveQuizCompletion,
  recordQuizCompletion,
  USER_PROGRESS_STORAGE_KEY,
  type StorageLike,
} from './userProgress';

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike {
  const store = new Map<string, string>(Object.entries(initial));
  return {
    getItem(key) {
      return store.get(key) ?? null;
    },
    setItem(key, value) {
      store.set(key, value);
    },
    removeItem(key) {
      store.delete(key);
    },
  };
}

test('recordQuizCompletion tracks scores, best results, and consecutive daily streaks', () => {
  let state = createEmptyProgress();

  // Day 1 daily completion
  state = recordQuizCompletion(state, {
    mode: 'daily',
    correctCount: 4,
    totalQuestions: 6,
    dateKey: '2026-12-10',
    timestamp: '2026-12-10T10:00:00.000Z',
  });
  assert.equal(state.totalQuizzesCompleted, 1);
  assert.equal(state.dailyStreak.current, 1);
  assert.equal(state.dailyStreak.longest, 1);
  assert.equal(state.modeStats.daily?.bestScore, 4);

  // Same-day replay improves best score but does not double-count streak day
  state = recordQuizCompletion(state, {
    mode: 'daily',
    correctCount: 6,
    totalQuestions: 6,
    dateKey: '2026-12-10',
    timestamp: '2026-12-10T11:00:00.000Z',
  });
  assert.equal(state.totalQuizzesCompleted, 2);
  assert.equal(state.dailyStreak.current, 1);
  assert.equal(state.modeStats.daily?.attempts, 2);
  assert.equal(state.modeStats.daily?.bestScore, 6);
  assert.equal(state.modeStats.daily?.bestPercentage, 100);

  // Day 2 consecutive daily completion increments streak to 2
  state = recordQuizCompletion(state, {
    mode: 'daily',
    correctCount: 5,
    totalQuestions: 6,
    dateKey: '2026-12-11',
    timestamp: '2026-12-11T09:00:00.000Z',
  });
  assert.equal(state.dailyStreak.current, 2);
  assert.equal(state.dailyStreak.longest, 2);

  // Non-daily mode increments totals without changing daily streak
  state = recordQuizCompletion(state, {
    mode: 'india-gk',
    correctCount: 5,
    totalQuestions: 6,
    dateKey: '2026-12-11',
    timestamp: '2026-12-11T09:30:00.000Z',
  });
  assert.equal(state.totalQuizzesCompleted, 4);
  assert.equal(state.dailyStreak.current, 2);
  assert.equal(state.modeStats['india-gk']?.bestScore, 5);

  // Gap of 2 days breaks active streak but preserves longest streak
  state = recordQuizCompletion(state, {
    mode: 'daily',
    correctCount: 4,
    totalQuestions: 6,
    dateKey: '2026-12-14',
    timestamp: '2026-12-14T09:00:00.000Z',
  });
  assert.equal(state.dailyStreak.current, 1);
  assert.equal(state.dailyStreak.longest, 2);
});

test('getDisplayStreak preserves yesterday streak until today ends', () => {
  let state = createEmptyProgress();
  state = recordQuizCompletion(state, {
    mode: 'daily',
    correctCount: 5,
    totalQuestions: 6,
    dateKey: '2026-12-10',
  });
  state = recordQuizCompletion(state, {
    mode: 'daily',
    correctCount: 6,
    totalQuestions: 6,
    dateKey: '2026-12-11',
  });

  // Checking on 2026-12-12 before playing today still shows active 2-day streak
  const beforeToday = getDisplayStreak(state, '2026-12-12');
  assert.equal(beforeToday.activeStreak, 2);
  assert.equal(beforeToday.completedToday, false);

  // Checking on 2026-12-13 after missing 2026-12-12 shows 0 active, 2 longest
  const afterMiss = getDisplayStreak(state, '2026-12-13');
  assert.equal(afterMiss.activeStreak, 0);
  assert.equal(afterMiss.longestStreak, 2);
});

test('loadUserProgress recovers gracefully from malformed JSON and clears cleanly', () => {
  const brokenStorage = createMemoryStorage({
    [USER_PROGRESS_STORAGE_KEY]: '{not-valid-json',
  });
  const recovered = loadUserProgress(brokenStorage);
  assert.equal(recovered.totalQuizzesCompleted, 0);

  const saved = recordAndSaveQuizCompletion(
    {
      mode: 'indian-food',
      correctCount: 6,
      totalQuestions: 6,
      dateKey: '2026-12-12',
    },
    brokenStorage,
  );
  assert.equal(saved.totalQuizzesCompleted, 1);

  const reloaded = loadUserProgress(brokenStorage);
  assert.equal(reloaded.modeStats['indian-food']?.bestScore, 6);

  const cleared = clearUserProgress(brokenStorage);
  assert.equal(cleared.totalQuizzesCompleted, 0);
  assert.equal(loadUserProgress(brokenStorage).totalQuizzesCompleted, 0);
});
