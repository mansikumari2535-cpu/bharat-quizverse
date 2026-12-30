import assert from 'node:assert/strict';
import test from 'node:test';
import type { UserProgressState } from '../types/bharat.ts';
import { createEmptyCheckInState } from './dailyCheckIn.ts';
import {
  clampInt,
  computeLocalLeaderboardMetrics,
  sanitizeAvatarEmoji,
  sanitizeDisplayName,
  sortLeaderboardEntries,
  type LeaderboardEntry,
} from './leaderboard.ts';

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
  };
  const checkIn = {
    ...createEmptyCheckInState(),
    totalXp: 240,
    currentStreak: 5,
    longestStreak: 5,
  };

  const metrics = computeLocalLeaderboardMetrics(progress, checkIn, 4, 5);
  assert.equal(metrics.bestPercentage, 100);
  assert.equal(metrics.totalQuizzes, 8);
  assert.equal(metrics.totalCorrect, 40);
  assert.equal(metrics.currentStreak, 4);
  assert.equal(metrics.longestStreak, 6);
  assert.equal(metrics.checkInStreak, 5);
  // 240 (check-in) + 40 * 10 (correct) + 8 * 25 (quizzes) = 840
  assert.equal(metrics.totalXp, 840);
});

test('sortLeaderboardEntries ranks correctly by score, streak, and xp with tie-breakers', () => {
  const sample: LeaderboardEntry[] = [
    {
      userId: 'u1',
      displayName: 'Aarav',
      avatarEmoji: '🦚',
      bestPercentage: 85,
      totalQuizzes: 5,
      totalCorrect: 25,
      currentStreak: 12,
      longestStreak: 14,
      checkInStreak: 8,
      totalXp: 900,
      isPublic: true,
    },
    {
      userId: 'u2',
      displayName: 'Diya',
      avatarEmoji: '🪔',
      bestPercentage: 100,
      totalQuizzes: 4,
      totalCorrect: 20,
      currentStreak: 2,
      longestStreak: 3,
      checkInStreak: 3,
      totalXp: 500,
      isPublic: true,
    },
    {
      userId: 'u3',
      displayName: 'Kabir',
      avatarEmoji: '🐅',
      bestPercentage: 100,
      totalQuizzes: 10,
      totalCorrect: 55,
      currentStreak: 4,
      longestStreak: 7,
      checkInStreak: 6,
      totalXp: 1500,
      isPublic: true,
    },
  ];

  assert.deepEqual(
    sortLeaderboardEntries(sample, 'score').map((e) => e.userId),
    ['u3', 'u2', 'u1'],
  );
  assert.deepEqual(
    sortLeaderboardEntries(sample, 'streak').map((e) => e.userId),
    ['u1', 'u3', 'u2'],
  );
  assert.deepEqual(
    sortLeaderboardEntries(sample, 'xp').map((e) => e.userId),
    ['u3', 'u1', 'u2'],
  );
});
