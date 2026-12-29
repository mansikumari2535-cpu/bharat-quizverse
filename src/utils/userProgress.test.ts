import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clearUserProgress,
  createEmptyProgress,
  getDisplayStreak,
  getRecentStreakDays,
  loadUserProgress,
  recordAndSaveQuizCompletion,
  recordCompletionWithHighlights,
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

test('getRecentStreakDays builds ordered 14-day calendar cells with completion state', () => {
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
    dateKey: '2026-12-12',
  });

  const days = getRecentStreakDays(state, '2026-12-12', 14);
  assert.equal(days.length, 14);
  assert.equal(days[0].dateKey, '2026-11-29');
  assert.equal(days[13].dateKey, '2026-12-12');
  assert.equal(days[13].isToday, true);
  assert.equal(days[13].isCompleted, true);
  assert.equal(days[11].dateKey, '2026-12-10');
  assert.equal(days[11].isCompleted, true);
  assert.equal(days[12].dateKey, '2026-12-11');
  assert.equal(days[12].isCompleted, false);
});

test('recordCompletionWithHighlights detects first high score, improvements, and newly unlocked badges', () => {
  const storage = createMemoryStorage();

  // First completion on indian-food with 4/6 -> high score + first-step badge
  const run1 = recordCompletionWithHighlights(
    {
      mode: 'indian-food',
      correctCount: 4,
      totalQuestions: 6,
      dateKey: '2026-12-12',
    },
    storage,
  );
  assert.equal(run1.isNewHighScore, true);
  assert.equal(run1.previousBestPercentage, null);
  assert.ok(run1.newlyUnlockedBadgeIds.includes('first-step'));
  assert.equal(run1.newlyUnlockedBadgeIds.includes('foodie-expert'), false);

  // Lower score on replay -> NOT a new high score, no duplicate first-step badge
  const run2 = recordCompletionWithHighlights(
    {
      mode: 'indian-food',
      correctCount: 3,
      totalQuestions: 6,
      dateKey: '2026-12-12',
    },
    storage,
  );
  assert.equal(run2.isNewHighScore, false);
  assert.equal(run2.previousBestPercentage, 67);
  assert.equal(run2.newlyUnlockedBadgeIds.includes('first-step'), false);

  // Higher score (6/6 = 100%) -> new high score + foodie-expert & perfect-harmony unlocked
  const run3 = recordCompletionWithHighlights(
    {
      mode: 'indian-food',
      correctCount: 6,
      totalQuestions: 6,
      dateKey: '2026-12-12',
    },
    storage,
  );
  assert.equal(run3.isNewHighScore, true);
  assert.equal(run3.previousBestPercentage, 67);
  assert.ok(run3.newlyUnlockedBadgeIds.includes('foodie-expert'));
  assert.ok(run3.newlyUnlockedBadgeIds.includes('perfect-harmony'));
  assert.equal(run3.newlyUnlockedBadgeIds.includes('first-step'), false);
});

test('retains up to 50 quiz history records and normalizes historical fields on reload', () => {
  const storage = createMemoryStorage();
  for (let i = 1; i <= 55; i += 1) {
    recordAndSaveQuizCompletion(
      {
        mode: i % 2 === 0 ? 'india-gk' : 'indian-food',
        correctCount: (i % 6) + 1,
        totalQuestions: 6,
        dateKey: `2026-12-${String((i % 28) + 1).padStart(2, '0')}`,
      },
      storage,
    );
  }

  const loaded = loadUserProgress(storage);
  assert.equal(loaded.totalQuizzesCompleted, 55);
  assert.equal(loaded.recentHistory.length, 50);
  assert.equal(typeof loaded.recentHistory[0].percentage, 'number');
  assert.ok(['master', 'explorer', 'learner'].includes(loaded.recentHistory[0].band));
});

