import assert from 'node:assert/strict';
import test from 'node:test';
import type { UserProgressState } from '../types/bharat.ts';
import { createEmptyCheckInState } from './dailyCheckIn.ts';
import {
  clampInt,
  computeLocalLeaderboardMetrics,
  formatRegionBadge,
  getEffectiveWeeklyXp,
  sanitizeAvatarEmoji,
  sanitizeDisplayName,
  sanitizeRegionTag,
  sanitizeWeekKey,
  sortLeaderboardEntries,
  type LeaderboardEntry,
} from './leaderboard.ts';
import { getIsoWeekKey, recordQuizCompletion, createEmptyProgress } from './userProgress.ts';

test('clampInt and sanitizers enforce Firestore blueprint bounds cleanly', () => {
  assert.equal(clampInt(150, 0, 100), 100);
  assert.equal(clampInt(-5, 0, 100), 0);
  assert.equal(clampInt(72.6, 0, 100), 73);
  assert.equal(clampInt(Number.NaN, 0, 100), 0);

  assert.equal(sanitizeDisplayName('   '), 'Bharat Learner');
  assert.equal(sanitizeDisplayName('Asha   Verma'), 'Asha Verma');
  assert.equal(sanitizeDisplayName('x'.repeat(80)).length, 40);
  assert.equal(sanitizeAvatarEmoji(''), '🦚');
  assert.equal(sanitizeAvatarEmoji('🪔'), '🪔');

  assert.equal(sanitizeRegionTag('in-mh'), 'IN-MH');
  assert.equal(sanitizeRegionTag('  us  '), 'US');
  assert.equal(sanitizeRegionTag('bad/../../x'), 'BADX');
  assert.equal(sanitizeRegionTag('!@#'), 'IN');
  assert.equal(sanitizeWeekKey('2026-W53'), '2026-W53');
  assert.match(sanitizeWeekKey('invalid'), /^[0-9]{4}-W[0-9]{2}$/);
  assert.equal(formatRegionBadge('IN-DL', 'en'), '🇮🇳 Delhi NCR');
});

test('getIsoWeekKey and weeklyStats reset automatically on Monday week rollover', () => {
  // 2026-12-27 is Sunday (Week 52 of 2026), 2026-12-28 is Monday (Week 53 of 2026)
  assert.equal(getIsoWeekKey('2026-12-27'), '2026-W52');
  assert.equal(getIsoWeekKey('2026-12-28'), '2026-W53');

  let state = createEmptyProgress();
  state = recordQuizCompletion(state, {
    mode: 'india-gk',
    correctCount: 5,
    totalQuestions: 6,
    dateKey: '2026-12-27',
    timestamp: '2026-12-27T10:00:00.000Z',
  });
  assert.equal(state.weeklyStats?.weekKey, '2026-W52');
  assert.equal(state.weeklyStats?.xpEarned, 75);

  state = recordQuizCompletion(state, {
    mode: 'guess-state',
    correctCount: 6,
    totalQuestions: 6,
    dateKey: '2026-12-28',
    timestamp: '2026-12-28T09:00:00.000Z',
  });
  assert.equal(state.weeklyStats?.weekKey, '2026-W53');
  assert.equal(state.weeklyStats?.quizzesCompleted, 1);
  assert.equal(state.weeklyStats?.xpEarned, 85);
});

test('computeLocalLeaderboardMetrics derives bounded score, streak, and XP values', () => {
  const progress: UserProgressState = {
    version: 1,
    totalQuizzesCompleted: 8,
    totalQuestionsAnswered: 48,
    totalCorrectAnswers: 40,
    dailyStreak: {
      current: 4,
      longest: 6,
      lastCompletedDate: '2026-12-30',
      completedDates: ['2026-12-27', '2026-12-28', '2026-12-29', '2026-12-30'],
    },
    modeStats: {
      'india-gk': {
        attempts: 5,
        bestScore: 5,
        bestTotal: 6,
        bestPercentage: 83,
        lastScore: 5,
        lastTotal: 6,
        lastPlayedAt: '2026-12-30T10:00:00.000Z',
      },
      'indian-food': {
        attempts: 3,
        bestScore: 6,
        bestTotal: 6,
        bestPercentage: 100,
        lastScore: 6,
        lastTotal: 6,
        lastPlayedAt: '2026-12-29T10:00:00.000Z',
      },
    },
    recentHistory: [],
    weeklyStats: {
      weekKey: '2026-W53',
      quizzesCompleted: 3,
      correctAnswers: 15,
      xpEarned: 225,
    },
  };
  const checkIn = {
    ...createEmptyCheckInState(),
    totalXp: 240,
    currentStreak: 5,
    longestStreak: 5,
    checkedInDates: ['2026-12-29', '2026-12-30'], // 2 days in 2026-W53 -> 80 XP
  };

  const metrics = computeLocalLeaderboardMetrics(progress, checkIn, 4, 5, '2026-12-30');
  assert.equal(metrics.bestPercentage, 100);
  assert.equal(metrics.totalQuizzes, 8);
  assert.equal(metrics.totalCorrect, 40);
  assert.equal(metrics.currentStreak, 4);
  assert.equal(metrics.longestStreak, 6);
  assert.equal(metrics.checkInStreak, 5);
  // 240 (check-in) + 40 * 10 (correct) + 8 * 25 (quizzes) = 840
  assert.equal(metrics.totalXp, 840);
  assert.equal(metrics.weekKey, '2026-W53');
  assert.equal(metrics.weeklyXp, 305);
});

test('sortLeaderboardEntries ranks correctly by score, weekly, streak, and xp with tie-breakers', () => {
  const sample: LeaderboardEntry[] = [
    {
      userId: 'u1',
      displayName: 'Aarav',
      avatarEmoji: '🦚',
      regionTag: 'IN-DL',
      bestPercentage: 85,
      totalQuizzes: 5,
      totalCorrect: 25,
      currentStreak: 12,
      longestStreak: 14,
      checkInStreak: 8,
      totalXp: 900,
      weeklyXp: 420,
      weekKey: '2026-W53',
      isPublic: true,
    },
    {
      userId: 'u2',
      displayName: 'Diya',
      avatarEmoji: '🪔',
      regionTag: 'IN-MH',
      bestPercentage: 100,
      totalQuizzes: 4,
      totalCorrect: 20,
      currentStreak: 2,
      longestStreak: 3,
      checkInStreak: 3,
      totalXp: 500,
      weeklyXp: 950, // Stale week! Should evaluate as 0 in 2026-W53
      weekKey: '2026-W52',
      isPublic: true,
    },
    {
      userId: 'u3',
      displayName: 'Kabir',
      avatarEmoji: '🐅',
      regionTag: 'US',
      bestPercentage: 100,
      totalQuizzes: 10,
      totalCorrect: 55,
      currentStreak: 4,
      longestStreak: 7,
      checkInStreak: 6,
      totalXp: 1500,
      weeklyXp: 310,
      weekKey: '2026-W53',
      isPublic: true,
    },
  ];

  assert.equal(getEffectiveWeeklyXp(sample[1], '2026-W53'), 0);
  assert.deepEqual(
    sortLeaderboardEntries(sample, 'score', '2026-W53').map((e) => e.userId),
    ['u3', 'u2', 'u1'],
  );
  assert.deepEqual(
    sortLeaderboardEntries(sample, 'weekly', '2026-W53').map((e) => e.userId),
    ['u1', 'u3', 'u2'],
  );
  assert.deepEqual(
    sortLeaderboardEntries(sample, 'streak', '2026-W53').map((e) => e.userId),
    ['u1', 'u3', 'u2'],
  );
  assert.deepEqual(
    sortLeaderboardEntries(sample, 'xp', '2026-W53').map((e) => e.userId),
    ['u3', 'u1', 'u2'],
  );
});
