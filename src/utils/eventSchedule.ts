import type { Lang } from '../types/bharat';
import { getLocalDateKey } from './quizEngine';
import { parseLocalDateKey } from './userProgress';

export const EVENT_EARLY_START_DAYS = 5;

export interface FestivalScheduleInput {
  id: string;
  monthNumber: number;
  fixedMonthDay?: string;
  occurrenceDates?: string[];
}

export type ScheduledEventStatus = 'active-today' | 'active-early' | 'upcoming';

export interface ScheduledFestivalEvent<T extends FestivalScheduleInput = FestivalScheduleInput> {
  event: T;
  eventDateKey: string;
  earlyStartDateKey: string;
  daysUntilEvent: number;
  daysUntilEarlyStart: number;
  status: ScheduledEventStatus;
  isLive: boolean;
  windowProgressPercent: number;
}

export function addDaysToLocalDateKey(dateKey: string, deltaDays: number): string {
  const parsed = parseLocalDateKey(dateKey);
  if (!parsed) return dateKey;
  parsed.setDate(parsed.getDate() + deltaDays);
  return getLocalDateKey(parsed);
}

export function diffLocalDays(fromDateKey: string, toDateKey: string): number {
  const from = parseLocalDateKey(fromDateKey);
  const to = parseLocalDateKey(toDateKey);
  if (!from || !to) return 0;
  const fromUtc = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
  const toUtc = Date.UTC(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.round((toUtc - fromUtc) / 86_400_000);
}

/**
 * Resolves the next calendar occurrence (>= `todayKey`) for an event/festival.
 * Supports fixed annual MM-DD dates (including across Dec -> Jan year rollover)
 * as well as explicit multi-year YYYY-MM-DD Panchanga dates.
 */
export function resolveNextEventDateKey(
  event: FestivalScheduleInput,
  todayKey: string = getLocalDateKey(),
): string {
  const parsedToday = parseLocalDateKey(todayKey) ?? new Date();
  const year = parsedToday.getFullYear();

  if (event.fixedMonthDay) {
    const candidateThisYear = `${year}-${event.fixedMonthDay}`;
    if (candidateThisYear >= todayKey) {
      return candidateThisYear;
    }
    return `${year + 1}-${event.fixedMonthDay}`;
  }

  if (event.occurrenceDates && event.occurrenceDates.length > 0) {
    const sorted = [...event.occurrenceDates].sort();
    const upcoming = sorted.find((d) => d >= todayKey);
    if (upcoming) return upcoming;
    // Fallback if past last listed year: project month-day onto next year
    const last = sorted[sorted.length - 1];
    const mmdd = last.slice(5);
    const nextCandidate = `${year}-${mmdd}`;
    return nextCandidate >= todayKey ? nextCandidate : `${year + 1}-${mmdd}`;
  }

  const monthStr = String(event.monthNumber).padStart(2, '0');
  const fallbackThisYear = `${year}-${monthStr}-15`;
  return fallbackThisYear >= todayKey ? fallbackThisYear : `${year + 1}-${monthStr}-15`;
}

/**
 * Evaluates whether an event is currently live under the 5-day early-start rule:
 * active from `eventDate - 5 days` through `eventDate`.
 */
export function evaluateEventSchedule<T extends FestivalScheduleInput>(
  event: T,
  todayKey: string = getLocalDateKey(),
): ScheduledFestivalEvent<T> {
  const eventDateKey = resolveNextEventDateKey(event, todayKey);
  const earlyStartDateKey = addDaysToLocalDateKey(eventDateKey, -EVENT_EARLY_START_DAYS);
  const daysUntilEvent = Math.max(0, diffLocalDays(todayKey, eventDateKey));
  const daysUntilEarlyStart = Math.max(0, diffLocalDays(todayKey, earlyStartDateKey));

  let status: ScheduledEventStatus = 'upcoming';
  if (daysUntilEvent === 0) {
    status = 'active-today';
  } else if (daysUntilEvent <= EVENT_EARLY_START_DAYS) {
    status = 'active-early';
  }

  const isLive = status === 'active-today' || status === 'active-early';
  const windowProgressPercent = isLive
    ? Math.round(((EVENT_EARLY_START_DAYS + 1 - daysUntilEvent) / (EVENT_EARLY_START_DAYS + 1)) * 100)
    : 0;

  return {
    event,
    eventDateKey,
    earlyStartDateKey,
    daysUntilEvent,
    daysUntilEarlyStart,
    status,
    isLive,
    windowProgressPercent,
  };
}

/**
 * Returns all events enriched with 5-day early-start schedule info,
 * ordered by nearest upcoming/live event first.
 */
export function getScheduledEvents<T extends FestivalScheduleInput>(
  events: T[],
  todayKey: string = getLocalDateKey(),
): Array<ScheduledFestivalEvent<T>> {
  return events
    .map((event) => evaluateEventSchedule(event, todayKey))
    .sort((a, b) => a.daysUntilEvent - b.daysUntilEvent);
}

const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_HI = ['जन', 'फर', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अग', 'सित', 'अक्टू', 'नवं', 'दिसं'];

export function formatShortEventDate(dateKey: string, lang: Lang, includeYear = false): string {
  const parsed = parseLocalDateKey(dateKey);
  if (!parsed) return dateKey;
  const m = lang === 'hi' ? MONTHS_HI[parsed.getMonth()] : MONTHS_EN[parsed.getMonth()];
  const d = parsed.getDate();
  return includeYear ? `${d} ${m} ${parsed.getFullYear()}` : `${m} ${d}`;
}
