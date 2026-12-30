import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildShareSnippet,
  buildShareSummary,
  evaluateQuizAnswers,
  filterQuestionsByLevel,
  getQuestionsForMode,
  getQuizSessionProgress,
  isValidQuizMode,
  selectDailyQuestions,
} from './quizEngine';
import { clearQuestionCache, getCachedQuestions, loadQuestionsForLang } from './questionLoader';
import { buildPath, parseRoute, switchLanguagePath } from './routing';
import { FESTIVALS_AND_EVENTS } from '../data/festivalsAndEvents';
import type { LocalizedQuizQuestion } from '../types/bharat';

const enQuestions = JSON.parse(
  fs.readFileSync(path.resolve('public/data/questions/en.json'), 'utf8'),
) as LocalizedQuizQuestion[];

const hiQuestions = JSON.parse(
  fs.readFileSync(path.resolve('public/data/questions/hi.json'), 'utf8'),
) as LocalizedQuizQuestion[];

const VALID_LEVELS = new Set(['beginner', 'intermediate', 'advanced']);

test('en.json and hi.json question banks share identical IDs, modes, levels, and answer indices', () => {
  assert.equal(enQuestions.length, 30);
  assert.equal(hiQuestions.length, 30);

  enQuestions.forEach((enQ, idx) => {
    const hiQ = hiQuestions[idx];
    assert.equal(hiQ.id, enQ.id);
    assert.equal(hiQ.mode, enQ.mode);
    assert.equal(hiQ.level, enQ.level);
    assert.ok(VALID_LEVELS.has(enQ.level));
    assert.equal(hiQ.correctIndex, enQ.correctIndex);
    assert.equal(enQ.options.length, 4);
    assert.equal(hiQ.options.length, 4);
    assert.ok(enQ.prompt.trim().length > 0);
    assert.ok(hiQ.prompt.trim().length > 0);
    assert.ok(enQ.explanation.trim().length > 0);
    assert.ok(hiQ.explanation.trim().length > 0);
  });
});

test('loadQuestionsForLang fetches, validates, and caches language-specific JSON files', async () => {
  clearQuestionCache();
  let fetchCount = 0;

  const mockFetch: typeof fetch = async (input) => {
    fetchCount += 1;
    const url = String(input);
    const data = url.endsWith('/hi.json') ? hiQuestions : enQuestions;
    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  };

  const firstEn = await loadQuestionsForLang('en', mockFetch);
  const secondEn = await loadQuestionsForLang('en', mockFetch);
  assert.equal(firstEn.length, 30);
  assert.equal(secondEn.length, 30);
  assert.equal(fetchCount, 1);
  assert.ok(getCachedQuestions('en'));

  const firstHi = await loadQuestionsForLang('hi', mockFetch);
  assert.equal(firstHi.length, 30);
  assert.equal(fetchCount, 2);
});

test('isValidQuizMode validates known modes including indian-culture only', () => {
  assert.equal(isValidQuizMode('daily'), true);
  assert.equal(isValidQuizMode('india-gk'), true);
  assert.equal(isValidQuizMode('guess-state'), true);
  assert.equal(isValidQuizMode('guess-monument'), true);
  assert.equal(isValidQuizMode('indian-food'), true);
  assert.equal(isValidQuizMode('indian-culture'), true);
  assert.equal(isValidQuizMode('unknown-mode'), false);
});

test('selectDailyQuestions returns deterministic matching question IDs across EN and HI', () => {
  const dailyEn = selectDailyQuestions(enQuestions, '2026-11-28', 6);
  const dailyHi = selectDailyQuestions(hiQuestions, '2026-11-28', 6);
  assert.equal(dailyEn.length, 6);
  assert.deepEqual(
    dailyEn.map((q) => q.id),
    dailyHi.map((q) => q.id),
  );
  const modesCovered = new Set(dailyEn.map((q) => q.mode));
  assert.equal(modesCovered.size, 5);
});

test('getQuestionsForMode and filterQuestionsByLevel filter mode and difficulty level accurately', () => {
  const gkAll = getQuestionsForMode(enQuestions, 'india-gk', '2026-11-28', 'all');
  assert.equal(gkAll.length, 6);
  assert.ok(gkAll.every((q) => q.mode === 'india-gk'));

  const cultureAll = getQuestionsForMode(enQuestions, 'indian-culture', '2026-11-28', 'all');
  assert.equal(cultureAll.length, 6);
  assert.ok(cultureAll.every((q) => q.mode === 'indian-culture'));

  const cultureBeg = getQuestionsForMode(enQuestions, 'indian-culture', '2026-11-28', 'beginner');
  assert.equal(cultureBeg.length, 2);
  assert.ok(cultureBeg.every((q) => q.level === 'beginner'));

  const allAdvanced = filterQuestionsByLevel(enQuestions, 'advanced');
  assert.equal(allAdvanced.length, 10);
});

test('evaluateQuizAnswers computes score, percentage, and mastery band', () => {
  const subset = enQuestions.slice(0, 4);
  const fullScore = evaluateQuizAnswers(subset, {
    'gk-1': subset[0].correctIndex,
    'gk-2': subset[1].correctIndex,
    'gk-3': subset[2].correctIndex,
    'gk-4': subset[3].correctIndex,
  });
  assert.equal(fullScore.correctCount, 4);
  assert.equal(fullScore.totalQuestions, 4);
  assert.equal(fullScore.percentage, 100);
  assert.equal(fullScore.band, 'master');

  const partialScore = evaluateQuizAnswers(subset, {
    'gk-1': subset[0].correctIndex,
    'gk-2': subset[1].correctIndex,
    'gk-3': (subset[2].correctIndex + 1) % 4,
    'gk-4': (subset[3].correctIndex + 1) % 4,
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

test('buildShareSnippet formats neat detailed and compact bilingual snippets', () => {
  const summary = { correctCount: 4, totalQuestions: 5, percentage: 80, band: 'master' as const };
  const detailedEn = buildShareSnippet({
    quizTitle: 'India GK Quiz',
    summary,
    lang: 'en',
    dateKey: '2026-12-30',
    style: 'detailed',
    questionOutcomes: [true, true, false, true, true],
    streakDays: 4,
    unlockedBadgeTitle: 'History Buff',
    shareUrl: 'https://bharatquizverse.in/quiz/india-gk',
  });
  assert.match(detailedEn, /Bharat QuizVerse · 2026-12-30/);
  assert.match(detailedEn, /Quiz: India GK Quiz/);
  assert.match(detailedEn, /Score: 4\/5 \(80%\) · Master/);
  assert.match(detailedEn, /🟩🟩🟥🟩🟩/);
  assert.match(detailedEn, /Streak: 4 days/);
  assert.match(detailedEn, /Badge: History Buff/);
  assert.match(detailedEn, /https:\/\/bharatquizverse\.in\/quiz\/india-gk/);

  const compactHi = buildShareSnippet({
    quizTitle: 'दैनिक चैलेंज',
    summary,
    lang: 'hi',
    dateKey: '2026-12-30',
    style: 'compact',
    questionOutcomes: [true, true, false, true, true],
  });
  assert.match(compactHi, /भारत क्विज़वर्स/);
  assert.match(compactHi, /"दैनिक चैलेंज"/);
  assert.match(compactHi, /4\/5 \(80%\)/);
  assert.match(compactHi, /🟩🟩🟥🟩🟩/);
});

test('routing helpers parse and switch English and Hindi URLs including /culture-study and /profile', () => {
  assert.deepEqual(parseRoute('/'), { page: 'home', lang: 'en' });
  assert.deepEqual(parseRoute('/hi'), { page: 'home', lang: 'hi' });
  assert.deepEqual(parseRoute('/culture-study'), { page: 'culture-study', lang: 'en' });
  assert.deepEqual(parseRoute('/hi/culture-study'), { page: 'culture-study', lang: 'hi' });
  assert.deepEqual(parseRoute('/profile'), { page: 'profile', lang: 'en' });
  assert.deepEqual(parseRoute('/hi/profile'), { page: 'profile', lang: 'hi' });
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

  assert.equal(buildPath('/culture-study', 'hi'), '/hi/culture-study');
  assert.equal(buildPath('/hi/culture-study', 'en'), '/culture-study');
  assert.equal(buildPath('/profile', 'hi'), '/hi/profile');
  assert.equal(buildPath('/hi/profile', 'en'), '/profile');
  assert.equal(
    switchLanguagePath('/knowledge/geography-of-india', 'hi'),
    '/hi/knowledge/geography-of-india',
  );
  assert.equal(switchLanguagePath('/hi', 'en'), '/');
});

test('getQuizSessionProgress computes remaining questions and step statuses accurately', () => {
  const subset = enQuestions.slice(0, 4);

  const initial = getQuizSessionProgress(subset, 0, {}, false);
  assert.equal(initial.totalQuestions, 4);
  assert.equal(initial.currentStep, 1);
  assert.equal(initial.answeredCount, 0);
  assert.equal(initial.remainingCount, 4);
  assert.equal(initial.progressPercentage, 0);
  assert.deepEqual(
    initial.steps.map((s) => s.status),
    ['current', 'upcoming', 'upcoming', 'upcoming'],
  );

  const mid = getQuizSessionProgress(
    subset,
    2,
    {
      [subset[0].id]: subset[0].correctIndex,
      [subset[1].id]: (subset[1].correctIndex + 1) % 4,
    },
    false,
  );
  assert.equal(mid.currentStep, 3);
  assert.equal(mid.answeredCount, 2);
  assert.equal(mid.remainingCount, 2);
  assert.equal(mid.progressPercentage, 50);
  assert.deepEqual(
    mid.steps.map((s) => s.status),
    ['correct', 'incorrect', 'current', 'upcoming'],
  );

  const done = getQuizSessionProgress(
    subset,
    3,
    {
      [subset[0].id]: subset[0].correctIndex,
      [subset[1].id]: subset[1].correctIndex,
      [subset[2].id]: subset[2].correctIndex,
      [subset[3].id]: subset[3].correctIndex,
    },
    true,
  );
  assert.equal(done.remainingCount, 0);
  assert.equal(done.progressPercentage, 100);
  assert.equal(done.isCompleted, true);
});

test('/events route and FESTIVALS_AND_EVENTS include New Year events and all 30 requested festivals', () => {
  assert.deepEqual(parseRoute('/events'), { page: 'events', lang: 'en' });
  assert.deepEqual(parseRoute('/hi/events'), { page: 'events', lang: 'hi' });
  assert.equal(buildPath('/events', 'hi'), '/hi/events');

  const expectedIds = [
    'new-year-events',
    'republic-day',
    'independence-day',
    'gandhi-jayanti',
    'diwali',
    'holi',
    'dussehra',
    'navratri',
    'durga-puja',
    'maha-shivratri',
    'janmashtami',
    'ram-navami',
    'ganesh-chaturthi',
    'hanuman-jayanti',
    'raksha-bandhan',
    'bhai-dooj',
    'makar-sankranti',
    'vasant-panchami',
    'akshaya-tritiya',
    'karwa-chauth',
    'teej',
    'hartalika-teej',
    'gangaur',
    'chhath-puja',
    'govardhan-puja',
    'dhanteras',
    'naraka-chaturdashi',
    'gudi-padwa',
    'ugadi',
    'vishu',
    'baisakhi',
  ];

  const actualIds = new Set(FESTIVALS_AND_EVENTS.map((item) => item.id));
  for (const id of expectedIds) {
    assert.ok(actualIds.has(id), `Missing event or festival: ${id}`);
  }
  assert.equal(FESTIVALS_AND_EVENTS.length, 31);

  for (const item of FESTIVALS_AND_EVENTS) {
    assert.ok(item.name.en.trim().length > 0 && item.name.hi.trim().length > 0);
    assert.ok(item.summary.en.trim().length > 0 && item.summary.hi.trim().length > 0);
    assert.ok(item.traditions.en.length >= 3 && item.traditions.hi.length >= 3);
  }
});

