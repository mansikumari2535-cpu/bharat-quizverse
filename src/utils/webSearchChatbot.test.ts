import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeUserRequest,
  generateIndependentWebChatReply,
  isSafeHttpUrl,
} from './webSearchChatbot.ts';

test('isSafeHttpUrl permits clean public HTTPS URLs and blocks unsafe/private targets', () => {
  assert.equal(isSafeHttpUrl('https://en.wikipedia.org/wiki/India'), true);
  assert.equal(isSafeHttpUrl('https://hi.wikipedia.org/wiki/%E0%A4%AD%E0%A4%BE%E0%A4%B0%E0%A4%A4'), true);
  assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isSafeHttpUrl('http://localhost:3000/api/chat'), false);
  assert.equal(isSafeHttpUrl('http://127.0.0.1:8080/secret'), false);
  assert.equal(isSafeHttpUrl('http://169.254.169.254/latest/meta-data/'), false);
  assert.equal(isSafeHttpUrl('http://10.0.0.5/internal'), false);
});

test('analyzeUserRequest detects language, greetings, schedule intent, and quiz hints', () => {
  const greeting = analyzeUserRequest([{ role: 'user', text: 'Hey there' }], 'en');
  assert.equal(greeting.isGreeting, true);
  assert.equal(greeting.effectiveLang, 'en');

  const hindiQuery = analyzeUserRequest(
    [{ role: 'user', text: 'कोणार्क सूर्य मंदिर किस राज्य में है?' }],
    'en',
  );
  assert.equal(hindiQuery.effectiveLang, 'hi');
  assert.ok(hindiQuery.cleanKeywords.includes('कोणार्क'));

  const sched = analyzeUserRequest(
    [{ role: 'user', text: 'Which Indian festival starts 5 days early next?' }],
    'en',
  );
  assert.equal(sched.isFestivalScheduleIntent, true);

  const hint = analyzeUserRequest(
    [{ role: 'user', text: 'Give me a clue without spoiling' }],
    'en',
    { quizTitle: 'India GK Quiz' },
  );
  assert.equal(hint.isHintRequest, true);
});

test('generateIndependentWebChatReply answers greetings, 5-day schedules, and local knowledge without remote fetch', async () => {
  const greetingRes = await generateIndependentWebChatReply(
    [{ role: 'user', text: 'Namaste!' }],
    'en',
    undefined,
    { disableRemoteFetch: true },
  );
  assert.equal(greetingRes.analyzed.intent, 'greeting');
  assert.ok(greetingRes.reply.includes('Bharat WebBot'));
  assert.ok(greetingRes.sources.length > 0);

  const scheduleRes = await generateIndependentWebChatReply(
    [{ role: 'user', text: 'What is the next live festival starting 5 days before?' }],
    'en',
    undefined,
    { todayKey: '2026-12-28', disableRemoteFetch: true },
  );
  assert.equal(scheduleRes.analyzed.intent, 'festival-schedule');
  assert.ok(scheduleRes.reply.includes('New Year Events'));
  assert.ok(scheduleRes.sources.some((s) => s.url.includes('/events')));

  const danceRes = await generateIndependentWebChatReply(
    [{ role: 'user', text: 'Tell me about classical dances of India' }],
    'en',
    undefined,
    { todayKey: '2026-12-28', disableRemoteFetch: true },
  );
  assert.ok(danceRes.reply.includes('Bharat Study Match'));
  assert.ok(danceRes.sources.some((s) => s.kind === 'guide'));
});
