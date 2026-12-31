import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateUserBadges,
  computeHistoricalStats,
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
  assert.equal(foodie?.title.en, 'Foodie Explorer');
  assert.equal(foodie?.title.hi, 'व्यंजन अन्वेषक');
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

test('computeHistoricalStats computes bestAttempt, mostPlayedMode, bandCounts, activeDays, and trend', () => {
  let state = createEmptyProgress();

  // Older runs (lower scores)
  state = recordQuizCompletion(state, {
    mode: 'india-gk',
    correctCount: 2,
    totalQuestions: 6, // 33% learner
    dateKey: '2026-12-10',
    timestamp: '2026-12-10T10:00:00.000Z',
  });
  state = recordQuizCompletion(state, {
    mode: 'indian-food',
    correctCount: 3,
    totalQuestions: 6, // 50% explorer
    dateKey: '2026-12-11',
    timestamp: '2026-12-11T10:00:00.000Z',
  });
  state = recordQuizCompletion(state, {
    mode: 'india-gk',
    correctCount: 4,
    totalQuestions: 6, // 67% explorer
    dateKey: '2026-12-12',
    timestamp: '2026-12-12T10:00:00.000Z',
  });

  // Recent 3 runs (higher scores)
  state = recordQuizCompletion(state, {
    mode: 'india-gk',
    correctCount: 5,
    totalQuestions: 6, // 83% master
    dateKey: '2026-12-13',
    timestamp: '2026-12-13T10:00:00.000Z',
  });
  state = recordQuizCompletion(state, {
    mode: 'guess-monument',
    correctCount: 6,
    totalQuestions: 6, // 100% master
    dateKey: '2026-12-14',
    timestamp: '2026-12-14T10:00:00.000Z',
  });
  state = recordQuizCompletion(state, {
    mode: 'indian-food',
    correctCount: 5,
    totalQuestions: 6, // 83% master
    dateKey: '2026-12-14',
    timestamp: '2026-12-14T11:00:00.000Z',
  });

  const hist = computeHistoricalStats(state);
  assert.equal(hist.bestAttempt?.mode, 'guess-monument');
  assert.equal(hist.bestAttempt?.percentage, 100);
  assert.equal(hist.mostPlayedMode?.mode, 'india-gk');
  assert.equal(hist.mostPlayedMode?.attempts, 3);
  assert.equal(hist.activeDaysCount, 5);
  assert.deepEqual(hist.bandCounts, { master: 3, explorer: 2, learner: 1 });
  // Recent avg (83,100,83)=88.67 vs prior avg (67,50,33)=50 -> +39
  assert.ok(hist.recentTrendDelta !== null && hist.recentTrendDelta > 30);
  assert.equal(hist.chronologicalTrend.length, 6);
  assert.equal(hist.chronologicalTrend[0].dateKey, '2026-12-10');
  assert.equal(hist.chronologicalTrend[5].dateKey, '2026-12-14');
});

test('expanded badge system has 20 unique badges with XP and valid categories', async () => {
  const {
    computeBadgeXp,
    getBadgeTierSummary,
    getBadgeCollectorRank,
    getNextClosestBadges,
  } = await import('./achievementBadges');

  assert.equal(BADGE_DEFINITIONS.length, 20);
  const ids = new Set(BADGE_DEFINITIONS.map((b) => b.id));
  assert.equal(ids.size, 20);

  const empty = createEmptyProgress();
  const res = evaluateUserBadges(empty);
  const xp = computeBadgeXp(res.badges);
  assert.equal(xp.earnedXp, 0);
  assert.ok(xp.totalXp > 1500);

  const tiers = getBadgeTierSummary(res.badges);
  assert.equal(
    tiers.bronze.total + tiers.silver.total + tiers.gold.total + tiers.diamond.total,
    20,
  );
  assert.equal(getBadgeCollectorRank(0, 20).en, 'New Explorer');
  assert.equal(getBadgeCollectorRank(18, 20).en, 'Grand Archivist');
  assert.equal(getNextClosestBadges(res.badges, 3).length, 3);
});

test('recordArticleRead unlocks Knowledge Hub reading badges progressively', async () => {
  const { recordArticleRead } = await import('./userProgress');
  let state = createEmptyProgress();

  const r1 = recordArticleRead(state, 'indian-states-and-capitals');
  assert.equal(r1.isNewlyRead, true);
  assert.ok(r1.newlyUnlockedBadgeIds.includes('knowledge-seeker'));
  state = r1.state;

  // Duplicate read should not re-trigger badge
  const dup = recordArticleRead(state, 'indian-states-and-capitals');
  assert.equal(dup.isNewlyRead, false);
  assert.equal(dup.newlyUnlockedBadgeIds.length, 0);

  state = recordArticleRead(state, 'famous-monuments-of-india').state;
  state = recordArticleRead(state, 'major-indian-festivals').state;
  const r4 = recordArticleRead(state, 'indian-culture-and-traditions');
  assert.ok(r4.newlyUnlockedBadgeIds.includes('avid-reader'));
  state = r4.state;

  state = recordArticleRead(state, 'geography-of-india').state;
  state = recordArticleRead(state, 'milestones-of-indian-history').state;
  state = recordArticleRead(state, 'regional-cuisines-of-india').state;
  const r8 = recordArticleRead(state, 'indian-constitution-and-science');
  assert.ok(r8.newlyUnlockedBadgeIds.includes('encyclopedia-master'));
});

