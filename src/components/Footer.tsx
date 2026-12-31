import { KNOWLEDGE_ARTICLE_SUMMARIES } from '../data/articleSummaries';
import { QUIZ_MODES } from '../data/quizzes';
import { UI_COPY, t } from '../data/translations';
import type { Lang } from '../types/bharat';
import { buildPath, switchLanguagePath } from '../utils/routing';
import { BrandMark } from './BrandMark';

interface FooterProps {
  lang: Lang;
  currentPath: string;
  onNavigate: (path: string) => void;
  festivalControl?: {
    lightsEnabled: boolean;
    bannerDismissed: boolean;
    onToggleLights: () => void;
    onShowBanner: () => void;
  };
}

export function Footer({ lang, currentPath, onNavigate, festivalControl }: FooterProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const infoLinks = [
    { label: t(UI_COPY.footer.links.progress, lang), path: buildPath('/profile', lang) },
    { label: t(UI_COPY.footer.links.about, lang), path: buildPath('/about', lang) },
    { label: t(UI_COPY.footer.links.contact, lang), path: buildPath('/contact', lang) },
    { label: t(UI_COPY.footer.links.privacy, lang), path: buildPath('/privacy-policy', lang) },
    { label: t(UI_COPY.footer.links.disclaimer, lang), path: buildPath('/disclaimer', lang) },
    { label: t(UI_COPY.footer.links.terms, lang), path: buildPath('/terms', lang) },
    { label: t(UI_COPY.footer.links.licenses, lang), path: buildPath('/licenses', lang) },
  ];

  const altLang: Lang = lang === 'en' ? 'hi' : 'en';
  const altPath = switchLanguagePath(currentPath, altLang);

  return (
    <footer className="mt-16 border-t border-amber-200/80 bg-gradient-to-br from-[#FFF7ED] via-[#FDF2F8]/75 to-[#E0F2FE]/80">
      <div aria-hidden="true" className="bg-heritage-rainbow h-[4px] w-full" />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <a
              href={buildPath('/', lang)}
              onClick={(e) => handleNav(e, buildPath('/', lang))}
              className="inline-flex items-center gap-2.5 text-[#0F2347]"
            >
              <BrandMark className="h-7 w-7" />
              <span
                className="text-lg font-bold tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {t(UI_COPY.brandName, lang)}
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600">
              {t(UI_COPY.footer.tagline, lang)}
            </p>
            <div className="mt-4">
              <a
                href={altPath}
                onClick={(e) => handleNav(e, altPath)}
                className="inline-flex items-center text-xs font-semibold text-[#D96B12] hover:underline"
              >
                {lang === 'en' ? 'हिंदी में पढ़ें (Switch to Hindi)' : 'Read in English (अंग्रेजी में पढ़ें)'}
              </a>
            </div>
          </div>

          {/* Quizzes Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-[#C2410C]">
              {t(UI_COPY.footer.quizzesHeading, lang)}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {QUIZ_MODES.map((mode) => {
                const path = buildPath(`/quiz/${mode.id}`, lang);
                return (
                  <li key={mode.id}>
                    <a
                      href={path}
                      onClick={(e) => handleNav(e, path)}
                      className="hover:text-[#D96B12] hover:underline"
                    >
                      {t(mode.title, lang)}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Knowledge Hub Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-[#6D28D9]">
              {t(UI_COPY.footer.knowledgeHeading, lang)}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {KNOWLEDGE_ARTICLE_SUMMARIES.map((article) => {
                const path = buildPath(`/knowledge/${article.slug}`, lang);
                return (
                  <li key={article.slug}>
                    <a
                      href={path}
                      onClick={(e) => handleNav(e, path)}
                      className="line-clamp-1 hover:text-[#D96B12] hover:underline"
                    >
                      {t(article.categoryLabel, lang)}
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href={buildPath('/events', lang)}
                  onClick={(e) => handleNav(e, buildPath('/events', lang))}
                  className="font-medium text-[#0F2347] hover:text-[#D96B12] hover:underline"
                >
                  {t(UI_COPY.footer.links.events, lang)}
                </a>
              </li>
              <li>
                <a
                  href={buildPath('/culture-study', lang)}
                  onClick={(e) => handleNav(e, buildPath('/culture-study', lang))}
                  className="font-medium text-[#0F2347] hover:text-[#D96B12] hover:underline"
                >
                  {t(UI_COPY.footer.links.cultureStudy, lang)}
                </a>
              </li>
              <li>
                <a
                  href={buildPath('/knowledge', lang)}
                  onClick={(e) => handleNav(e, buildPath('/knowledge', lang))}
                  className="font-medium text-[#D96B12] hover:underline"
                >
                  {t(UI_COPY.home.viewAllArticles, lang)}
                </a>
              </li>
            </ul>
          </div>

          {/* Policies & Info */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-bold text-[#0F766E]">
              {t(UI_COPY.footer.infoHeading, lang)}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {infoLinks.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleNav(e, item.path)}
                    className="hover:text-[#D96B12] hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>{t(UI_COPY.footer.copyright, lang)}</p>
          <div className="flex flex-wrap items-center gap-4">
            {festivalControl ? (
              <>
                <button
                  type="button"
                  onClick={festivalControl.onToggleLights}
                  className="font-semibold text-[#D96B12] hover:underline"
                >
                  {festivalControl.lightsEnabled
                    ? lang === 'hi'
                      ? 'उत्सव रोशनी बंद करें'
                      : 'Festival Lights: On'
                    : lang === 'hi'
                      ? 'उत्सव रोशनी चालू करें'
                      : 'Festival Lights: Off'}
                </button>
                {festivalControl.bannerDismissed ? (
                  <button
                    type="button"
                    onClick={festivalControl.onShowBanner}
                    className="font-semibold text-[#0F766E] hover:underline"
                  >
                    {lang === 'hi' ? 'उत्सव शुभकामना दिखाएं' : 'Show Festival Wishes'}
                  </button>
                ) : null}
              </>
            ) : null}
            <a href="/sitemap.xml" className="hover:text-[#0F2347] hover:underline">
              Sitemap
            </a>
            <a href="/robots.txt" className="hover:text-[#0F2347] hover:underline">
              Robots.txt
            </a>
            <a href="/ads.txt" className="hover:text-[#0F2347] hover:underline">
              Ads.txt
            </a>
            <a href="/THIRD-PARTY-LICENSES.txt" className="hover:text-[#0F2347] hover:underline">
              Licenses.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
