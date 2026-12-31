import { useEffect } from 'react';
import type { Lang } from '../types/bharat';
import { buildPath, switchLanguagePath } from '../utils/routing';

export const CANONICAL_ORIGIN = 'https://bharat-quizverse.vercel.app';

export interface SeoBreadcrumb {
  name: string;
  path: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  lang: Lang;
  pathname: string;
  image?: string;
  type?: 'website' | 'article';
  robots?: string;
  keywords?: string;
  publishedTime?: string;
  breadcrumbs?: SeoBreadcrumb[];
  schema?: Record<string, unknown>;
}

export function normalizeCanonicalPath(pathname: string): string {
  const pathOnly = (pathname || '/').split('?')[0].split('#')[0];
  const withLeading = pathOnly.startsWith('/') ? pathOnly : `/${pathOnly}`;
  const trimmed = withLeading.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function removeMeta(attribute: 'name' | 'property', key: string) {
  const element = document.querySelector(`meta[${attribute}="${key}"]`);
  if (element) {
    element.remove();
  }
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let link = document.querySelector(selector);
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    if (hreflang) {
      link.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function buildGraphSchema(
  schema: Record<string, unknown> | undefined,
  breadcrumbs: SeoBreadcrumb[] | undefined,
  lang: Lang,
  canonicalUrl: string,
  title: string,
  description: string,
): Record<string, unknown> {
  const graph: Array<Record<string, unknown>> = [];

  if (schema) {
    if (Array.isArray(schema['@graph'])) {
      for (const item of schema['@graph']) {
        if (item && typeof item === 'object') {
          graph.push(item as Record<string, unknown>);
        }
      }
    } else {
      const { '@context': _ignored, ...rest } = schema;
      graph.push(rest);
    }
  } else {
    graph.push({
      '@type': 'WebPage',
      name: title,
      description,
      url: canonicalUrl,
      inLanguage: lang,
      isPartOf: {
        '@type': 'WebSite',
        name: 'Bharat QuizVerse',
        url: `${CANONICAL_ORIGIN}/`,
      },
    });
  }

  if (breadcrumbs && breadcrumbs.length > 0) {
    const homeName = lang === 'hi' ? 'होम' : 'Home';
    const homeUrl = `${CANONICAL_ORIGIN}${buildPath('/', lang)}`;
    const hasHome =
      breadcrumbs[0]?.path && normalizeCanonicalPath(breadcrumbs[0].path) === normalizeCanonicalPath(buildPath('/', lang));
    const fullItems = hasHome
      ? breadcrumbs
      : [{ name: homeName, path: homeUrl }, ...breadcrumbs];

    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: fullItems.map((item, idx) => {
        const cleanItemUrl = item.path.startsWith('http')
          ? item.path
          : `${CANONICAL_ORIGIN}${normalizeCanonicalPath(item.path)}`;
        return {
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: cleanItemUrl,
        };
      }),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function SeoHead({
  title,
  description,
  lang,
  pathname,
  image,
  type = 'website',
  robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  keywords,
  publishedTime,
  breadcrumbs,
  schema,
}: SeoHeadProps) {
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = title;

    const cleanPath = normalizeCanonicalPath(pathname);
    const canonicalUrl = `${CANONICAL_ORIGIN}${cleanPath}`;
    const enAlternate = `${CANONICAL_ORIGIN}${normalizeCanonicalPath(switchLanguagePath(cleanPath, 'en'))}`;
    const hiAlternate = `${CANONICAL_ORIGIN}${normalizeCanonicalPath(switchLanguagePath(cleanPath, 'hi'))}`;

    const rawImage = image || '/api/og-image';
    const fullImageUrl = rawImage.startsWith('http') ? rawImage : `${CANONICAL_ORIGIN}${rawImage}`;
    const isSvgImage = fullImageUrl.includes('/api/og') || fullImageUrl.endsWith('.svg');

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);
    upsertMeta('name', 'author', 'Bharat QuizVerse');
    if (keywords) {
      upsertMeta('name', 'keywords', keywords);
    }

    upsertMeta('property', 'og:site_name', 'Bharat QuizVerse');
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:locale', lang === 'hi' ? 'hi_IN' : 'en_IN');
    upsertMeta('property', 'og:locale:alternate', lang === 'hi' ? 'en_IN' : 'hi_IN');
    upsertMeta('property', 'og:image', fullImageUrl);
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');
    upsertMeta('property', 'og:image:type', isSvgImage ? 'image/svg+xml' : 'image/jpeg');

    if (type === 'article' && publishedTime) {
      upsertMeta('property', 'article:published_time', publishedTime);
    } else {
      removeMeta('property', 'article:published_time');
    }

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', fullImageUrl);

    upsertLink('canonical', canonicalUrl);
    upsertLink('alternate', enAlternate, 'en');
    upsertLink('alternate', hiAlternate, 'hi');
    upsertLink('alternate', enAlternate, 'x-default');

    const isNoIndex = robots.toLowerCase().includes('noindex');
    const scriptId = 'bharat-quizverse-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (isNoIndex && !schema) {
      if (scriptEl) {
        scriptEl.remove();
      }
      return;
    }

    const payload = buildGraphSchema(schema, breadcrumbs, lang, canonicalUrl, title, description);
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(payload);
  }, [title, description, lang, pathname, image, type, robots, keywords, publishedTime, breadcrumbs, schema]);

  return null;
}
