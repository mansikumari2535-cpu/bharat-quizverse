import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addLocalScoreEntry,
  clearLocalLeaderboard,
  computePersonalBestSummary,
  getNextStreakMilestone,
  loadLocalLeaderboard,
  LOCAL_LEADERBOARD_STORAGE_KEY,
  MAX_LOCAL_LEADERBOARD_ENTRIES,
  qualifiesForTopTen,
  sanitizeInitials,
  saveLocalScoreAndNotify,
  type LocalScoreEntry,
} from './localLeaderboard';
import {
  createEmptyProgress,
  recordQuizCompletion,
  type StorageLike,
} from './userProgress';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => {
      map.set(k, v);
    },
    removeItem: (k) => {
      map.delete(k);
    },
  };
}

test('sanitizeInitials keeps up to 4 uppercase alphanumeric characters', () => {
  assert.equal(sanitizeInitials('  mk! '), 'MK');
  assert.equal(sanitizeInitials('a-b c d e'), 'ABCD');
  assert.equal(sanitizeInitials('r2d2x'), 'R2D2');
  assert.equal(sanitizeInitials('***'), '');
});

test('addLocalScoreEntry sorts by percentage, raw score, then recency and caps at 10', () => {
  let entries = addLocalScoreEntry([], {
    initials: 'aaa',
    mode: 'india-gk',
    score: 4,
    total: 6,
    createdAt: '2026-12-01T10:00:00.000Z',
    id: 'e1',
  }).entries;

  for (let i = 0; i < 12; i += 1) {
    const score = (i % 6) + 1;
    entries = addLocalScoreEntry(entries, {
      initials: `P${i}`,
      mode: i % 2 === 0 ? 'indian-food' : 'guess-state',
      score,
      total: 6,
      createdAt: `2026-12-${String(i + 2).padStart(2, '0')}T10:00:00.000Z`,
      id: `run-${i}`,
    }).entries;
  }

  assert.equal(entries.length, MAX_LOCAL_LEADERBOARD_ENTRIES);
  assert.equal(entries[0].score, 6);
  assert.equal(entries[0].percentage, 100);
  for (let i = 1; i < entries.length; i += 1) {
    assert.ok(entries[i - 1].percentage >= entries[i].percentage);
  }
});

test('qualifiesForTopTen detects when a score makes or misses Top 10', () => {
  let entries: LocalScoreEntry[] = [];
  for (let i = 0; i < 10; i += 1) {
    entries = addLocalScoreEntry(entries, {
      initials: `U${i}`,
      mode: 'daily',
      score: 5,
      total: 6, // 83%
      createdAt: `2026-12-0${i + 1}T10:00:00.000Z`,
    }).entries;
  }
  assert.equal(qualifiesForTopTen(entries, 4, 6), false); // 67% < 83%
  assert.equal(qualifiesForTopTen(entries, 6, 6), true); // 100% > 83%
  assert.equal(qualifiesForTopTen(entries, 5, 6), true); // tie at 83%, more recent
});

test('saveLocalScoreAndNotify, loadLocalLeaderboard, malformed recovery, and clear work', () => {
  const store = createMemoryStorage();
  assert.deepEqual(loadLocalLeaderboard(store), []);

  const res = saveLocalScoreAndNotify(
    {
      initials: 'mk',
      mode: 'guess-monument',
      score: 6,
      total: 6,
      dateKey: '2026-12-31',
      createdAt: '2026-12-31T08:00:00.000Z',
    },
    store,
  );
  assert.equal(res.rank, 1);
  assert.equal(res.savedEntry?.initials, 'MK');

  const loaded = loadLocalLeaderboard(store);
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].initials, 'MK');
  assert.equal(loaded[0].percentage, 100);

  // Malformed JSON recovers safely
  store.setItem(LOCAL_LEADERBOARD_STORAGE_KEY, '{broken json');
  assert.deepEqual(loadLocalLeaderboard(store), []);

  clearLocalLeaderboard(store);
  assert.deepEqual(loadLocalLeaderboard(store), []);
});

test('getNextStreakMilestone calculates next target, remaining days, and progress percentage', () => {
  assert.deepEqual(getNextStreakMilestone(0), { target: 3, remaining: 3, progressPct: 0 });
  assert.deepEqual(getNextStreakMilestone(2), { target: 3, remaining: 1, progressPct: 67 });
  assert.deepEqual(getNextStreakMilestone(3), { target: 7, remaining: 4, progressPct: 43 });
  assert.deepEqual(getNextStreakMilestone(7), { target: 14, remaining: 7, progressPct: 50 });
  assert.deepEqual(getNextStreakMilestone(100), { target: 150, remaining: 50, progressPct: 67 });
});

test('computePersonalBestSummary merges saved Top-10 entries and quiz history cleanly', () => {
  let progress = createEmptyProgress();
  assert.deepEqual(computePersonalBestSummary(progress, []), {
    overallBest: null,
    dailyBest: null,
  });

  progress = recordQuizCompletion(progress, {
    mode: 'daily',
    correctCount: 5,
    totalQuestions: 6,
    dateKey: '2026-12-30',
    timestamp: '2026-12-30T09:00:00.000Z',
  });
  progress = recordQuizCompletion(progress, {
    mode: 'indian-food',
    correctCount: 6,
    totalQuestions: 6,
    dateKey: '2026-12-31',
    timestamp: '2026-12-31T09:00:00.000Z',
  });

  const saved: LocalScoreEntry[] = [
    {
      id: 's1',
      initials: 'MK',
      mode: 'indian-food',
      score: 6,
      total: 6,
      percentage: 100,
      dateKey: '2026-12-31',
      createdAt: '2026-12-31T09:01:00.000Z',
    },
  ];

  const summary = computePersonalBestSummary(progress, saved);
  assert.equal(summary.overallBest?.percentage, 100);
  assert.equal(summary.overallBest?.initials, 'MK');
  assert.equal(summary.overallBest?.source, 'saved');
  assert.equal(summary.dailyBest?.mode, 'daily');
  assert.equal(summary.dailyBest?.score, 5);
  assert.equal(summary.dailyBest?.total, 6);
});

