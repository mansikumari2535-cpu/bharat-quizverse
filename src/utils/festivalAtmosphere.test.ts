import test from 'node:test';
import assert from 'node:assert/strict';
import { FESTIVALS_AND_EVENTS } from '../data/festivalsAndEvents';
import {
  buildFestivalAtmosphereSpec,
  formatWishStatusLabel,
  resolveFestivalAtmosphere,
} from './festivalAtmosphere';

test('every one of the 31 festivals & events has tailored bilingual wishes and ambient light colors', () => {
  assert.equal(FESTIVALS_AND_EVENTS.length, 31);
  for (const item of FESTIVALS_AND_EVENTS) {
    const spec = buildFestivalAtmosphereSpec(item);
    assert.ok(spec.wishTitle.en.length > 5, `Missing English wish for ${item.id}`);
    assert.ok(spec.wishTitle.hi.length > 5, `Missing Hindi wish for ${item.id}`);
    assert.ok(spec.wishSubtitle.en.length > 10, `Missing English subtitle for ${item.id}`);
    assert.ok(spec.wishSubtitle.hi.length > 10, `Missing Hindi subtitle for ${item.id}`);
    assert.equal(spec.bulbColors.length, 5, `Expected 5 bulb colors for ${item.id}`);
    assert.ok(spec.bannerGradientClass.includes('from-'));
    // Ensure old removed celebration name is never reintroduced
    assert.equal(
      spec.wishTitle.en.toLowerCase().includes('bharat utsav diya'),
      false,
    );
  }
});

test('resolveFestivalAtmosphere activates New Year celebrations & starlight lights automatically on 2026-12-28', () => {
  const active = resolveFestivalAtmosphere('2026-12-28');
  assert.equal(active.event.id, 'new-year-events');
  assert.equal(active.isLiveToday, true);
  assert.equal(active.spec.themeId, 'starlight-garland');
  assert.match(formatWishStatusLabel(active, 'en'), /Live Now/);
});

test('resolveFestivalAtmosphere adapts lights & environment automatically on Republic Day, Holi, and Diwali', () => {
  const republic = resolveFestivalAtmosphere('2027-01-26');
  assert.equal(republic.event.id, 'republic-day');
  assert.equal(republic.isCelebrationDay, true);
  assert.equal(republic.spec.themeId, 'tricolor-lights');
  assert.equal(formatWishStatusLabel(republic, 'en'), 'Celebration Day Today!');

  const holi = resolveFestivalAtmosphere('2027-03-22');
  assert.equal(holi.event.id, 'holi');
  assert.equal(holi.isCelebrationDay, true);
  assert.equal(holi.spec.themeId, 'gulal-lights');

  const diwali = resolveFestivalAtmosphere('2027-10-29');
  assert.equal(diwali.event.id, 'diwali');
  assert.equal(diwali.isCelebrationDay, true);
  assert.equal(diwali.spec.themeId, 'festive-lanterns');
});
