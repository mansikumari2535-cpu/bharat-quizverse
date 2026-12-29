import { useEffect, useState } from 'react';
import { Flame, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { UI_COPY, t } from '../data/translations';
import type { Lang, UserProgressState } from '../types/bharat';
import { getLocalDateKey } from '../utils/quizEngine';
import { buildPath, switchLanguagePath } from '../utils/routing';
import {
  getDisplayStreak,
  loadUserProgress,
  subscribeToUserProgress,
} from '../utils/userProgress';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  lang: Lang;
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Header({ lang, currentPath, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userProgress, setUserProgress] = useState<UserProgressState>(() => loadUserProgress());

  useEffect(() => {
    return subscribeToUserProgress(() => {
      setUserProgress(loadUserProgress());
    });
  }, []);

  const streakInfo = getDisplayStreak(userProgress, getLocalDateKey());
  const progressPath = buildPath('/profile', lang);

  const navItems = [
    { label: t(UI_COPY.nav.quizzes, lang), path: buildPath('/quiz', lang) },
    { label: t(UI_COPY.nav.knowledge, lang), path: buildPath('/knowledge', lang) },
    { label: t(UI_COPY.nav.cultureStudy, lang), path: buildPath('/culture-study', lang) },
    { label: t(UI_COPY.nav.events, lang), path: buildPath('/events', lang) },
    { label: t(UI_COPY.nav.categories, lang), path: buildPath('/categories', lang) },
    { label: t(UI_COPY.nav.progress, lang), path: progressPath },
  ];

  const mobileNavItems = [
    ...navItems,
    { label: t(UI_COPY.nav.about, lang), path: buildPath('/about', lang) },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  const enPath = switchLanguagePath(currentPath, 'en');
  const hiPath = switchLanguagePath(currentPath, 'hi');

  return (
    <header className="sticky top-0 z-40 border-b border-amber-200/80 bg-gradient-to-r from-[#FFF7ED]/95 via-white/95 to-[#ECFEFF]/95 backdrop-blur-sm">
      {/* Vibrant 5-Hue Indian Heritage Ribbon */}
      <div aria-hidden="true" className="bg-heritage-rainbow h-[4px] w-full" />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        {/* Zone 1: Single-line brand mark */}
        <a
          href={buildPath('/', lang)}
          onClick={(e) => handleLinkClick(e, buildPath('/', lang))}
          className="flex shrink-0 items-center gap-2.5 text-[#0F2347] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B12]"
        >
          <BrandMark className="h-7 w-7 shrink-0" />
          <span
            className="text-lg font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t(UI_COPY.brandName, lang)}
          </span>
        </a>

        {/* Zone 2: 5 single-line navigation links */}
        <nav
          aria-label={lang === 'hi' ? 'मुख्य नेविगेशन' : 'Primary navigation'}
          className="hidden items-center gap-5 md:flex lg:gap-6"
        >
          {navItems.map((item) => {
            const isActive =
              currentPath === item.path ||
              (item.path !== buildPath('/', lang) && currentPath.startsWith(`${item.path}/`));
            const showStreak = item.path === progressPath && streakInfo.activeStreak > 0;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B12] ${
                  isActive
                    ? 'text-[#D96B12] underline decoration-[#D96B12] decoration-2 underline-offset-8'
                    : 'text-slate-700 hover:text-[#0F2347] hover:underline hover:decoration-slate-300 hover:underline-offset-8'
                }`}
              >
                <span>{item.label}</span>
                {showStreak ? (
                  <span
                    title={t(UI_COPY.progress.currentStreak, lang)}
                    className="inline-flex items-center gap-0.5 text-xs font-bold text-[#D96B12] tabular-nums"
                  >
                    <Flame className="animate-flame-pulse h-3.5 w-3.5" aria-hidden="true" />
                    <span>{streakInfo.activeStreak}</span>
                  </span>
                ) : null}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switch + mobile menu button */}
        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label={lang === 'hi' ? 'भाषा चुनें' : 'Select language'}
            className="inline-flex items-center rounded-lg border border-amber-200 bg-white/90 p-0.5 shadow-xs"
          >
            <a
              href={enPath}
              onClick={(e) => handleLinkClick(e, enPath)}
              lang="en"
              aria-current={lang === 'en' ? 'true' : undefined}
              className={`shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-colors duration-150 ${
                lang === 'en'
                  ? 'bg-gradient-to-r from-[#1D4ED8] to-[#0D9488] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#0F2347]'
              }`}
            >
              EN
            </a>
            <a
              href={hiPath}
              onClick={(e) => handleLinkClick(e, hiPath)}
              lang="hi"
              aria-current={lang === 'hi' ? 'true' : undefined}
              className={`shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-colors duration-150 ${
                lang === 'hi'
                  ? 'bg-gradient-to-r from-[#F97316] to-[#DB2777] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#0F2347]'
              }`}
            >
              हिंदी
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#0F2347] hover:bg-slate-50 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label={lang === 'hi' ? 'मोबाइल नेविगेशन' : 'Mobile navigation'}
            className="overflow-hidden border-t border-slate-200 bg-white px-4 py-3 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {mobileNavItems.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[#0F2347] hover:bg-slate-50"
                  >
                    <span>{item.label}</span>
                    {item.path === progressPath && streakInfo.activeStreak > 0 ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#D96B12] tabular-nums">
                        <Flame className="animate-flame-pulse h-3.5 w-3.5" aria-hidden="true" />
                        <span>{streakInfo.activeStreak}</span>
                      </span>
                    ) : null}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
