import type { Lang, RouteMatch } from '../types/bharat';

/**
 * Parses a browser pathname into a strongly-typed bilingual route.
 * English routes live at root (e.g. `/about`, `/knowledge/slug`).
 * Hindi routes live under `/hi` (e.g. `/hi`, `/hi/about`, `/hi/knowledge/slug`).
 */
export function parseRoute(pathname: string): RouteMatch {
  const pathOnly = pathname.split('?')[0].split('#')[0];
  const cleaned = pathOnly.replace(/\/+$/, '') || '/';
  const segments = cleaned.split('/').filter(Boolean);

  let lang: Lang = 'en';
  let rest = segments;

  if (segments[0] === 'hi') {
    lang = 'hi';
    rest = segments.slice(1);
  }

  if (rest.length === 0) {
    return { page: 'home', lang };
  }

  const [first, second] = rest;

  if (first === 'quiz') {
    if (!second) {
      return { page: 'quiz-hub', lang };
    }
    if (rest.length === 2) {
      return { page: 'quiz-play', lang, mode: second };
    }
  }

  if (first === 'knowledge') {
    if (!second) {
      return { page: 'knowledge-hub', lang };
    }
    if (rest.length === 2) {
      return { page: 'article', lang, slug: second };
    }
  }

  if (rest.length === 1) {
    switch (first) {
      case 'categories':
        return { page: 'categories', lang };
      case 'events':
        return { page: 'events', lang };
      case 'culture-study':
        return { page: 'culture-study', lang };
      case 'profile':
        return { page: 'profile', lang };
      case 'about':
        return { page: 'about', lang };
      case 'contact':
        return { page: 'contact', lang };
      case 'privacy-policy':
        return { page: 'privacy-policy', lang };
      case 'disclaimer':
        return { page: 'disclaimer', lang };
      case 'terms':
        return { page: 'terms', lang };
      case 'licenses':
        return { page: 'licenses', lang };
    }
  }

  return { page: 'not-found', lang, pathname: cleaned };
}

/**
 * Builds a clean SEO-friendly bilingual path for the target language.
 */
export function buildPath(path: string, lang: Lang): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const withoutLang =
    normalized === '/hi'
      ? '/'
      : normalized.startsWith('/hi/')
        ? normalized.slice(3)
        : normalized;

  if (lang === 'en') {
    return withoutLang || '/';
  }

  return withoutLang === '/' ? '/hi' : `/hi${withoutLang}`;
}

/**
 * Converts any current pathname to the alternate language pathname.
 */
export function switchLanguagePath(currentPathname: string, targetLang: Lang): string {
  return buildPath(currentPathname, targetLang);
}
