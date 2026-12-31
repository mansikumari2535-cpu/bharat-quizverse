import { useEffect } from 'react';
import type { Lang } from '../types/bharat';
import { switchLanguagePath } from '../utils/routing';

interface SeoHeadProps {
  title: string;
  description: string;
  lang: Lang;
  pathname: string;
  image?: string;
  schema?: Record<string, unknown>;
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

export function SeoHead({ title, description, lang, pathname, image, schema }: SeoHeadProps) {
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = title;

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${pathname}`;
    const enAlternate = `${origin}${switchLanguagePath(pathname, 'en')}`;
    const hiAlternate = `${origin}${switchLanguagePath(pathname, 'hi')}`;

    const rawImage = image || '/api/og-image';
    const fullImageUrl = rawImage.startsWith('http') ? rawImage : `${origin}${rawImage}`;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', 'index, follow, max-image-preview:large');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:locale', lang === 'hi' ? 'hi_IN' : 'en_IN');
    upsertMeta('property', 'og:image', fullImageUrl);
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');
    upsertMeta(
      'property',
      'og:image:type',
      fullImageUrl.includes('/api/og') || fullImageUrl.endsWith('.svg')
        ? 'image/svg+xml'
        : 'image/jpeg',
    );
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', fullImageUrl);

    upsertLink('canonical', canonicalUrl);
    upsertLink('alternate', enAlternate, 'en');
    upsertLink('alternate', hiAlternate, 'hi');
    upsertLink('alternate', enAlternate, 'x-default');

    const scriptId = 'bharat-quizverse-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (schema) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = scriptId;
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(schema);
    } else if (scriptEl) {
      scriptEl.remove();
    }
  }, [title, description, lang, pathname, image, schema]);

  return null;
}
