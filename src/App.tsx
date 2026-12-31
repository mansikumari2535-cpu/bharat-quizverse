import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  FestivalAmbientBackdrop,
  FestivalLightsGarland,
  FestivalWishBanner,
} from './components/FestivalAtmosphere';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import {
  GlobalButtonFeedback,
  InitialWebPageSweep,
  MotionPageTransition,
  RouteProgressBar,
} from './components/MotionPrimitives';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { OfflineIndicator } from './components/PWAInstallButton';
import { WebSearchChatbotLauncher } from './components/WebSearchChatbotLauncher';
import { KNOWLEDGE_ARTICLE_SUMMARIES } from './data/articleSummaries';
import { QUIZ_MODES } from './data/quizzes';
import { UI_COPY, t } from './data/translations';
import { resolveFestivalAtmosphere } from './utils/festivalAtmosphere';
import {
  parseSharedAvatarFromSearch,
  subscribeToAvatarStudioOpen,
} from './utils/avatarExport';
import {
  subscribeToBadgeCelebrations,
  type BadgeCelebrationItem,
} from './utils/dailyCheckIn';
import {
  subscribeToLeaderboardOpen,
  type LeaderboardSortKey,
} from './utils/leaderboard';
import { getLocalDateKey } from './utils/quizEngine';
import { parseRoute } from './utils/routing';
import { loadUserProgress, saveUserProfile } from './utils/userProgress';

const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage })),
);
const QuizHubPage = lazy(() =>
  import('./pages/QuizPages').then((m) => ({ default: m.QuizHubPage })),
);
const QuizPlayPage = lazy(() =>
  import('./pages/QuizPages').then((m) => ({ default: m.QuizPlayPage })),
);
const KnowledgeHubPage = lazy(() =>
  import('./pages/KnowledgePages').then((m) => ({ default: m.KnowledgeHubPage })),
);
const ArticleDetailPage = lazy(() =>
  import('./pages/KnowledgePages').then((m) => ({ default: m.ArticleDetailPage })),
);
const CultureStudyPage = lazy(() =>
  import('./pages/CultureStudyPage').then((m) => ({ default: m.CultureStudyPage })),
);
const CategoriesPage = lazy(() =>
  import('./pages/CategoriesPage').then((m) => ({ default: m.CategoriesPage })),
);
const EventsPage = lazy(() =>
  import('./pages/EventsPage').then((m) => ({ default: m.EventsPage })),
);
const ProfilePage = lazy(() =>
  import('./pages/ProfilePage').then((m) => ({ default: m.ProfilePage })),
);
const AboutPage = lazy(() =>
  import('./pages/TrustPages').then((m) => ({ default: m.AboutPage })),
);
const ContactPage = lazy(() =>
  import('./pages/TrustPages').then((m) => ({ default: m.ContactPage })),
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/TrustPages').then((m) => ({ default: m.PrivacyPolicyPage })),
);
const DisclaimerPage = lazy(() =>
  import('./pages/TrustPages').then((m) => ({ default: m.DisclaimerPage })),
);
const TermsPage = lazy(() =>
  import('./pages/TrustPages').then((m) => ({ default: m.TermsPage })),
);
const LicensesPage = lazy(() =>
  import('./pages/TrustPages').then((m) => ({ default: m.LicensesPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/TrustPages').then((m) => ({ default: m.NotFoundPage })),
);

const LazyAvatarStudioModal = lazy(() =>
  import('./components/AvatarStudioModal').then((m) => ({ default: m.AvatarStudioModal })),
);
const LazyGlobalLeaderboardModal = lazy(() =>
  import('./components/GlobalLeaderboardModal').then((m) => ({
    default: m.GlobalLeaderboardModal,
  })),
);
const LazyBadgeUnlockPopup = lazy(() =>
  import('./components/BadgeUnlockPopup').then((m) => ({ default: m.BadgeUnlockPopup })),
);

const FESTIVAL_LIGHTS_PREF_KEY = 'bharat_festival_lights_v1';

interface StoredFestivalPrefs {
  lightsEnabled: boolean;
}

function loadFestivalPrefs(): StoredFestivalPrefs {
  if (typeof window === 'undefined') {
    return { lightsEnabled: true };
  }
  try {
    const raw = window.localStorage.getItem(FESTIVAL_LIGHTS_PREF_KEY);
    if (!raw) return { lightsEnabled: true };
    const parsed = JSON.parse(raw) as Partial<StoredFestivalPrefs>;
    return {
      lightsEnabled: typeof parsed.lightsEnabled === 'boolean' ? parsed.lightsEnabled : true,
    };
  } catch {
    return { lightsEnabled: true };
  }
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname || '/';
    }
    return '/';
  });

  const [initialPrefs] = useState<StoredFestivalPrefs>(() => loadFestivalPrefs());
  const [lightsEnabled, setLightsEnabled] = useState<boolean>(initialPrefs.lightsEnabled);
  const [bannerDismissed, setBannerDismissed] = useState<boolean>(false);

  const [avatarStudioOpen, setAvatarStudioOpen] = useState(false);
  const [avatarStudioTab, setAvatarStudioTab] = useState<'gallery' | 'custom'>('gallery');
  const [avatarStudioInitial, setAvatarStudioInitial] = useState<string>('🦚');
  const avatarSelectCallbackRef = useRef<((avatarValue: string) => void) | null>(null);

  const [leaderboardMounted, setLeaderboardMounted] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem('bharat_lb_redirect_pending') === '1';
    } catch {
      return false;
    }
  });
  const [leaderboardInitialTab, setLeaderboardInitialTab] = useState<LeaderboardSortKey | undefined>(
    undefined,
  );
  const [badgePopupItems, setBadgePopupItems] = useState<BadgeCelebrationItem[] | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(
        FESTIVAL_LIGHTS_PREF_KEY,
        JSON.stringify({ lightsEnabled }),
      );
    } catch {
      // Ignore storage quota restrictions
    }
  }, [lightsEnabled]);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const sharedAvatar = parseSharedAvatarFromSearch(window.location.search);
      if (sharedAvatar) {
        setAvatarStudioTab('custom');
        setAvatarStudioInitial(sharedAvatar);
        setAvatarStudioOpen(true);
      }
    }
    const unsubAvatar = subscribeToAvatarStudioOpen((payload) => {
      const progress = loadUserProgress();
      setAvatarStudioTab(payload.initialTab ?? 'gallery');
      setAvatarStudioInitial(
        payload.initialAvatar ?? ((progress.profile?.avatarId || '').trim() || '🦚'),
      );
      avatarSelectCallbackRef.current = payload.onSelect ?? null;
      setAvatarStudioOpen(true);
    });
    const unsubLeaderboard = subscribeToLeaderboardOpen((tab) => {
      if (tab) setLeaderboardInitialTab(tab);
      setLeaderboardMounted(true);
    });
    const unsubBadges = subscribeToBadgeCelebrations((items) => {
      setBadgePopupItems(items);
    });
    return () => {
      unsubAvatar();
      unsubLeaderboard();
      unsubBadges();
    };
  }, []);

  const navigate = useCallback((nextPath: string) => {
    const cleaned = nextPath || '/';
    if (window.location.pathname !== cleaned) {
      window.history.pushState({}, '', cleaned);
    }
    setPathname(cleaned);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const route = parseRoute(pathname);

  const todayKey = getLocalDateKey();
  const festivalAtmosphere = useMemo(
    () => resolveFestivalAtmosphere(todayKey),
    [todayKey],
  );

  const assistantContext = useMemo(() => {
    if (route.page === 'quiz-play') {
      const modeInfo = QUIZ_MODES.find((m) => m.id === route.mode);
      return {
        pageTitle: t(UI_COPY.nav.quizzes, route.lang),
        quizTitle: modeInfo ? t(modeInfo.title, route.lang) : undefined,
      };
    }
    if (route.page === 'article') {
      const articleInfo = KNOWLEDGE_ARTICLE_SUMMARIES.find((a) => a.slug === route.slug);
      return {
        pageTitle: articleInfo
          ? t(articleInfo.title, route.lang)
          : t(UI_COPY.nav.knowledge, route.lang),
        quizTitle: undefined,
      };
    }
    if (route.page === 'culture-study') {
      return {
        pageTitle: t(UI_COPY.cultureStudy.title, route.lang),
        quizTitle: undefined,
      };
    }
    if (route.page === 'events') {
      return {
        pageTitle: t(UI_COPY.events.title, route.lang),
        quizTitle: undefined,
      };
    }
    if (route.page === 'profile') {
      return {
        pageTitle: t(UI_COPY.nav.progress, route.lang),
        quizTitle: undefined,
      };
    }
    return {
      pageTitle: t(UI_COPY.brandName, route.lang),
      quizTitle: undefined,
    };
  }, [route]);

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage lang={route.lang} currentPath={pathname} onNavigate={navigate} />;
      case 'quiz-hub':
        return <QuizHubPage lang={route.lang} currentPath={pathname} onNavigate={navigate} />;
      case 'quiz-play':
        return (
          <QuizPlayPage
            lang={route.lang}
            modeSlug={route.mode}
            currentPath={pathname}
            onNavigate={navigate}
          />
        );
      case 'knowledge-hub':
        return <KnowledgeHubPage lang={route.lang} currentPath={pathname} onNavigate={navigate} />;
      case 'culture-study':
        return <CultureStudyPage lang={route.lang} currentPath={pathname} onNavigate={navigate} />;
      case 'article':
        return (
          <ArticleDetailPage
            lang={route.lang}
            slug={route.slug}
            currentPath={pathname}
            onNavigate={navigate}
          />
        );
      case 'categories':
        return <CategoriesPage lang={route.lang} currentPath={pathname} onNavigate={navigate} />;
      case 'events':
        return <EventsPage lang={route.lang} currentPath={pathname} onNavigate={navigate} />;
      case 'profile':
        return <ProfilePage lang={route.lang} currentPath={pathname} onNavigate={navigate} />;
      case 'about':
        return <AboutPage lang={route.lang} currentPath={pathname} onNavigate={navigate} />;
      case 'contact':
        return <ContactPage lang={route.lang} currentPath={pathname} onNavigate={navigate} />;
      case 'privacy-policy':
        return <PrivacyPolicyPage lang={route.lang} currentPath={pathname} onNavigate={navigate} />;
      case 'disclaimer':
        return <DisclaimerPage lang={route.lang} currentPath={pathname} onNavigate={navigate} />;
      case 'terms':
        return <TermsPage lang={route.lang} currentPath={pathname} onNavigate={navigate} />;
      case 'licenses':
        return <LicensesPage lang={route.lang} currentPath={pathname} onNavigate={navigate} />;
      case 'not-found':
      default:
        return <NotFoundPage lang={route.lang} currentPath={pathname} onNavigate={navigate} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-canvas-utsav relative flex min-h-screen flex-col text-[#0F2347]">
        <RouteProgressBar routeKey={pathname} />
        <InitialWebPageSweep />
        <GlobalButtonFeedback />
        <FestivalAmbientBackdrop atmosphere={festivalAtmosphere} lightsEnabled={lightsEnabled} />
        <Header lang={route.lang} currentPath={pathname} onNavigate={navigate} />
        <FestivalLightsGarland atmosphere={festivalAtmosphere} lightsEnabled={lightsEnabled} />
        <main id="main-content" className="relative z-10 flex-1">
          <FestivalWishBanner
            lang={route.lang}
            atmosphere={festivalAtmosphere}
            lightsEnabled={lightsEnabled}
            dismissed={bannerDismissed}
            onToggleLights={() => setLightsEnabled((prev) => !prev)}
            onDismiss={() => setBannerDismissed(true)}
            onNavigate={navigate}
          />
          <MotionPageTransition pageKey={pathname}>
            <Suspense fallback={<div className="min-h-[65vh]" aria-hidden="true" />}>
              {renderPage()}
            </Suspense>
          </MotionPageTransition>
        </main>
        <div className="relative z-10">
          <Footer
            lang={route.lang}
            currentPath={pathname}
            onNavigate={navigate}
            festivalControl={{
              lightsEnabled,
              bannerDismissed,
              onToggleLights: () => setLightsEnabled((prev) => !prev),
              onShowBanner: () => setBannerDismissed(false),
            }}
          />
        </div>
        <WebSearchChatbotLauncher
          lang={route.lang}
          pageTitle={assistantContext.pageTitle}
          quizTitle={assistantContext.quizTitle}
          onNavigate={navigate}
        />
        {badgePopupItems ? (
          <Suspense fallback={null}>
            <LazyBadgeUnlockPopup lang={route.lang} initialQueue={badgePopupItems} />
          </Suspense>
        ) : null}
        {leaderboardMounted ? (
          <Suspense fallback={null}>
            <LazyGlobalLeaderboardModal
              lang={route.lang}
              initialOpen
              initialTab={leaderboardInitialTab}
            />
          </Suspense>
        ) : null}
        {avatarStudioOpen ? (
          <Suspense fallback={null}>
            <LazyAvatarStudioModal
              isOpen={avatarStudioOpen}
              lang={route.lang}
              initialTab={avatarStudioTab}
              initialAvatar={avatarStudioInitial}
              onSelectAvatar={(avatarValue) => {
                if (avatarSelectCallbackRef.current) {
                  avatarSelectCallbackRef.current(avatarValue);
                } else {
                  const progress = loadUserProgress();
                  saveUserProfile({
                    displayName:
                      progress.profile?.displayName ||
                      (route.lang === 'hi' ? 'भारत जिज्ञासु' : 'Bharat Explorer'),
                    titleKey: progress.profile?.titleKey || 'explorer',
                    avatarId: avatarValue,
                  });
                }
              }}
              onClose={() => {
                avatarSelectCallbackRef.current = null;
                setAvatarStudioOpen(false);
              }}
            />
          </Suspense>
        ) : null}
        <OfflineIndicator lang={route.lang} />
        <CookieConsentBanner lang={route.lang} onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
