import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateUserBadges,
  computeProfileStats,
  BADGE_DEFINITIONS,
} from './achievementBadges';
import { createEmptyProgress, recordQuizCompletion } from './userProgress';

test('evaluateUserBadges starts with zero unlocked on clean state', () => {
  const empty = createEmptyProgress();
  const res = evaluateUserBadges(empty);

  assert.equal(res.unlockedCount, 0);
  assert.equal(res.totalCount, BADGE_DEFINITIONS.length);
  assert.equal(res.newlyUnlockedIds.length, 0);

  const historyBuff = res.badges.find((b) => b.id === 'history-buff');
  assert.ok(historyBuff);
  assert.equal(historyBuff.isUnlocked, false);
  assert.equal(historyBuff.title.en, 'History Buff');
  assert.equal(historyBuff.title.hi, 'इतिहास मर्मज्ञ');
});

test('first-step and foodie-expert unlock accurately after Indian Food quiz', () => {
  let state = createEmptyProgress();

  state = recordQuizCompletion(state, {
    mode: 'indian-food',
    correctCount: 5,
    totalQuestions: 6, // 83%
    dateKey: '2026-12-15',
  });

  const res = evaluateUserBadges(state);
  const firstStep = res.badges.find((b) => b.id === 'first-step');
  const foodie = res.badges.find((b) => b.id === 'foodie-expert');
  const history = res.badges.find((b) => b.id === 'history-buff');

  assert.ok(firstStep?.isUnlocked);
  assert.ok(foodie?.isUnlocked);
  assert.equal(history?.isUnlocked, false);
  assert.ok(state.unlockedBadges?.['foodie-expert']);
  assert.ok(state.unlockedBadges?.['first-step']);
});

test('history-buff unlocks upon scoring 80%+ in india-gk', () => {
  let state = createEmptyProgress();

  state = recordQuizCompletion(state, {
    mode: 'india-gk',
    correctCount: 6,
    totalQuestions: 6, // 100%
    dateKey: '2026-12-15',
  });

  const res = evaluateUserBadges(state);
  const historyBuff = res.badges.find((b) => b.id === 'history-buff');
  const perfectHarmony = res.badges.find((b) => b.id === 'perfect-harmony');

  assert.ok(historyBuff?.isUnlocked);
  assert.ok(perfectHarmony?.isUnlocked);
});

test('daily-devotee unlocks when streak reaches 3 days', () => {
  let state = createEmptyProgress();

  state = recordQuizCompletion(state, {
    mode: 'daily',
    correctCount: 5,
    totalQuestions: 6,
    dateKey: '2026-12-10',
  });
  state = recordQuizCompletion(state, {
    mode: 'daily',
    correctCount: 5,
    totalQuestions: 6,
    dateKey: '2026-12-11',
  });
  state = recordQuizCompletion(state, {
    mode: 'daily',
    correctCount: 5,
    totalQuestions: 6,
    dateKey: '2026-12-12',
  });

  const res = evaluateUserBadges(state);
  const dailyDevotee = res.badges.find((b) => b.id === 'daily-devotee');
  assert.ok(dailyDevotee?.isUnlocked);
  assert.equal(dailyDevotee.currentMetric, 3);
});

test('computeProfileStats calculates accuracy and quizzes accurately', () => {
  let state = createEmptyProgress();

  state = recordQuizCompletion(state, {
    mode: 'guess-monument',
    correctCount: 4,
    totalQuestions: 6,
  });
  state = recordQuizCompletion(state, {
    mode: 'guess-state',
    correctCount: 6,
    totalQuestions: 6,
  });

  const stats = computeProfileStats(state);
  assert.equal(stats.totalQuizzes, 2);
  assert.equal(stats.totalAnswered, 12);
  assert.equal(stats.totalCorrect, 10);
  assert.equal(stats.averageAccuracy, 83); // 10/12 = 83.33%
});
