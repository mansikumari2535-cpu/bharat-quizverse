import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildAvatarShareUrl,
  parseSharedAvatarFromSearch,
  sanitizeAvatarFilename,
} from './avatarExport.ts';
import {
  AVATAR_COLLECTIONS,
  AVATARS_PER_COLLECTION,
  PRESET_AVATAR_COUNT,
  buildAvatarDataUrl,
  buildAvatarSvgString,
  decodeAvatarCode,
  describeAvatarValue,
  encodeAvatarCode,
  getPresetAvatarCatalog,
  isCustomAvatarCode,
  randomizeAvatarConfig,
  resolveStoredAvatarValue,
  searchPresetAvatars,
} from './avatarStudio.ts';

test('preset avatar catalog provides 2,400 unique Firestore-safe tokens across 10 themes', () => {
  assert.ok(PRESET_AVATAR_COUNT >= 2000);
  assert.equal(PRESET_AVATAR_COUNT, AVATAR_COLLECTIONS.length * AVATARS_PER_COLLECTION);

  const catalog = getPresetAvatarCatalog();
  assert.equal(catalog.length, PRESET_AVATAR_COUNT);

  const uniqueCodes = new Set(catalog.map((item) => item.code));
  assert.equal(uniqueCodes.size, PRESET_AVATAR_COUNT);

  for (const item of catalog) {
    assert.ok(isCustomAvatarCode(item.code), `Invalid code format: ${item.code}`);
    assert.ok(item.code.length >= 1 && item.code.length <= 16, `Exceeds Firestore limit: ${item.code}`);
  }
});

test('encodeAvatarCode and decodeAvatarCode round-trip custom traits reliably', () => {
  const sample = {
    bg: 15,
    frame: 7,
    skin: 11,
    hair: 19,
    hairColor: 11,
    eyes: 11,
    mouth: 11,
    outfit: 11,
    outfitColor: 11,
    accessory: 15,
  };
  const code = encodeAvatarCode(sample);
  assert.equal(code.length, 14);
  assert.ok(isCustomAvatarCode(code));
  assert.deepEqual(decodeAvatarCode(code), sample);

  assert.equal(decodeAvatarCode('invalid-token'), null);
  assert.equal(decodeAvatarCode('🦚'), null);
  assert.equal(isCustomAvatarCode('🦚'), false);

  const randomA = encodeAvatarCode(randomizeAvatarConfig(101));
  const randomB = encodeAvatarCode(randomizeAvatarConfig(202));
  assert.ok(isCustomAvatarCode(randomA));
  assert.ok(isCustomAvatarCode(randomB));
  assert.notEqual(randomA, randomB);
});

test('searchPresetAvatars filters by collection, keyword, and #number cleanly', () => {
  const royal = searchPresetAvatars({ collectionId: 'royal-heritage' });
  assert.equal(royal.length, AVATARS_PER_COLLECTION);

  const numbered = searchPresetAvatars({ query: '#1205' });
  assert.equal(numbered.length, 1);
  assert.equal(numbered[0].index, 1205);

  const hindiQuery = searchPresetAvatars({ query: 'महाराजा' });
  assert.ok(hindiQuery.length > 0);
});

test('SVG builder and share/export helpers handle custom tokens and legacy emojis cleanly', () => {
  const code = encodeAvatarCode({ bg: 2, frame: 3, skin: 4, hair: 5, hairColor: 3 });
  const svgCustom = buildAvatarSvgString(code, 512);
  assert.ok(svgCustom.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(svgCustom.includes('viewBox="0 0 256 256"'));
  assert.ok(!svgCustom.includes('undefined'));

  const svgLegacy = buildAvatarSvgString('🦚', 256);
  assert.ok(svgLegacy.includes('🦚'));

  const dataUrl = buildAvatarDataUrl(code, 128);
  assert.ok(dataUrl.startsWith('data:image/svg+xml;charset=utf-8,'));

  const shareUrl = buildAvatarShareUrl(code, 'https://bharat-quizverse.vercel.app');
  assert.ok(shareUrl.includes(`avatar=${encodeURIComponent(code)}`));
  const parsed = parseSharedAvatarFromSearch(new URL(shareUrl).search);
  assert.equal(parsed, code);
  assert.equal(parseSharedAvatarFromSearch('?avatar=bad_value'), null);

  assert.equal(sanitizeAvatarFilename(code), `bharat-quizverse-avatar-${code.replace(':', '-')}`);
  assert.equal(resolveStoredAvatarValue('peacock'), '🦚');
  assert.equal(resolveStoredAvatarValue(code), code);
  assert.ok(describeAvatarValue(code, 'en').length > 0);
  assert.ok(describeAvatarValue(code, 'hi').length > 0);
});
