import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  CalendarDays,
  ChevronDown,
  Compass,
  Flame,
  Gift,
  Landmark,
  Layers,
  MapPin,
  Menu,
  Sparkles,
  Trophy,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { QUIZ_MODES } from '../data/quizzes';
import { UI_COPY, t } from '../data/translations';
import type { Lang, UserProgressState } from '../types/bharat';
import { getLocalDateKey } from '../utils/quizEngine';
import { buildPath, switchLanguagePath } from '../utils/routing';
import {
  playMenuCloseSound,
  playMenuOpenSound,
} from '../utils/soundEffects';
import {
  getDisplayStreak,
  loadUserProgress,
  subscribeToUserProgress,
} from '../utils/userProgress';
import {
  getCheckInSummary,
  loadCheckInState,
  subscribeToCheckIn,
} from '../utils/dailyCheckIn';
import { openGlobalLeaderboard } from '../utils/leaderboard';
import { BrandMark } from './BrandMark';
import { DailyCheckInWidget } from './DailyCheckInWidget';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  lang: Lang;
  currentPath: string;
  onNavigate: (path: string) => void;
}

type DesktopMenuKey = 'quizzes' | 'explore' | null;

function getQuizModeIcon(modeId: string) {
  switch (modeId) {
    case 'daily':
      return Sparkles;
    case 'india-gk':
      return Trophy;
    case 'guess-state':
      return MapPin;
    case 'guess-monument':
      return Landmark;
    case 'indian-food':
      return UtensilsCrossed;
    default:
      return Compass;
  }
}

export function Header({ lang, currentPath, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState<DesktopMenuKey>(null);
  const [openMobileSection, setOpenMobileSection] = useState<DesktopMenuKey>('quizzes');
  const [userProgress, setUserProgress] = useState<UserProgressState>(() => loadUserProgress());
  const [checkInOpen, setCheckInOpen] = useState(false);
  const [canCheckInToday, setCanCheckInToday] = useState<boolean>(
    () => getCheckInSummary(loadCheckInState(), getLocalDateKey()).canCheckInToday,
  );
  const headerRef = useRef<HTMLElement>(null);
  const hoverCloseTimer = useRef<number | null>(null);

  useEffect(() => {
    return subscribeToUserProgress(() => {
      setUserProgress(loadUserProgress());
    });
  }, []);

  useEffect(() => {
    return subscribeToCheckIn(() => {
      setCanCheckInToday(
        getCheckInSummary(loadCheckInState(), getLocalDateKey()).canCheckInToday,
      );
    });
  }, []);

  // Close desktop dropdowns on outside click or Escape key
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDesktopMenu(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDesktopMenu(null);
        setMobileOpen(false);
        setCheckInOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
      if (hoverCloseTimer.current) window.clearTimeout(hoverCloseTimer.current);
    };
  }, []);

  // Close any open menu when route changes
  useEffect(() => {
    setOpenDesktopMenu(null);
    setMobileOpen(false);
    setCheckInOpen(false);
  }, [currentPath]);

  const scheduleMenuClose = () => {
    if (hoverCloseTimer.current) window.clearTimeout(hoverCloseTimer.current);
    hoverCloseTimer.current = window.setTimeout(() => {
      setOpenDesktopMenu(null);
    }, 150);
  };

  const openMenuImmediately = (key: DesktopMenuKey) => {
    if (hoverCloseTimer.current) window.clearTimeout(hoverCloseTimer.current);
    if (key && openDesktopMenu !== key) {
      playMenuOpenSound();
    }
    setOpenDesktopMenu(key);
  };

  const streakInfo = getDisplayStreak(userProgress, getLocalDateKey());
  const homePath = buildPath('/', lang);
  const quizHubPath = buildPath('/quiz', lang);
  const knowledgePath = buildPath('/knowledge', lang);
  const cultureStudyPath = buildPath('/culture-study', lang);
  const eventsPath = buildPath('/events', lang);
  const categoriesPath = buildPath('/categories', lang);
  const progressPath = buildPath('/profile', lang);
  const aboutPath = buildPath('/about', lang);

  const isQuizzesActive = currentPath === quizHubPath || currentPath.startsWith(`${quizHubPath}/`);
  const isExploreActive =
    currentPath === knowledgePath ||
    currentPath.startsWith(`${knowledgePath}/`) ||
    currentPath === cultureStudyPath ||
    currentPath.startsWith(`${cultureStudyPath}/`) ||
    currentPath === eventsPath ||
    currentPath === categoriesPath;
  const isProgressActive = currentPath === progressPath;

  const exploreItems = [
    {
      label: t(UI_COPY.nav.knowledge, lang),
      description:
        lang === 'hi' ? 'राज्यों, स्मारकों व इतिहास के लेख' : 'Study guides on states & heritage',
      path: knowledgePath,
      icon: BookOpen,
      tone: 'bg-blue-50 text-blue-700',
    },
    {
      label: t(UI_COPY.nav.cultureStudy, lang),
      description:
        lang === 'hi' ? 'नृत्य, संगीत व हथकरघा विरासत' : 'Dance, music & UNESCO traditions',
      path: cultureStudyPath,
      icon: Compass,
      tone: 'bg-pink-50 text-pink-700',
    },
    {
      label: t(UI_COPY.nav.events, lang),
      description:
        lang === 'hi' ? '31 भारतीय पर्व व 5-दिवसीय कैलेंडर' : '31 festivals & 5-day calendar',
      path: eventsPath,
      icon: CalendarDays,
      tone: 'bg-amber-50 text-amber-700',
    },
    {
      label: t(UI_COPY.nav.categories, lang),
      description:
        lang === 'hi' ? 'विषयवार क्विज़ और ज्ञान संग्रह' : 'Browse topics by category',
      path: categoriesPath,
      icon: Layers,
      tone: 'bg-teal-50 text-teal-700',
    },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    setOpenDesktopMenu(null);
    onNavigate(path);
  };

  const enPath = switchLanguagePath(currentPath, 'en');
  const hiPath = switchLanguagePath(currentPath, 'hi');

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-amber-200/80 bg-gradient-to-r from-[#FFF7ED]/95 via-white/95 to-[#ECFEFF]/95 backdrop-blur-sm"
      >
        {/* Vibrant 5-Hue Indian Heritage Ribbon */}
        <div aria-hidden="true" className="bg-heritage-rainbow h-[4px] w-full" />
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
          {/* Zone 1: Single-line brand mark */}
          <a
            href={homePath}
            onClick={(e) => handleLinkClick(e, homePath)}
            className="flex min-w-0 shrink-0 items-center gap-1.5 text-[#0F2347] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B12] sm:gap-2.5"
          >
            <motion.div whileHover={{ rotate: 12, scale: 1.06 }} transition={{ duration: 0.2 }}>
              <BrandMark className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" />
            </motion.div>
            <span
              className="text-[15px] font-bold tracking-tight sm:text-lg"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(UI_COPY.brandName, lang)}
            </span>
          </a>

          {/* Zone 2: Desktop navigation with animated dropdown sub-menus */}
          <nav
            aria-label={lang === 'hi' ? 'मुख्य नेविगेशन' : 'Primary navigation'}
            className="hidden items-center gap-2 md:flex lg:gap-4"
          >
            {/* Quizzes Sub-menu */}
            <div
              className="relative"
              onMouseEnter={() => openMenuImmediately('quizzes')}
              onMouseLeave={scheduleMenuClose}
            >
              <button
                type="button"
                data-sound="custom"
                onClick={() =>
                  setOpenDesktopMenu((prev) => {
                    const next = prev === 'quizzes' ? null : 'quizzes';
                    if (next) playMenuOpenSound();
                    else playMenuCloseSound();
                    return next;
                  })
                }
                aria-expanded={openDesktopMenu === 'quizzes'}
                aria-haspopup="menu"
                className={`relative inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B12] ${
                  isQuizzesActive || openDesktopMenu === 'quizzes'
                    ? 'text-[#D96B12]'
                    : 'text-slate-700 hover:bg-amber-50/70 hover:text-[#0F2347]'
                }`}
              >
                <span>{t(UI_COPY.nav.quizzes, lang)}</span>
                <motion.span
                  animate={{ rotate: openDesktopMenu === 'quizzes' ? 180 : 0 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex"
                >
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                </motion.span>
                {isQuizzesActive ? (
                  <motion.span
                    layoutId="header-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-3 -bottom-0.5 h-[2.5px] rounded-full bg-gradient-to-r from-[#F97316] to-[#DB2777]"
                  />
                ) : null}
              </button>

              <AnimatePresence>
                {openDesktopMenu === 'quizzes' ? (
                  <motion.div
                    key="desktop-quizzes-menu"
                    role="menu"
                    initial={{ opacity: 0, y: -10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-full z-50 mt-2 w-[340px] overflow-hidden rounded-2xl border border-amber-200/90 bg-white/98 p-2 shadow-2xl backdrop-blur-md"
                  >
                    <div className="grid grid-cols-1 gap-0.5">
                      {QUIZ_MODES.map((mode, idx) => {
                        const Icon = getQuizModeIcon(mode.id);
                        const modePath = buildPath(`/quiz/${mode.id}`, lang);
                        const activeMode = currentPath === modePath;
                        return (
                          <motion.a
                            key={mode.id}
                            href={modePath}
                            role="menuitem"
                            onClick={(e) => handleLinkClick(e, modePath)}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.2,
                              delay: idx * 0.03,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                              activeMode
                                ? 'bg-amber-50 text-[#9A3412]'
                                : 'text-[#0F2347] hover:bg-gradient-to-r hover:from-[#FFF7ED] hover:to-[#F0FDFA]'
                            }`}
                          >
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#FFF7ED] to-[#FEF3C7] text-[#D96B12] shadow-xs">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span className="min-w-0">
                              <span className="block truncate text-sm font-semibold">
                                {t(mode.shortTitle, lang)}
                              </span>
                              <span className="block truncate text-[11px] text-slate-500">
                                {t(mode.title, lang)}
                              </span>
                            </span>
                          </motion.a>
                        );
                      })}
                    </div>
                    <div className="mt-1 border-t border-slate-100 pt-1.5">
                      <a
                        href={quizHubPath}
                        role="menuitem"
                        onClick={(e) => handleLinkClick(e, quizHubPath)}
                        className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-bold text-[#0F766E] transition-colors hover:bg-teal-50"
                      >
                        <span>{lang === 'hi' ? 'सभी क्विज़ देखें' : 'View All Quizzes'}</span>
                        <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Explore / Knowledge Sub-menu */}
            <div
              className="relative"
              onMouseEnter={() => openMenuImmediately('explore')}
              onMouseLeave={scheduleMenuClose}
            >
              <button
                type="button"
                data-sound="custom"
                onClick={() =>
                  setOpenDesktopMenu((prev) => {
                    const next = prev === 'explore' ? null : 'explore';
                    if (next) playMenuOpenSound();
                    else playMenuCloseSound();
                    return next;
                  })
                }
                aria-expanded={openDesktopMenu === 'explore'}
                aria-haspopup="menu"
                className={`relative inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B12] ${
                  isExploreActive || openDesktopMenu === 'explore'
                    ? 'text-[#D96B12]'
                    : 'text-slate-700 hover:bg-teal-50/70 hover:text-[#0F2347]'
                }`}
              >
                <span>{lang === 'hi' ? 'अन्वेषण' : 'Explore'}</span>
                <motion.span
                  animate={{ rotate: openDesktopMenu === 'explore' ? 180 : 0 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex"
                >
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                </motion.span>
                {isExploreActive ? (
                  <motion.span
                    layoutId="header-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-3 -bottom-0.5 h-[2.5px] rounded-full bg-gradient-to-r from-[#0D9488] to-[#2563EB]"
                  />
                ) : null}
              </button>

              <AnimatePresence>
                {openDesktopMenu === 'explore' ? (
                  <motion.div
                    key="desktop-explore-menu"
                    role="menu"
                    initial={{ opacity: 0, y: -10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-full z-50 mt-2 w-[310px] overflow-hidden rounded-2xl border border-teal-200/90 bg-white/98 p-2 shadow-2xl backdrop-blur-md"
                  >
                    <div className="grid grid-cols-1 gap-0.5">
                      {exploreItems.map((item, idx) => {
                        const Icon = item.icon;
                        const active =
                          currentPath === item.path || currentPath.startsWith(`${item.path}/`);
                        return (
                          <motion.a
                            key={item.path}
                            href={item.path}
                            role="menuitem"
                            onClick={(e) => handleLinkClick(e, item.path)}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.2,
                              delay: idx * 0.035,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                              active
                                ? 'bg-teal-50 text-[#0F766E]'
                                : 'text-[#0F2347] hover:bg-gradient-to-r hover:from-[#F0FDFA] hover:to-[#FFF7ED]'
                            }`}
                          >
                            <span
                              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${item.tone}`}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span className="min-w-0">
                              <span className="block truncate text-sm font-semibold">
                                {item.label}
                              </span>
                              <span className="block truncate text-[11px] text-slate-500">
                                {item.description}
                              </span>
                            </span>
                          </motion.a>
                        );
                      })}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Direct Events link for quick 1-click access */}
            <a
              href={eventsPath}
              onClick={(e) => handleLinkClick(e, eventsPath)}
              className={`relative inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B12] ${
                currentPath === eventsPath
                  ? 'text-[#D96B12]'
                  : 'text-slate-700 hover:bg-amber-50/70 hover:text-[#0F2347]'
              }`}
            >
              <span>{t(UI_COPY.nav.events, lang)}</span>
            </a>

            {/* Progress & Streak link */}
            <a
              href={progressPath}
              onClick={(e) => handleLinkClick(e, progressPath)}
              className={`relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B12] ${
                isProgressActive
                  ? 'text-[#D96B12]'
                  : 'text-slate-700 hover:bg-amber-50/70 hover:text-[#0F2347]'
              }`}
            >
              <span>{t(UI_COPY.nav.progress, lang)}</span>
              {streakInfo.activeStreak > 0 ? (
                <span
                  title={t(UI_COPY.progress.currentStreak, lang)}
                  className="inline-flex items-center gap-0.5 text-xs font-bold text-[#D96B12] tabular-nums"
                >
                  <Flame className="animate-flame-pulse h-3.5 w-3.5" aria-hidden="true" />
                  <span>{streakInfo.activeStreak}</span>
                </span>
              ) : null}
              {isProgressActive ? (
                <motion.span
                  layoutId="header-active-underline"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-x-3 -bottom-0.5 h-[2.5px] rounded-full bg-gradient-to-r from-[#F97316] to-[#DB2777]"
                />
              ) : null}
            </a>
          </nav>

          {/* Zone 3: Animated Language Switch + daily check-in + mobile menu button */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div
              role="group"
              aria-label={lang === 'hi' ? 'भाषा चुनें' : 'Select language'}
              className="relative inline-flex items-center rounded-lg border border-amber-200 bg-white/90 p-0.5 shadow-xs"
            >
              <a
                href={enPath}
                onClick={(e) => handleLinkClick(e, enPath)}
                lang="en"
                aria-current={lang === 'en' ? 'true' : undefined}
                className={`relative z-10 shrink-0 whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-semibold transition-colors duration-150 sm:px-2.5 sm:text-xs ${
                  lang === 'en' ? 'text-white' : 'text-slate-700 hover:text-[#0F2347]'
                }`}
              >
                {lang === 'en' ? (
                  <motion.span
                    layoutId="lang-switch-pill"
                    transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-md bg-gradient-to-r from-[#1D4ED8] to-[#0D9488] shadow-xs"
                  />
                ) : null}
                EN
              </a>
              <a
                href={hiPath}
                onClick={(e) => handleLinkClick(e, hiPath)}
                lang="hi"
                aria-current={lang === 'hi' ? 'true' : undefined}
                className={`relative z-10 shrink-0 whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-semibold transition-colors duration-150 sm:px-2.5 sm:text-xs ${
                  lang === 'hi' ? 'text-white' : 'text-slate-700 hover:text-[#0F2347]'
                }`}
              >
                {lang === 'hi' ? (
                  <motion.span
                    layoutId="lang-switch-pill"
                    transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-md bg-gradient-to-r from-[#F97316] to-[#DB2777] shadow-xs"
                  />
                ) : null}
                हिंदी
              </a>
            </div>

            <PWAInstallButton lang={lang} compact />

            <button
              type="button"
              data-sound="custom"
              onClick={() => openGlobalLeaderboard('score')}
              aria-haspopup="dialog"
              aria-label={lang === 'hi' ? 'वैश्विक लीडरबोर्ड खोलें' : 'Open global leaderboard'}
              title={lang === 'hi' ? 'ग्लोबल लीडरबोर्ड' : 'Global Leaderboard'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-200 bg-indigo-50/80 text-indigo-700 transition-colors hover:bg-indigo-100 sm:h-10 sm:w-10"
            >
              <Trophy className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              data-sound="custom"
              onClick={() => {
                setCheckInOpen((prev) => {
                  const next = !prev;
                  if (next) playMenuOpenSound();
                  else playMenuCloseSound();
                  return next;
                });
              }}
              aria-expanded={checkInOpen}
              aria-haspopup="dialog"
              aria-label={lang === 'hi' ? 'दैनिक चेक-इन पुरस्कार' : 'Daily check-in rewards'}
              title={
                canCheckInToday
                  ? lang === 'hi'
                    ? 'आज का पुरस्कार लें!'
                    : 'Claim today’s reward!'
                  : lang === 'hi'
                    ? 'दैनिक चेक-इन'
                    : 'Daily Check-In'
              }
              className={`relative inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors sm:h-10 sm:w-10 ${
                canCheckInToday
                  ? 'border-amber-300 bg-gradient-to-br from-amber-50 to-orange-100 text-[#D96B12] hover:from-amber-100 hover:to-orange-100'
                  : 'border-slate-200 bg-white/90 text-slate-600 hover:bg-amber-50 hover:text-[#D96B12]'
              }`}
            >
              <Gift className="h-4 w-4" aria-hidden="true" />
              {canCheckInToday ? (
                <span
                  aria-hidden="true"
                  className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5"
                >
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-orange-500 ring-2 ring-white" />
                </span>
              ) : null}
            </button>

            <button
              type="button"
              data-sound="custom"
              onClick={() =>
                setMobileOpen((prev) => {
                  const next = !prev;
                  if (next) playMenuOpenSound();
                  else playMenuCloseSound();
                  return next;
                })
              }
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen
                  ? lang === 'hi'
                    ? 'मेनू बंद करें'
                    : 'Close navigation menu'
                  : lang === 'hi'
                    ? 'मेनू खोलें'
                    : 'Open navigation menu'
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white/90 text-[#0F2347] hover:bg-slate-50 sm:h-10 sm:w-10 md:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="icon-close"
                    initial={{ rotate: -90, scale: 0.7, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: 90, scale: 0.7, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex"
                  >
                    <X className="h-5 w-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="icon-menu"
                    initial={{ rotate: 90, scale: 0.7, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: -90, scale: 0.7, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex"
                  >
                    <Menu className="h-5 w-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer with animated accordion sub-menus */}
        <AnimatePresence>
          {mobileOpen ? (
            <motion.nav
              key="mobile-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              aria-label={lang === 'hi' ? 'मोबाइल नेविगेशन' : 'Mobile navigation'}
              className="max-h-[78vh] overflow-y-auto overflow-x-hidden border-t border-amber-200 bg-white/98 px-4 py-3 shadow-xl md:hidden"
            >
              <div className="space-y-2">
                {/* Mobile Quizzes Accordion */}
                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, delay: 0.03 }}
                  className="overflow-hidden rounded-xl border border-amber-100 bg-[#FFF7ED]/50"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMobileSection((prev) => (prev === 'quizzes' ? null : 'quizzes'))
                    }
                    aria-expanded={openMobileSection === 'quizzes'}
                    className="flex w-full items-center justify-between px-3.5 py-2.5 text-sm font-bold text-[#0F2347]"
                  >
                    <span>{t(UI_COPY.nav.quizzes, lang)}</span>
                    <motion.span
                      animate={{ rotate: openMobileSection === 'quizzes' ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="h-4 w-4 text-[#D96B12]" aria-hidden="true" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {openMobileSection === 'quizzes' ? (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden border-t border-amber-100 bg-white/90 px-2 py-1.5"
                      >
                        {QUIZ_MODES.map((mode, idx) => {
                          const Icon = getQuizModeIcon(mode.id);
                          const modePath = buildPath(`/quiz/${mode.id}`, lang);
                          return (
                            <motion.li
                              key={mode.id}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.18, delay: idx * 0.03 }}
                            >
                              <a
                                href={modePath}
                                onClick={(e) => handleLinkClick(e, modePath)}
                                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-[#0F2347] hover:bg-amber-50"
                              >
                                <Icon className="h-4 w-4 text-[#D96B12]" aria-hidden="true" />
                                <span>{t(mode.shortTitle, lang)}</span>
                              </a>
                            </motion.li>
                          );
                        })}
                        <li>
                          <a
                            href={quizHubPath}
                            onClick={(e) => handleLinkClick(e, quizHubPath)}
                            className="mt-1 block rounded-lg px-2.5 py-2 text-xs font-bold text-[#0F766E] hover:bg-teal-50"
                          >
                            {lang === 'hi' ? 'सभी क्विज़ →' : 'All Quizzes →'}
                          </a>
                        </li>
                      </motion.ul>
                    ) : null}
                  </AnimatePresence>
                </motion.div>

                {/* Mobile Explore Accordion */}
                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, delay: 0.07 }}
                  className="overflow-hidden rounded-xl border border-teal-100 bg-[#F0FDFA]/60"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMobileSection((prev) => (prev === 'explore' ? null : 'explore'))
                    }
                    aria-expanded={openMobileSection === 'explore'}
                    className="flex w-full items-center justify-between px-3.5 py-2.5 text-sm font-bold text-[#0F2347]"
                  >
                    <span>{lang === 'hi' ? 'अन्वेषण व ज्ञान' : 'Explore & Knowledge'}</span>
                    <motion.span
                      animate={{ rotate: openMobileSection === 'explore' ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {openMobileSection === 'explore' ? (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden border-t border-teal-100 bg-white/90 px-2 py-1.5"
                      >
                        {exploreItems.map((item, idx) => {
                          const Icon = item.icon;
                          return (
                            <motion.li
                              key={item.path}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.18, delay: idx * 0.03 }}
                            >
                              <a
                                href={item.path}
                                onClick={(e) => handleLinkClick(e, item.path)}
                                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-[#0F2347] hover:bg-teal-50"
                              >
                                <Icon className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                                <span>{item.label}</span>
                              </a>
                            </motion.li>
                          );
                        })}
                      </motion.ul>
                    ) : null}
                  </AnimatePresence>
                </motion.div>

                {/* Direct Links */}
                <motion.button
                  type="button"
                  data-sound="custom"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, delay: 0.1 }}
                  onClick={() => {
                    setMobileOpen(false);
                    openGlobalLeaderboard('score');
                  }}
                  className="flex w-full items-center justify-between rounded-xl border border-indigo-200 bg-indigo-50/70 px-3.5 py-2.5 text-left text-sm font-semibold text-[#0F2347] transition-colors hover:bg-indigo-100/70"
                >
                  <span className="flex items-center gap-2.5">
                    <Trophy className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'ग्लोबल लीडरबोर्ड' : 'Global Leaderboard'}</span>
                  </span>
                  <span className="text-xs font-semibold text-indigo-600" aria-hidden="true">
                    →
                  </span>
                </motion.button>
                <motion.a
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, delay: 0.12 }}
                  href={progressPath}
                  onClick={(e) => handleLinkClick(e, progressPath)}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0F2347] hover:bg-slate-50"
                >
                  <span>{t(UI_COPY.nav.progress, lang)}</span>
                  {streakInfo.activeStreak > 0 ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#D96B12] tabular-nums">
                      <Flame className="animate-flame-pulse h-3.5 w-3.5" aria-hidden="true" />
                      <span>{streakInfo.activeStreak}</span>
                    </span>
                  ) : null}
                </motion.a>
                <motion.a
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, delay: 0.15 }}
                  href={aboutPath}
                  onClick={(e) => handleLinkClick(e, aboutPath)}
                  className="block rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0F2347] hover:bg-slate-50"
                >
                  {t(UI_COPY.nav.about, lang)}
                </motion.a>
                <div className="pt-1">
                  <PWAInstallButton lang={lang} className="w-full justify-center py-2.5 text-sm" />
                </div>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>

      {/* Dimmed backdrop behind open mobile menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            key="mobile-backdrop"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-30 bg-[#091730]/35 backdrop-blur-[2px] md:hidden"
          />
        ) : null}
      </AnimatePresence>

      {/* Quick Daily Check-In Modal */}
      <AnimatePresence>
        {checkInOpen ? (
          <motion.div
            key="checkin-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
              playMenuCloseSound();
              setCheckInOpen(false);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#091730]/55 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'hi' ? 'दैनिक चेक-इन पुरस्कार' : 'Daily check-in rewards'}
          >
            <motion.div
              key="checkin-modal-panel"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl shadow-2xl"
            >
              <button
                type="button"
                data-sound="custom"
                onClick={() => {
                  playMenuCloseSound();
                  setCheckInOpen(false);
                }}
                aria-label={lang === 'hi' ? 'चेक-इन बंद करें' : 'Close daily check-in'}
                className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-amber-200/80 bg-white/95 text-slate-600 shadow-sm transition-colors hover:bg-amber-50 hover:text-[#0F2347]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              <DailyCheckInWidget lang={lang} compact />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
