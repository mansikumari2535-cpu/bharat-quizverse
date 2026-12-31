import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronUp,
  Clock,
  MapPin,
  Search,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HeritageVisual } from '../components/HeritageVisual';
import { SeoHead } from '../components/SeoHead';
import {
  CALENDAR_SYSTEM_LABELS,
  FESTIVAL_CATEGORY_META,
  FESTIVALS_AND_EVENTS,
  getFestivalVisual,
  type FestivalEventCategory,
} from '../data/festivalsAndEvents';
import { UI_COPY, t } from '../data/translations';
import type { Lang } from '../types/bharat';
import {
  EVENT_EARLY_START_DAYS,
  formatShortEventDate,
  getScheduledEvents,
} from '../utils/eventSchedule';
import { getLocalDateKey } from '../utils/quizEngine';
import { buildPath } from '../utils/routing';

interface EventsPageProps {
  lang: Lang;
  currentPath: string;
  onNavigate: (path: string) => void;
}

const MONTH_OPTIONS: Array<{ month: number; en: string; hi: string }> = [
  { month: 0, en: 'All', hi: 'सभी' },
  { month: 1, en: 'Jan', hi: 'जन' },
  { month: 2, en: 'Feb', hi: 'फर' },
  { month: 3, en: 'Mar', hi: 'मार्च' },
  { month: 4, en: 'Apr', hi: 'अप्रैल' },
  { month: 5, en: 'May', hi: 'मई' },
  { month: 7, en: 'Jul', hi: 'जुलाई' },
  { month: 8, en: 'Aug', hi: 'अग' },
  { month: 9, en: 'Sep', hi: 'सित' },
  { month: 10, en: 'Oct', hi: 'अक्टू' },
  { month: 11, en: 'Nov', hi: 'नवं' },
];

export function EventsPage({ lang, currentPath, onNavigate }: EventsPageProps) {
  const todayKey = useMemo(() => getLocalDateKey(), []);
  const [selectedDateKey, setSelectedDateKey] = useState<string>(todayKey);
  const [statusFilter, setStatusFilter] = useState<'all' | 'live' | 'upcoming'>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | FestivalEventCategory>('all');
  const [selectedMonth, setSelectedMonth] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const scheduledEvents = useMemo(
    () => getScheduledEvents(FESTIVALS_AND_EVENTS, selectedDateKey),
    [selectedDateKey],
  );

  const liveEvents = useMemo(
    () => scheduledEvents.filter((entry) => entry.isLive),
    [scheduledEvents],
  );

  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return scheduledEvents.filter((entry) => {
      const item = entry.event;
      if (statusFilter === 'live' && !entry.isLive) {
        return false;
      }
      if (statusFilter === 'upcoming' && entry.isLive) {
        return false;
      }
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (selectedMonth !== 0 && item.monthNumber !== selectedMonth) {
        return false;
      }
      if (!query) return true;
      const haystack = [
        item.name.en,
        item.name.hi,
        item.dateWindow.en,
        item.dateWindow.hi,
        item.regions.en,
        item.regions.hi,
        item.summary.en,
        item.summary.hi,
        item.signatureFoods.en,
        item.signatureFoods.hi,
        ...item.traditions.en,
        ...item.traditions.hi,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [scheduledEvents, statusFilter, selectedCategory, selectedMonth, searchQuery]);

  const allExpanded =
    filteredEvents.length > 0 && filteredEvents.every((entry) => Boolean(expandedIds[entry.event.id]));

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleExpandAll = () => {
    setExpandedIds((prev) => {
      const next = { ...prev };
      for (const entry of filteredEvents) {
        next[entry.event.id] = !allExpanded;
      }
      return next;
    });
  };

  const resetFilters = () => {
    setStatusFilter('all');
    setSelectedCategory('all');
    setSelectedMonth(0);
    setSearchQuery('');
  };

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const categoryOptions: Array<{
    id: 'all' | FestivalEventCategory;
    label: string;
    count: number;
  }> = [
    {
      id: 'all',
      label: t(UI_COPY.events.allCategories, lang),
      count: FESTIVALS_AND_EVENTS.length,
    },
    ...(Object.keys(FESTIVAL_CATEGORY_META) as FestivalEventCategory[]).map((cat) => ({
      id: cat,
      label: t(FESTIVAL_CATEGORY_META[cat].label, lang),
      count: FESTIVALS_AND_EVENTS.filter((item) => item.category === cat).length,
    })),
  ];

  const seoTitle =
    lang === 'hi'
      ? 'भारतीय पर्व व उत्सव कैलेंडर गाइड | Bharat QuizVerse'
      : 'Indian Festivals & Events Calendar Guide | Bharat QuizVerse';
  const seoDesc =
    lang === 'hi'
      ? 'दिवाली, होली, नवरात्रि, छठ पूजा, फसल पर्वों और राष्ट्रीय दिवसों का भारतीय उत्सव कैलेंडर—तिथियां, क्षेत्रीय परंपराएं और विशेष व्यंजन जानें।'
      : 'Explore India’s festival calendar covering Diwali, Holi, Navratri, Chhath, harvest days, and national holidays with regional origins and food.';
  const eventsSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: seoTitle,
        description: seoDesc,
        inLanguage: lang,
        url: `https://bharat-quizverse.vercel.app${buildPath('/events', lang)}`,
      },
      {
        '@type': 'ItemList',
        name: t(UI_COPY.events.title, lang),
        itemListElement: FESTIVALS_AND_EVENTS.map((ev, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: t(ev.name, lang),
          description: t(ev.summary, lang),
        })),
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title={seoTitle}
        description={seoDesc}
        lang={lang}
        pathname={currentPath}
        keywords={
          lang === 'hi'
            ? 'भारतीय त्योहार कैलेंडर, दिवाली, होली, नवरात्रि, छठ पूजा, गणतंत्र दिवस, राष्ट्रीय पर्व'
            : 'Indian festivals calendar, Diwali, Holi, Navratri, Chhath Puja, Republic Day, Independence Day, harvest festivals India'
        }
        breadcrumbs={[{ name: t(UI_COPY.nav.events, lang), path: buildPath('/events', lang) }]}
        schema={eventsSchema}
      />
      <Breadcrumbs
        lang={lang}
        items={[{ label: t(UI_COPY.nav.events, lang) }]}
        onNavigate={onNavigate}
      />

      {/* Editorial Header */}
      <section className="rounded-2xl border border-amber-300/70 bg-gradient-to-r from-[#1E1B4B] via-[#7E22CE] via-[#BE185D] to-[#EA580C] p-6 text-white sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-amber-300">
              {t(UI_COPY.events.kicker, lang)}
            </p>
            <h1
              className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(UI_COPY.events.title, lang)}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-100 sm:text-base">
              {t(UI_COPY.events.subtitle, lang)}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={buildPath('/quiz/indian-culture', lang)}
              onClick={(e) => handleNav(e, buildPath('/quiz/indian-culture', lang))}
              className="btn-3d-saffron inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white"
            >
              <span>{t(UI_COPY.events.playRelatedQuiz, lang)}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={buildPath('/knowledge/major-indian-festivals', lang)}
              onClick={(e) => handleNav(e, buildPath('/knowledge/major-indian-festivals', lang))}
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_COPY.events.readFestivalsGuide, lang)}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Active 5-Day Pre-Festival Event Window Banner */}
      <section
        aria-labelledby="active-early-events-heading"
        className="mt-6 rounded-2xl border border-amber-300 bg-gradient-to-r from-[#FEF3C7]/70 via-[#FDF2F8]/80 to-[#CCFBF1]/75 p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#D96B12]" aria-hidden="true" />
            <h2
              id="active-early-events-heading"
              className="text-base font-bold text-[#0F2347] sm:text-lg"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(UI_COPY.events.liveEarlyHeading, lang)}
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {formatShortEventDate(selectedDateKey, lang, true)} ·{' '}
            {lang === 'hi'
              ? `प्रत्येक उत्सव मुख्य तिथि से ${EVENT_EARLY_START_DAYS} दिन पहले शुरू होता है`
              : `Every event opens ${EVENT_EARLY_START_DAYS} days prior`}
          </span>
        </div>

        {liveEvents.length > 0 ? (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {liveEvents.map((entry) => {
              const visual = getFestivalVisual(entry.event);
              const countdownText =
                entry.status === 'active-today'
                  ? t(UI_COPY.events.happeningToday, lang)
                  : entry.daysUntilEvent === 1
                    ? t(UI_COPY.events.oneDayLeftUnit, lang)
                    : `${entry.daysUntilEvent} ${t(UI_COPY.events.daysLeftUnit, lang)}`;

              return (
                <div
                  key={entry.event.id}
                  className="flex flex-col justify-between rounded-xl border border-amber-300/80 bg-white p-4 shadow-xs"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-24 shrink-0 overflow-hidden rounded-lg border border-amber-200/80 sm:w-28">
                      <HeritageVisual
                        image={visual.image}
                        alt={t(visual.alt, lang)}
                        motif={visual.motif}
                        caption={t(entry.event.name, lang)}
                        aspectClass="aspect-[4/3]"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-[#D96B12]">
                          {entry.status === 'active-today'
                            ? t(UI_COPY.events.happeningToday, lang)
                            : t(UI_COPY.events.startedEarlyLabel, lang)}
                        </span>
                        <span className="font-semibold text-[#0F2347] tabular-nums">
                          {formatShortEventDate(entry.earlyStartDateKey, lang)} –{' '}
                          {formatShortEventDate(entry.eventDateKey, lang)}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-lg font-bold text-[#0F2347]">
                        {t(entry.event.name, lang)}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 line-clamp-2">
                        {t(entry.event.summary, lang)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 border-t border-slate-100 pt-3">
                    <div className="flex items-center justify-between text-xs font-semibold tabular-nums">
                      <span className="text-emerald-700">{countdownText}</span>
                      <a
                        href={buildPath(`/quiz/${entry.event.quizMode}`, lang)}
                        onClick={(e) => handleNav(e, buildPath(`/quiz/${entry.event.quizMode}`, lang))}
                        className="inline-flex items-center gap-1 text-[#D96B12] hover:underline"
                      >
                        <span>{t(UI_COPY.events.playRelatedQuiz, lang)}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                    <div
                      role="progressbar"
                      aria-valuenow={entry.windowProgressPercent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-amber-100"
                    >
                      <div
                        className="h-full bg-gradient-to-r from-[#F97316] to-emerald-600 transition-all duration-300"
                        style={{ width: `${entry.windowProgressPercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="mt-2 text-xs text-slate-600">
            {scheduledEvents[0]
              ? lang === 'hi'
                ? `इस तिथि (${formatShortEventDate(selectedDateKey, lang, true)}) पर कोई पर्व 5-दिवसीय सक्रिय अवधि में नहीं है। अगला उत्सव: ${t(scheduledEvents[0].event.name, lang)} (${formatShortEventDate(scheduledEvents[0].earlyStartDateKey, lang, true)} से प्रारंभ)।`
                : `No event is in its 5-day active window on ${formatShortEventDate(selectedDateKey, lang, true)}. Next to open: ${t(scheduledEvents[0].event.name, lang)} starting ${formatShortEventDate(scheduledEvents[0].earlyStartDateKey, lang, true)}.`
              : null}
          </p>
        )}
      </section>

      {/* Search, Status Tabs, Date Checker, Category Tabs & Month Timeline Filter */}
      <section
        aria-label={lang === 'hi' ? 'पर्व एवं उत्सव फ़िल्टर' : 'Filter Events and Festivals'}
        className="mt-8 space-y-4 border-b border-slate-200 pb-5"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t(UI_COPY.events.searchPlaceholder, lang)}
              aria-label={t(UI_COPY.events.searchPlaceholder, lang)}
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-[#0F2347] placeholder:text-slate-400 focus:border-[#D96B12] focus:outline-hidden"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label
              htmlFor="event-preview-date"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600"
            >
              <Clock className="h-3.5 w-3.5 text-[#D96B12]" aria-hidden="true" />
              <span>{t(UI_COPY.events.previewDateLabel, lang)}:</span>
            </label>
            <input
              id="event-preview-date"
              type="date"
              value={selectedDateKey}
              onChange={(e) => {
                if (e.target.value) setSelectedDateKey(e.target.value);
              }}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F2347] focus:border-[#D96B12] focus:outline-hidden tabular-nums"
            />
            {selectedDateKey !== todayKey ? (
              <button
                type="button"
                onClick={() => setSelectedDateKey(todayKey)}
                className="rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-[#B45309] hover:bg-amber-100"
              >
                {t(UI_COPY.events.resetToday, lang)}
              </button>
            ) : null}

            <button
              type="button"
              onClick={toggleExpandAll}
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F2347] hover:border-[#D96B12] hover:text-[#D96B12]"
            >
              {allExpanded ? t(UI_COPY.events.collapseAll, lang) : t(UI_COPY.events.expandAll, lang)}
            </button>
            <span className="text-xs font-semibold text-slate-600 tabular-nums">
              {filteredEvents.length} / {FESTIVALS_AND_EVENTS.length}
            </span>
          </div>
        </div>

        {/* Status Filter Tabs (All / Live 5-Day Window / Upcoming) */}
        <div
          role="group"
          aria-label={lang === 'hi' ? 'स्थिति फ़िल्टर' : 'Event status filter'}
          className="flex flex-wrap gap-2"
        >
          {[
            { id: 'all' as const, label: t(UI_COPY.events.allCategories, lang), count: scheduledEvents.length },
            { id: 'live' as const, label: t(UI_COPY.events.liveNowFilter, lang), count: liveEvents.length },
            {
              id: 'upcoming' as const,
              label: t(UI_COPY.events.upcomingFilter, lang),
              count: scheduledEvents.length - liveEvents.length,
            },
          ].map((tab) => {
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                aria-pressed={active}
                className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#C2410C] bg-gradient-to-r from-[#F97316] to-[#DB2777] text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-[#D96B12]'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label={lang === 'hi' ? 'श्रेणी फ़िल्टर' : 'Event category filter'}
          className="flex flex-wrap gap-2"
        >
          {categoryOptions.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                aria-pressed={isSelected}
                className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'border-[#4F46E5] bg-gradient-to-r from-[#6D28D9] to-[#2563EB] text-white shadow-xs'
                    : 'border-slate-200 bg-white/90 text-slate-700 hover:border-[#6D28D9]'
                }`}
              >
                {cat.label} ({cat.count})
              </button>
            );
          })}
        </div>

        {/* Month Selector */}
        <div
          role="group"
          aria-label={lang === 'hi' ? 'माह अनुसार फ़िल्टर' : 'Filter by month'}
          className="flex flex-wrap items-center gap-1.5"
        >
          <span className="mr-1 inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === 'hi' ? 'माह:' : 'Month:'}</span>
          </span>
          {MONTH_OPTIONS.map((m) => {
            const active = selectedMonth === m.month;
            return (
              <button
                key={m.month}
                type="button"
                onClick={() => setSelectedMonth(m.month)}
                aria-pressed={active}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#D96B12] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {m.month === 0 ? t(UI_COPY.events.allMonths, lang) : lang === 'hi' ? m.hi : m.en}
              </button>
            );
          })}
        </div>
      </section>

      {/* Events & Festivals Grid */}
      {filteredEvents.length === 0 ? (
        <section className="mt-8 rounded-2xl border border-slate-200 bg-[#FAFAF8] p-8 text-center">
          <h2 className="text-lg font-bold text-[#0F2347]">{t(UI_COPY.events.emptyTitle, lang)}</h2>
          <p className="mt-1.5 text-sm text-slate-600">{t(UI_COPY.events.emptyDesc, lang)}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="btn-3d-navy mt-4 rounded-lg px-4 py-2 text-xs font-semibold text-white"
          >
            {t(UI_COPY.events.resetFilters, lang)}
          </button>
        </section>
      ) : (
        <section aria-label={t(UI_COPY.events.title, lang)} className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((entry) => {
            const item = entry.event;
            const visual = getFestivalVisual(item);
            const catMeta = FESTIVAL_CATEGORY_META[item.category];
            const isExpanded = Boolean(expandedIds[item.id]);
            const quizPath = buildPath(`/quiz/${item.quizMode}`, lang);
            const articlePath = buildPath(`/knowledge/${item.relatedArticleSlug}`, lang);

            const startShort = formatShortEventDate(entry.earlyStartDateKey, lang);
            const mainShort = formatShortEventDate(entry.eventDateKey, lang);

            return (
              <article
                key={item.id}
                className={`flex h-full flex-col overflow-hidden rounded-2xl border ${
                  entry.isLive
                    ? 'border-[#D96B12] bg-gradient-to-br from-[#FFF7ED] via-white to-[#ECFDF5]/60 shadow-sm'
                    : catMeta.surfaceClass
                } transition-colors hover:border-[#0F2347]`}
              >
                <div
                  className={`h-1.5 w-full bg-gradient-to-r ${
                    entry.isLive ? 'from-[#F97316] via-amber-400 to-emerald-500' : catMeta.barGradient
                  }`}
                />
                <HeritageVisual
                  image={visual.image}
                  alt={t(visual.alt, lang)}
                  motif={visual.motif}
                  caption={t(item.name, lang)}
                  aspectClass="aspect-[4/3]"
                />
                <div className="flex flex-1 flex-col p-5">
                  {/* Quiet Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                    <span className={`font-bold ${catMeta.textClass}`}>{t(catMeta.label, lang)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium tabular-nums">{t(item.dateWindow, lang)}</span>
                  </div>

                  {/* 5-Day Early-Start Schedule Status Line */}
                  <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs tabular-nums">
                    {entry.isLive ? (
                      <span className="font-bold text-emerald-700">
                        {entry.status === 'active-today'
                          ? t(UI_COPY.events.happeningToday, lang)
                          : `${t(UI_COPY.events.startedEarlyLabel, lang)} · ${
                              entry.daysUntilEvent === 1
                                ? t(UI_COPY.events.oneDayLeftUnit, lang)
                                : `${entry.daysUntilEvent} ${t(UI_COPY.events.daysLeftUnit, lang)}`
                            }`}
                      </span>
                    ) : (
                      <span className="font-semibold text-slate-600">
                        {t(UI_COPY.events.opensOnLabel, lang)}: {startShort}
                        <span aria-hidden="true"> · </span>
                        {t(UI_COPY.events.festivalDayLabel, lang)}: {mainShort}
                        <span aria-hidden="true"> · </span>
                        {t(UI_COPY.events.startsInPrefix, lang)} {entry.daysUntilEarlyStart}{' '}
                        {entry.daysUntilEarlyStart === 1
                          ? t(UI_COPY.progress.oneDayUnit, lang)
                          : t(UI_COPY.progress.dayUnit, lang)}
                      </span>
                    )}
                  </div>

                  <h2
                    className="mt-2 text-lg font-bold leading-snug text-[#0F2347]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {t(item.name, lang)}
                  </h2>

                  <div className="mt-1.5 flex items-start gap-1.5 text-xs text-slate-600">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D96B12]" aria-hidden="true" />
                    <span>{t(item.regions, lang)}</span>
                  </div>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">
                    {t(item.summary, lang)}
                  </p>

                  {entry.isLive ? (
                    <div className="mt-3 text-[11px] font-semibold text-slate-600 tabular-nums">
                      {t(UI_COPY.events.earlyWindowLabel, lang)}: {startShort} – {mainShort}
                    </div>
                  ) : null}

                  {/* Expandable Customs & Festive Foods */}
                  <div className="mt-4 border-t border-slate-200/70 pt-3">
                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2347] hover:text-[#D96B12]"
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5 text-[#D96B12]" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5 text-[#D96B12]" aria-hidden="true" />
                      )}
                      <span>
                        {isExpanded
                          ? t(UI_COPY.events.hideDetails, lang)
                          : t(UI_COPY.events.showDetails, lang)}
                      </span>
                    </button>

                    {isExpanded ? (
                      <div className="mt-3 space-y-3 border-t border-slate-200/70 pt-3 text-xs text-slate-700">
                        <div className="text-[11px] font-medium text-slate-500">
                          {t(CALENDAR_SYSTEM_LABELS[item.calendarSystem], lang)} ·{' '}
                          {t(UI_COPY.events.earlyWindowLabel, lang)}: {startShort} – {mainShort}
                        </div>
                        <div>
                          <div className="font-bold text-[#0F2347]">
                            {t(UI_COPY.events.traditionsLabel, lang)}
                          </div>
                          <ul className="mt-1.5 space-y-1.5">
                            {item.traditions[lang].map((line, idx) => (
                              <li key={idx} className="flex items-start gap-2 leading-relaxed">
                                <span
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D96B12]"
                                  aria-hidden="true"
                                />
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="border-t border-slate-200/70 pt-2.5">
                          <div className="flex items-center gap-1.5 font-bold text-[#0F2347]">
                            <Utensils className="h-3.5 w-3.5 text-[#D96B12]" aria-hidden="true" />
                            <span>{t(UI_COPY.events.foodsLabel, lang)}</span>
                          </div>
                          <p className="mt-1 leading-relaxed text-slate-700">
                            {t(item.signatureFoods, lang)}
                          </p>
                        </div>
                      </div>
                    ) : null}
                  </div>

                  {/* Card Footer Links */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-3 text-xs font-bold">
                    <a
                      href={quizPath}
                      onClick={(e) => handleNav(e, quizPath)}
                      className="inline-flex items-center gap-1 text-[#D96B12] hover:underline"
                    >
                      <span>{t(UI_COPY.events.playRelatedQuiz, lang)}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={articlePath}
                      onClick={(e) => handleNav(e, articlePath)}
                      className="text-[#0F2347] hover:text-[#D96B12] hover:underline"
                    >
                      {t(UI_COPY.home.readArticle, lang)}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
