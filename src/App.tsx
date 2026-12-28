import { useCallback, useEffect, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { GeminiChatbot } from './components/GeminiChatbot';
import { Header } from './components/Header';
import { KNOWLEDGE_ARTICLES } from './data/articles';
import { QUIZ_MODES } from './data/quizzes';
import { UI_COPY, t } from './data/translations';
import { CategoriesPage } from './pages/CategoriesPage';
import { CultureStudyPage } from './pages/CultureStudyPage';
import { EventsPage } from './pages/EventsPage';
import { HomePage } from './pages/HomePage';
import { ArticleDetailPage, KnowledgeHubPage } from './pages/KnowledgePages';
import { ProfilePage } from './pages/ProfilePage';
import { QuizHubPage, QuizPlayPage } from './pages/QuizPages';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  NotFoundPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/TrustPages';
import { parseRoute } from './utils/routing';

export default function App() {
  const [pathname, setPathname] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname || '/';
    }
    return '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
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

  const assistantContext = useMemo(() => {
    if (route.page === 'quiz-play') {
      const modeInfo = QUIZ_MODES.find((m) => m.id === route.mode);
      return {
        pageTitle: t(UI_COPY.nav.quizzes, route.lang),
        quizTitle: modeInfo ? t(modeInfo.title, route.lang) : undefined,
      };
    }
    if (route.page === 'article') {
      const articleInfo = KNOWLEDGE_ARTICLES.find((a) => a.slug === route.slug);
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
      case 'not-found':
      default:
        return <NotFoundPage lang={route.lang} currentPath={pathname} onNavigate={navigate} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F2347]">
      <Header lang={route.lang} currentPath={pathname} onNavigate={navigate} />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer lang={route.lang} currentPath={pathname} onNavigate={navigate} />
      <GeminiChatbot
        lang={route.lang}
        pageTitle={assistantContext.pageTitle}
        quizTitle={assistantContext.quizTitle}
      />
    </div>
  );
}
