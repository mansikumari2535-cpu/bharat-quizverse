import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateMathExpression,
  extractWeatherCity,
  parseWikidataFactIntent,
  tryDateOrWorldTime,
  trySolveMathOrStats,
  tryUnitConversion,
} from './assistantTools.ts';
import { generateIndependentWebChatReply } from './webSearchChatbot.ts';

test('evaluateMathExpression evaluates scientific expressions safely and rejects bad inputs', () => {
  assert.equal(evaluateMathExpression('2 + 3 * 4'), 14);
  assert.equal(evaluateMathExpression('(45 + 15) * 3'), 180);
  assert.equal(evaluateMathExpression('2^10'), 1024);
  assert.equal(evaluateMathExpression('sqrt(144) + 5'), 17);
  assert.equal(evaluateMathExpression('6!'), 720);
  assert.equal(evaluateMathExpression('2(3+4)'), 14);
  assert.ok(Math.abs((evaluateMathExpression('sin(30°)') ?? 0) - 0.5) < 1e-9);
  assert.equal(evaluateMathExpression('10 / 0'), null);
  assert.equal(evaluateMathExpression('process.exit(1)'), null);
});

test('trySolveMathOrStats solves percentages, linear equations, stats, and worded math', () => {
  const pct = trySolveMathOrStats('what is 25% of 480', 'en');
  assert.ok(pct?.reply.includes('120'));

  const hiPct = trySolveMathOrStats('480 का 25%', 'hi');
  assert.ok(hiPct?.reply.includes('120'));

  const eq = trySolveMathOrStats('solve 2x + 6 = 14', 'en');
  assert.ok(eq?.reply.includes('x = 4'));

  const avg = trySolveMathOrStats('average of 10, 20, 30, 40', 'en');
  assert.ok(avg?.reply.includes('25'));

  const sqrt = trySolveMathOrStats('square root of 144', 'en');
  assert.ok(sqrt?.reply.includes('12'));
});

test('tryUnitConversion converts length, temperature, weight, and data accurately', () => {
  const temp = tryUnitConversion('convert 37 C to F', 'en');
  assert.ok(temp?.reply.includes('98.6'));

  const km = tryUnitConversion('100 km to miles', 'en');
  assert.ok(km?.reply.includes('62.1371'));

  const data = tryUnitConversion('2 gb to mb', 'en');
  assert.ok(data?.reply.includes('2,048'));
});

test('extractWeatherCity parses EN and HI city names while ignoring general questions', () => {
  assert.equal(extractWeatherCity('weather in Mumbai tomorrow'), 'Mumbai');
  assert.equal(extractWeatherCity('दिल्ली का मौसम'), 'दिल्ली');
  assert.equal(extractWeatherCity('Tokyo forecast'), 'Tokyo');
  assert.equal(extractWeatherCity('what causes rain'), null);
  assert.equal(extractWeatherCity('weather'), '');
});

test('parseWikidataFactIntent matches President, CEO, PM, Founder, Capital in EN and HI', () => {
  const pres = parseWikidataFactIntent('who is the President of India');
  assert.equal(pres?.spec.property, 'P35');
  assert.equal(pres?.entityName, 'India');

  const ceo = parseWikidataFactIntent('who is the CEO of Open AI');
  assert.equal(ceo?.spec.property, 'P169');
  assert.equal(ceo?.entityName, 'OpenAI');

  const hiPres = parseWikidataFactIntent('भारत के राष्ट्रपति कौन हैं?');
  assert.equal(hiPres?.spec.property, 'P35');
  assert.equal(hiPres?.entityName, 'India');

  const hiCeo = parseWikidataFactIntent('OpenAI के CEO कौन हैं?');
  assert.equal(hiCeo?.spec.property, 'P169');
  assert.equal(hiCeo?.entityName, 'OpenAI');

  const pm = parseWikidataFactIntent('who is the PM of UK');
  assert.equal(pm?.spec.property, 'P6');
  assert.equal(pm?.entityName, 'United Kingdom');

  const cap = parseWikidataFactIntent('what is the capital of Japan');
  assert.equal(cap?.spec.property, 'P36');
  assert.equal(cap?.entityName, 'Japan');

  const founder = parseWikidataFactIntent('who founded Space X');
  assert.equal(founder?.spec.property, 'P112');
  assert.equal(founder?.entityName, 'SpaceX');
});

test('tryDateOrWorldTime computes world time, date difference, weekday, and age', () => {
  const fixedNow = new Date('2026-12-29T12:00:00Z');
  const diff = tryDateOrWorldTime('days between 2026-12-29 and 2027-01-26', 'en', fixedNow);
  assert.ok(diff?.reply.includes('28 days'));

  const wk = tryDateOrWorldTime('what day is 2027-08-15', 'en', fixedNow);
  assert.ok(wk?.reply.includes('Sunday'));

  const clk = tryDateOrWorldTime('current time in Tokyo', 'en', fixedNow);
  assert.ok(clk?.reply.includes('Tokyo'));

  const age = tryDateOrWorldTime('age if born in 2002', 'en', fixedNow);
  assert.ok(age?.reply.includes('24'));
});

test('generateIndependentWebChatReply routes math, unit conversion, and jokes cleanly offline', async () => {
  const mathRes = await generateIndependentWebChatReply(
    [{ role: 'user', text: 'calculate (12 + 8) * 5' }],
    'en',
    undefined,
    { disableRemoteFetch: true },
  );
  assert.equal(mathRes.analyzed.intent, 'math');
  assert.ok(mathRes.reply.includes('100'));

  const unitRes = await generateIndependentWebChatReply(
    [{ role: 'user', text: 'convert 0 C to F' }],
    'en',
    undefined,
    { disableRemoteFetch: true },
  );
  assert.equal(unitRes.analyzed.intent, 'unit-conversion');
  assert.ok(unitRes.reply.includes('32'));

  const jokeRes = await generateIndependentWebChatReply(
    [{ role: 'user', text: 'tell me a joke' }],
    'en',
    undefined,
    { disableRemoteFetch: true },
  );
  assert.equal(jokeRes.analyzed.intent, 'creative');
  assert.ok(jokeRes.reply.includes('Joke'));
});
