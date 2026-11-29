import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildShareSummary,
  evaluateQuizAnswers,
  getQuestionsForMode,
  isValidQuizMode,
  selectDailyQuestions,
} from './quizEngine';
import { buildPath, parseRoute, switchLanguagePath } from './routing';
import type { QuizQuestion } from '../types/bharat';

const sampleQuestions: QuizQuestion[] = [
  {
    id: 'gk-1',
    mode: 'india-gk',
    category: 'history',
    motif: 'gk-constitution',
    prompt: { en: 'Q1', hi: 'प्र1' },
    options: { en: ['A', 'B', 'C', 'D'], hi: ['अ', 'ब', 'स', 'द'] },
    correctIndex: 1,
    explanation: { en: 'Exp 1', hi: 'व्याख्या 1' },
  },
  {
    id: 'state-1',
    mode: 'guess-state',
    category: 'states',
    motif: 'state-rajasthan',
    prompt: { en: 'Q2', hi: 'प्र2' },
    options: { en: ['A', 'B', 'C', 'D'], hi: ['अ', 'ब', 'स', 'द'] },
    correctIndex: 0,
    explanation: { en: 'Exp 2', hi: 'व्याख्या 2' },
  },
  {
    id: 'mon-1',
    mode: 'guess-monument',
    category: 'monuments',
    motif: 'taj-mahal',
    prompt: { en: 'Q3', hi: 'प्र3' },
    options: { en: ['A', 'B', 'C', 'D'], hi: ['अ', 'ब', 'स', 'द'] },
    correctIndex: 2,
    explanation: { en: 'Exp 3', hi: 'व्याख्या 3' },
  },
  {
    id: 'food-1',
    mode: 'indian-food',
    category: 'food',
    motif: 'masala-dosa',
    prompt: { en: 'Q4', hi: 'प्र4' },
    options: { en: ['A', 'B', 'C', 'D'], hi: ['अ', 'ब', 'स', 'द'] },
    correctIndex: 3,
    explanation: { en: 'Exp 4', hi: 'व्याख्या 4' },
  },
  {
    id: 'gk-2',
    mode: 'india-gk',
    category: 'geography',
    motif: 'gk-rivers',
    prompt: { en: 'Q5', hi: 'प्र5' },
    options: { en: ['A', 'B', 'C', 'D'], hi: ['अ', 'ब', 'स', 'द'] },
    correctIndex: 0,
    explanation: { en: 'Exp 5', hi: 'व्याख्या 5' },
  },
  {
    id: 'state-2',
    mode: 'guess-state',
    category: 'states',
    motif: 'state-kerala',
    prompt: { en: 'Q6', hi: 'प्र6' },
    options: { en: ['A', 'B', 'C', 'D'], hi: ['अ', 'ब', 'स', 'द'] },
    correctIndex: 1,
    explanation: { en: 'Exp 6', hi: 'व्याख्या 6' },
  },
  {
    id: 'mon-2',
    mode: 'guess-monument',
    category: 'monuments',
    motif: 'hawa-mahal',
    prompt: { en: 'Q7', hi: 'प्र7' },
    options: { en: ['A', 'B', 'C', 'D'], hi: ['अ', 'ब', 'स', 'द'] },
    correctIndex: 2,
    explanation: { en: 'Exp 7', hi: 'व्याख्या 7' },
  },
];

test('isValidQuizMode validates known modes only', () => {
  assert.equal(isValidQuizMode('daily'), true);
  assert.equal(isValidQuizMode('india-gk'), true);
  assert.equal(isValidQuizMode('guess-state'), true);
  assert.equal(isValidQuizMode('guess-monument'), true);
  assert.equal(isValidQuizMode('indian-food'), true);
  assert.equal(isValidQuizMode('unknown-mode'), false);
});

test('selectDailyQuestions returns deterministic set with cross-mode coverage', () => {
  const firstRun = selectDailyQuestions(sampleQuestions, '2026-11-28', 6);
  const secondRun = selectDailyQuestions(sampleQuestions, '2026-11-28', 6);
  assert.equal(firstRun.length, 6);
  assert.deepEqual(
    firstRun.map((q) => q.id),
    secondRun.map((q) => q.id),
  );
  const modesCovered = new Set(firstRun.map((q) => q.mode));
  assert.equal(modesCovered.size, 4);
});

test('getQuestionsForMode filters specific mode accurately', () => {
  const gk = getQuestionsForMode(sampleQuestions, 'india-gk', '2026-11-28');
  assert.equal(gk.length, 2);
  assert.ok(gk.every((q) => q.mode === 'india-gk'));
});

test('evaluateQuizAnswers computes score, percentage, and mastery band', () => {
  const subset = sampleQuestions.slice(0, 4);
  const fullScore = evaluateQuizAnswers(subset, {
    'gk-1': 1,
    'state-1': 0,
    'mon-1': 2,
    'food-1': 3,
  });
  assert.equal(fullScore.correctCount, 4);
  assert.equal(fullScore.totalQuestions, 4);
  assert.equal(fullScore.percentage, 100);
  assert.equal(fullScore.band, 'master');

  const partialScore = evaluateQuizAnswers(subset, {
    'gk-1': 1,
    'state-1': 0,
    'mon-1': 0,
    'food-1': 0,
  });
  assert.equal(partialScore.correctCount, 2);
  assert.equal(partialScore.percentage, 50);
  assert.equal(partialScore.band, 'explorer');
});

test('buildShareSummary renders bilingual share text', () => {
  const summary = { correctCount: 5, totalQuestions: 6, percentage: 83, band: 'master' as const };
  const en = buildShareSummary('Daily Challenge', summary, 'en', '2026-11-28');
  const hi = buildShareSummary('दैनिक चैलेंज', summary, 'hi', '2026-11-28');
  assert.match(en, /5\/6 \(83%\)/);
  assert.match(hi, /भारत क्विज़वर्स/);
});

test('routing helpers parse and switch English and Hindi URLs cleanly', () => {
  assert.deepEqual(parseRoute('/'), { page: 'home', lang: 'en' });
  assert.deepEqual(parseRoute('/hi'), { page: 'home', lang: 'hi' });
  assert.deepEqual(parseRoute('/hi/quiz/guess-state'), {
    page: 'quiz-play',
    lang: 'hi',
    mode: 'guess-state',
  });
  assert.deepEqual(parseRoute('/knowledge/famous-monuments-of-india'), {
    page: 'article',
    lang: 'en',
    slug: 'famous-monuments-of-india',
  });

  assert.equal(buildPath('/about', 'hi'), '/hi/about');
  assert.equal(buildPath('/hi/about', 'en'), '/about');
  assert.equal(switchLanguagePath('/knowledge/geography-of-india', 'hi'), '/hi/knowledge/geography-of-india');
  assert.equal(switchLanguagePath('/hi', 'en'), '/');
});
