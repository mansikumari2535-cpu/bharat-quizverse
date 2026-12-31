import test from 'node:test';
import assert from 'node:assert/strict';
import { generateOgImageSvg } from './ogImage';

test('generateOgImageSvg generates valid SVG with default options', () => {
  const svg = generateOgImageSvg();
  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"'));
  assert.ok(svg.endsWith('</svg>'));
  assert.ok(svg.includes('BHARAT QUIZVERSE'));
  assert.ok(svg.includes('BILINGUAL INDIAN KNOWLEDGE'));
});

test('generateOgImageSvg renders score, total, percentage and band badge', () => {
  const svg = generateOgImageSvg({
    mode: 'indian-food',
    score: 5,
    total: 6,
    band: 'master',
    streak: 4,
    lang: 'en',
    theme: 'saffron',
  });

  assert.ok(svg.includes('5 / 6'));
  assert.ok(svg.includes('83% Accuracy'));
  assert.ok(svg.includes('Indian Food Quiz'));
  assert.ok(svg.includes('Heritage Master'));
  assert.ok(svg.includes('4 Day Streak'));
  assert.ok(svg.includes('OFFICIAL QUIZ SCORECARD'));
});

test('generateOgImageSvg renders Hindi mode titles and band labels', () => {
  const svg = generateOgImageSvg({
    mode: 'guess-monument',
    score: 6,
    total: 6,
    band: 'master',
    streak: 5,
    lang: 'hi',
    theme: 'peacock',
  });

  assert.ok(svg.includes('6 / 6'));
  assert.ok(svg.includes('100% Accuracy'));
  assert.ok(svg.includes('प्रसिद्ध स्मारक पहचानें'));
  assert.ok(svg.includes('विरासत मर्मज्ञ'));
  assert.ok(svg.includes('क्या आप मेरा स्कोर पीछे छोड़ सकते हैं?'));
});

test('generateOgImageSvg supports festive, peacock, and royal themes', () => {
  const festiveSvg = generateOgImageSvg({ theme: 'festive' });
  assert.ok(festiveSvg.includes('#7C2D12')); // Festive vermilion-maroon start stop

  const peacockSvg = generateOgImageSvg({ theme: 'peacock' });
  assert.ok(peacockSvg.includes('#064E3B')); // Peacock green start stop

  const royalSvg = generateOgImageSvg({ theme: 'royal' });
  assert.ok(royalSvg.includes('#4C1D95')); // Royal purple start stop
});

test('generateOgImageSvg escapes special XML characters in title', () => {
  const svg = generateOgImageSvg({
    title: 'India & World <Quiz> "Edition"',
    score: 4,
    total: 5,
  });

  assert.ok(svg.includes('India &amp; World &lt;Quiz&gt; &quot;Edition&quot;'));
  assert.ok(!svg.includes('India & World <Quiz>'));
});

test('generateOgImageSvg renders challenger badge and escapes XML characters in challenger name', () => {
  const svg = generateOgImageSvg({
    mode: 'daily',
    score: 5,
    total: 6,
    challenger: 'Aarav & <Team>',
    lang: 'en',
  });

  assert.ok(svg.includes('FRIEND CHALLENGE'));
  assert.ok(svg.includes('Challenge by Aarav &amp; &lt;Team&gt;'));
  assert.ok(!svg.includes('Aarav & <Team>'));
});

