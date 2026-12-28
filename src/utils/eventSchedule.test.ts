import test from 'node:test';
import assert from 'node:assert/strict';
import { FESTIVALS_AND_EVENTS } from '../data/festivalsAndEvents';
import {
  EVENT_EARLY_START_DAYS,
  addDaysToLocalDateKey,
  diffLocalDays,
  evaluateEventSchedule,
  getScheduledEvents,
} from './eventSchedule';

function requireEvent(id: string) {
  const item = FESTIVALS_AND_EVENTS.find((ev) => ev.id === id);
  assert.ok(item, `Expected event "${id}" to exist`);
  return item;
}

test('date math helpers compute day offsets and differences cleanly', () => {
  assert.equal(EVENT_EARLY_START_DAYS, 5);
  assert.equal(addDaysToLocalDateKey('2027-01-01', -5), '2026-12-27');
  assert.equal(addDaysToLocalDateKey('2026-12-28', 4), '2027-01-01');
  assert.equal(diffLocalDays('2026-12-27', '2027-01-01'), 5);
  assert.equal(diffLocalDays('2026-12-28', '2027-01-01'), 4);
});

test('New Year events start 5 days early across Dec -> Jan year rollover', () => {
  const newYear = requireEvent('new-year-events');

  const beforeWindow = evaluateEventSchedule(newYear, '2026-12-26');
  assert.equal(beforeWindow.eventDateKey, '2027-01-01');
  assert.equal(beforeWindow.earlyStartDateKey, '2026-12-27');
  assert.equal(beforeWindow.status, 'upcoming');
  assert.equal(beforeWindow.isLive, false);
  assert.equal(beforeWindow.daysUntilEarlyStart, 1);

  const firstEarlyDay = evaluateEventSchedule(newYear, '2026-12-27');
  assert.equal(firstEarlyDay.status, 'active-early');
  assert.equal(firstEarlyDay.isLive, true);
  assert.equal(firstEarlyDay.daysUntilEvent, 5);
  assert.equal(firstEarlyDay.daysUntilEarlyStart, 0);

  const dec28 = evaluateEventSchedule(newYear, '2026-12-28');
  assert.equal(dec28.status, 'active-early');
  assert.equal(dec28.isLive, true);
  assert.equal(dec28.daysUntilEvent, 4);

  const mainDay = evaluateEventSchedule(newYear, '2027-01-01');
  assert.equal(mainDay.status, 'active-today');
  assert.equal(mainDay.isLive, true);
  assert.equal(mainDay.daysUntilEvent, 0);
  assert.equal(mainDay.windowProgressPercent, 100);

  const nextCycle = evaluateEventSchedule(newYear, '2027-01-02');
  assert.equal(nextCycle.eventDateKey, '2028-01-01');
  assert.equal(nextCycle.earlyStartDateKey, '2027-12-27');
  assert.equal(nextCycle.status, 'upcoming');
  assert.equal(nextCycle.isLive, false);
});

test('Fixed national day and lunisolar festivals open 5 days early before main festival date', () => {
  const republicDay = requireEvent('republic-day');
  const republicEarly = evaluateEventSchedule(republicDay, '2027-01-21');
  assert.equal(republicEarly.eventDateKey, '2027-01-26');
  assert.equal(republicEarly.earlyStartDateKey, '2027-01-21');
  assert.equal(republicEarly.status, 'active-early');
  assert.equal(republicEarly.isLive, true);

  const diwali = requireEvent('diwali');
  const diwaliEarly = evaluateEventSchedule(diwali, '2027-10-24');
  assert.equal(diwaliEarly.eventDateKey, '2027-10-29');
  assert.equal(diwaliEarly.earlyStartDateKey, '2027-10-24');
  assert.equal(diwaliEarly.status, 'active-early');
  assert.equal(diwaliEarly.isLive, true);

  const diwaliBefore = evaluateEventSchedule(diwali, '2027-10-23');
  assert.equal(diwaliBefore.status, 'upcoming');
  assert.equal(diwaliBefore.isLive, false);
  assert.equal(diwaliBefore.daysUntilEarlyStart, 1);
});

test('getScheduledEvents orders nearest live/upcoming festivals first', () => {
  const scheduled = getScheduledEvents(FESTIVALS_AND_EVENTS, '2026-12-28');
  assert.equal(scheduled.length, 31);
  assert.equal(scheduled[0].event.id, 'new-year-events');
  assert.equal(scheduled[0].isLive, true);
  assert.ok(scheduled[1].daysUntilEvent >= scheduled[0].daysUntilEvent);
});
