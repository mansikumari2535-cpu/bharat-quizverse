import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ARTICLE_CATEGORIES, KNOWLEDGE_ARTICLES } from '../src/data/articles';
import { CULTURE_STUDY_MODULES } from '../src/data/cultureStudy';
import { FESTIVALS_AND_EVENTS } from '../src/data/festivalsAndEvents';
import { QUIZ_MODES } from '../src/data/quizzes';
import { UI_COPY, t } from '../src/data/translations';
import type { Lang } from '../src/types/bharat';
import { buildPath, switchLanguagePath } from '../src/utils/routing';

const CANONICAL_ORIGIN = 'https://bharat-quizverse.vercel.app';
const LASTMOD = '2026-12-31';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface NoscriptLink {
  label: string;
  href: string;
}

interface SeoRouteEntry {
  route: string;
  lang: Lang;
  title: string;
  description: string;
  keywords: string;
  type: 'website' | 'article';
  image: string;
  publishedTime?: string;
  breadcrumbs?: BreadcrumbItem[];
  schema: Record<string, unknown>;
  h1: string;
  intro: string;
  sections: Array<{ heading: string; text?: string; links?: NoscriptLink[] }>;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normalizePath(p: string): string {
  const only = (p || '/').split('?')[0].split('#')[0];
  const withLead = only.startsWith('/') ? only : `/${only}`;
  const trimmed = withLead.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

function toAbsoluteUrl(p: string): string {
  if (p.startsWith('http://') || p.startsWith('https://')) return p;
  return `${CANONICAL_ORIGIN}${p.startsWith('/') ? p : `/${p}`}`;
}

function buildGraph(
  schema: Record<string, unknown>,
  breadcrumbs: BreadcrumbItem[] | undefined,
  lang: Lang,
): Record<string, unknown> {
  const graph: Array<Record<string, unknown>> = [];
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

  if (breadcrumbs && breadcrumbs.length > 0) {
    const homeName = lang === 'hi' ? 'होम' : 'Home';
    const homeUrl = `${CANONICAL_ORIGIN}${buildPath('/', lang)}`;
    const fullItems = [{ name: homeName, path: homeUrl }, ...breadcrumbs];
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: fullItems.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        item: toAbsoluteUrl(normalizePath(item.path)),
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function buildQuizLinks(lang: Lang): NoscriptLink[] {
  return [
    { label: lang === 'hi' ? 'सभी क्विज़' : 'All Quizzes', href: buildPath('/quiz', lang) },
    ...QUIZ_MODES.map((m) => ({
      label: t(m.title, lang),
      href: buildPath(`/quiz/${m.id}`, lang),
    })),
  ];
}

function buildArticleLinks(lang: Lang): NoscriptLink[] {
  return KNOWLEDGE_ARTICLES.map((a) => ({
    label: t(a.title, lang),
    href: buildPath(`/knowledge/${a.slug}`, lang),
  }));
}

function buildCoreNavLinks(lang: Lang): NoscriptLink[] {
  const altLang: Lang = lang === 'en' ? 'hi' : 'en';
  return [
    { label: lang === 'hi' ? 'होम' : 'Home', href: buildPath('/', lang) },
    { label: t(UI_COPY.nav.knowledge, lang), href: buildPath('/knowledge', lang) },
    { label: t(UI_COPY.nav.cultureStudy, lang), href: buildPath('/culture-study', lang) },
    { label: t(UI_COPY.nav.events, lang), href: buildPath('/events', lang) },
    { label: t(UI_COPY.nav.categories, lang), href: buildPath('/categories', lang) },
    {
      label: lang === 'en' ? 'हिंदी संस्करण (Hindi Edition)' : 'English Edition',
      href: buildPath('/', altLang),
    },
    { label: t(UI_COPY.footer.links.about, lang), href: buildPath('/about', lang) },
    { label: t(UI_COPY.footer.links.contact, lang), href: buildPath('/contact', lang) },
  ];
}

function collectAllRoutes(): SeoRouteEntry[] {
  const routes: SeoRouteEntry[] = [];
  const langs: Lang[] = ['en', 'hi'];

  for (const lang of langs) {
    // 1. Home
    const homeRoute = buildPath('/', lang);
    const homeUrl = `${CANONICAL_ORIGIN}${homeRoute}`;
    const homeTitle =
      lang === 'hi'
        ? 'भारत GK क्विज़, राज्य व स्मारक MCQ प्रश्नोत्तरी | Bharat QuizVerse'
        : 'India GK Quiz, States & Monuments MCQs | Bharat QuizVerse';
    const homeDesc =
      lang === 'hi'
        ? 'भारतीय राज्यों, ऐतिहासिक स्मारकों, क्षेत्रीय व्यंजनों और सामान्य ज्ञान पर हिंदी व अंग्रेजी में निःशुल्क इंटरैक्टिव क्विज़ और विस्तृत अध्ययन लेख।'
        : 'Explore India with free English and Hindi GK quizzes, Guess the State, Guess the Monument, Indian Food quizzes, and detailed study guides.';
    routes.push({
      route: homeRoute,
      lang,
      title: homeTitle,
      description: homeDesc,
      keywords:
        lang === 'hi'
          ? 'भारत क्विज़, सामान्य ज्ञान हिंदी, भारतीय राज्य और राजधानियां, प्रसिद्ध स्मारक, भारतीय व्यंजन क्विज़, दैनिक क्विज़, भारत क्विज़वर्स'
          : 'India quiz, India GK quiz, guess the Indian state, Indian monuments quiz, Indian food quiz, Indian culture quiz, daily India challenge, Bharat QuizVerse',
      type: 'website',
      image: `/api/og-image?lang=${lang}`,
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            name: 'Bharat QuizVerse',
            url: `${CANONICAL_ORIGIN}/`,
            logo: `${CANONICAL_ORIGIN}/favicon.svg`,
          },
          {
            '@type': 'WebSite',
            name: t(UI_COPY.brandName, lang),
            inLanguage: lang,
            description: homeDesc,
            url: homeUrl,
          },
          {
            '@type': 'WebApplication',
            name: t(UI_COPY.brandName, lang),
            url: homeUrl,
            applicationCategory: 'EducationalApplication',
            operatingSystem: 'All',
            inLanguage: lang,
            description: homeDesc,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
          },
          {
            '@type': 'ItemList',
            name: t(UI_COPY.home.interactiveTitle, lang),
            itemListElement: QUIZ_MODES.map((m, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: t(m.title, lang),
              url: `${CANONICAL_ORIGIN}${buildPath(`/quiz/${m.id}`, lang)}`,
            })),
          },
        ],
      },
      h1: t(UI_COPY.hero.title, lang),
      intro: t(UI_COPY.hero.subtitle, lang),
      sections: [
        { heading: t(UI_COPY.home.interactiveTitle, lang), links: buildQuizLinks(lang) },
        { heading: t(UI_COPY.knowledge.hubTitle, lang), links: buildArticleLinks(lang) },
        { heading: lang === 'hi' ? 'अन्य पृष्ठ' : 'Explore Bharat QuizVerse', links: buildCoreNavLinks(lang) },
      ],
    });

    // 2. Quiz Hub
    const quizHubRoute = buildPath('/quiz', lang);
    const quizHubTitle =
      lang === 'hi'
        ? 'सभी भारत GK क्विज़ – राज्य, स्मारक व MCQ उत्तर सहित | Bharat QuizVerse'
        : 'All India GK Quizzes – MCQs with Answers | Bharat QuizVerse';
    const quizHubDesc =
      lang === 'hi'
        ? 'भारत सामान्य ज्ञान, राज्य पहचानें, स्मारक पहचानें, भारतीय संस्कृति, व्यंजन और दैनिक भारत चैलेंज क्विज़ हिंदी और अंग्रेजी में निःशुल्क खेलें।'
        : 'Play free bilingual quizzes on India GK, Guess the State, Guess the Monument, Indian Culture, Indian Food, and Daily India Challenges.';
    routes.push({
      route: quizHubRoute,
      lang,
      title: quizHubTitle,
      description: quizHubDesc,
      keywords:
        lang === 'hi'
          ? 'भारत क्विज़, सामान्य ज्ञान प्रश्नोत्तरी, राज्य पहचानो क्विज़, स्मारक क्विज़, भारतीय व्यंजन क्विज़'
          : 'India quizzes, India GK quiz, guess the Indian state, guess the monument, Indian food quiz, daily quiz India',
      type: 'website',
      image: `/api/og-image?lang=${lang}`,
      breadcrumbs: [{ name: t(UI_COPY.nav.quizzes, lang), path: quizHubRoute }],
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: quizHubTitle,
            description: quizHubDesc,
            inLanguage: lang,
            url: `${CANONICAL_ORIGIN}${quizHubRoute}`,
          },
          {
            '@type': 'ItemList',
            name: t(UI_COPY.home.interactiveTitle, lang),
            itemListElement: QUIZ_MODES.map((m, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: t(m.title, lang),
              url: `${CANONICAL_ORIGIN}${buildPath(`/quiz/${m.id}`, lang)}`,
            })),
          },
        ],
      },
      h1: t(UI_COPY.home.interactiveTitle, lang),
      intro: t(UI_COPY.home.interactiveSubtitle, lang),
      sections: [
        { heading: lang === 'hi' ? 'क्विज़ मोड' : 'Interactive Quiz Modes', links: buildQuizLinks(lang) },
        { heading: t(UI_COPY.knowledge.hubTitle, lang), links: buildArticleLinks(lang) },
      ],
    });

    // 3. Individual Quiz Mode Pages (6)
    for (const mode of QUIZ_MODES) {
      const route = buildPath(`/quiz/${mode.id}`, lang);
      routes.push({
        route,
        lang,
        title: t(mode.seoTitle, lang),
        description: t(mode.seoDescription, lang),
        keywords: `${t(mode.title, lang)}, ${t(mode.shortTitle, lang)}, India quiz, India GK, Indian culture, Bharat QuizVerse`,
        type: 'website',
        image: `/api/og-image?mode=${mode.id}&lang=${lang}`,
        breadcrumbs: [
          { name: t(UI_COPY.nav.quizzes, lang), path: quizHubRoute },
          { name: t(mode.title, lang), path: route },
        ],
        schema: {
          '@context': 'https://schema.org',
          '@type': 'Quiz',
          name: t(mode.title, lang),
          description: t(mode.seoDescription, lang),
          inLanguage: lang,
          url: `${CANONICAL_ORIGIN}${route}`,
          educationalLevel: 'Beginner to Advanced',
          about: { '@type': 'Thing', name: t(mode.shortTitle, lang) },
          provider: { '@type': 'Organization', name: 'Bharat QuizVerse', url: `${CANONICAL_ORIGIN}/` },
        },
        h1: t(mode.title, lang),
        intro: `${t(mode.description, lang)} ${t(mode.seoDescription, lang)}`,
        sections: [
          { heading: lang === 'hi' ? 'अन्य क्विज़' : 'More Interactive Quizzes', links: buildQuizLinks(lang) },
          { heading: t(UI_COPY.knowledge.hubTitle, lang), links: buildArticleLinks(lang).slice(0, 4) },
        ],
      });
    }

    // 4. Knowledge Hub
    const knowledgeRoute = buildPath('/knowledge', lang);
    const knowledgeTitle =
      lang === 'hi'
        ? 'ज्ञान केंद्र – भारत GK अध्ययन गाइड | Bharat QuizVerse'
        : 'Knowledge Hub – India GK Study Guides | Bharat QuizVerse';
    const knowledgeDesc =
      lang === 'hi'
        ? 'भारत के 28 राज्यों, प्रसिद्ध स्मारकों, इतिहास, संस्कृति, भूगोल और व्यंजनों पर निःशुल्क GK अध्ययन गाइड, संदर्भ तालिकाएं और अभ्यास क्विज़।'
        : 'Read free India GK study guides covering 28 states, famous monuments, history, culture, geography, and food with tables and linked quizzes.';
    routes.push({
      route: knowledgeRoute,
      lang,
      title: knowledgeTitle,
      description: knowledgeDesc,
      keywords:
        lang === 'hi'
          ? 'भारत सामान्य ज्ञान गाइड, भारतीय राज्य और राजधानियां, प्रसिद्ध स्मारक, भारतीय संस्कृति, इतिहास और भूगोल नोट्स'
          : 'India study guides, Indian states and capitals, famous monuments of India, Indian culture, geography of India, Indian history notes',
      type: 'website',
      image: `/api/og-image?lang=${lang}`,
      breadcrumbs: [{ name: t(UI_COPY.nav.knowledge, lang), path: knowledgeRoute }],
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: knowledgeTitle,
            description: knowledgeDesc,
            inLanguage: lang,
            url: `${CANONICAL_ORIGIN}${knowledgeRoute}`,
          },
          {
            '@type': 'ItemList',
            name: t(UI_COPY.knowledge.hubTitle, lang),
            itemListElement: KNOWLEDGE_ARTICLES.map((a, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: t(a.title, lang),
              url: `${CANONICAL_ORIGIN}${buildPath(`/knowledge/${a.slug}`, lang)}`,
            })),
          },
        ],
      },
      h1: t(UI_COPY.knowledge.hubTitle, lang),
      intro: knowledgeDesc,
      sections: [
        { heading: lang === 'hi' ? 'अध्ययन लेख' : 'All Study Guides', links: buildArticleLinks(lang) },
        { heading: lang === 'hi' ? 'अभ्यास क्विज़' : 'Practice Quizzes', links: buildQuizLinks(lang) },
      ],
    });

    // 5. Culture Study Studio
    const cultureRoute = buildPath('/culture-study', lang);
    const cultureTitle =
      lang === 'hi'
        ? 'भारतीय संस्कृति अध्ययन गाइड (Study Guide) | Bharat QuizVerse'
        : 'Indian Culture Study Guide & Notes | Bharat QuizVerse';
    const cultureDesc =
      lang === 'hi'
        ? t(UI_COPY.cultureStudy.subtitle, lang)
        : 'Study India’s classical dances, music lineages, GI-tagged handlooms, temple architecture, tribal arts, and heritage across three levels.';
    routes.push({
      route: cultureRoute,
      lang,
      title: cultureTitle,
      description: cultureDesc,
      keywords:
        lang === 'hi'
          ? 'भारतीय संस्कृति, शास्त्रीय नृत्य, हिंदुस्तानी संगीत, कर्नाटक संगीत, लोक कला, यूनेस्को विरासत'
          : 'Indian culture study, classical dances of India, Hindustani music, Carnatic music, GI handlooms, UNESCO heritage India',
      type: 'website',
      image: `/api/og-image?mode=indian-culture&lang=${lang}`,
      breadcrumbs: [
        { name: t(UI_COPY.nav.knowledge, lang), path: knowledgeRoute },
        { name: t(UI_COPY.nav.cultureStudy, lang), path: cultureRoute },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'LearningResource',
        name: t(UI_COPY.cultureStudy.title, lang),
        description: cultureDesc,
        inLanguage: lang,
        url: `${CANONICAL_ORIGIN}${cultureRoute}`,
        educationalLevel: 'Beginner to Advanced',
        learningResourceType: 'Interactive Study Guide',
        provider: { '@type': 'Organization', name: 'Bharat QuizVerse', url: `${CANONICAL_ORIGIN}/` },
      },
      h1: t(UI_COPY.cultureStudy.title, lang),
      intro: cultureDesc,
      sections: [
        {
          heading: lang === 'hi' ? 'प्रमुख अध्ययन अध्याय' : 'Study Modules',
          text: CULTURE_STUDY_MODULES.map((m) => t(m.title, lang)).join(', '),
        },
        { heading: t(UI_COPY.knowledge.hubTitle, lang), links: buildArticleLinks(lang) },
      ],
    });

    // 6. Events Calendar
    const eventsRoute = buildPath('/events', lang);
    const eventsTitle =
      lang === 'hi'
        ? 'भारतीय पर्व व उत्सव कैलेंडर गाइड | Bharat QuizVerse'
        : 'Indian Festivals & Events Calendar Guide | Bharat QuizVerse';
    const eventsDesc =
      lang === 'hi'
        ? 'दिवाली, होली, नवरात्रि, छठ पूजा, फसल पर्वों और राष्ट्रीय दिवसों का भारतीय उत्सव कैलेंडर—तिथियां, क्षेत्रीय परंपराएं और विशेष व्यंजन जानें।'
        : 'Explore India’s festival calendar covering Diwali, Holi, Navratri, Chhath, harvest days, and national holidays with regional origins and food.';
    routes.push({
      route: eventsRoute,
      lang,
      title: eventsTitle,
      description: eventsDesc,
      keywords:
        lang === 'hi'
          ? 'भारतीय त्योहार कैलेंडर, दिवाली, होली, नवरात्रि, छठ पूजा, गणतंत्र दिवस, राष्ट्रीय पर्व'
          : 'Indian festivals calendar, Diwali, Holi, Navratri, Chhath Puja, Republic Day, Independence Day, harvest festivals India',
      type: 'website',
      image: `/api/og-image?lang=${lang}`,
      breadcrumbs: [{ name: t(UI_COPY.nav.events, lang), path: eventsRoute }],
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: eventsTitle,
            description: eventsDesc,
            inLanguage: lang,
            url: `${CANONICAL_ORIGIN}${eventsRoute}`,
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
      },
      h1: t(UI_COPY.events.title, lang),
      intro: eventsDesc,
      sections: [
        {
          heading: lang === 'hi' ? 'प्रमुख पर्व और राष्ट्रीय दिवस' : 'Featured Indian Festivals & National Days',
          text: FESTIVALS_AND_EVENTS.map((ev) => t(ev.name, lang)).join(', '),
        },
        { heading: lang === 'hi' ? 'संबंधित गाइड व क्विज़' : 'Related Guides & Quizzes', links: buildCoreNavLinks(lang) },
      ],
    });

    // 7. Knowledge Hub Articles (8)
    for (const article of KNOWLEDGE_ARTICLES) {
      const route = buildPath(`/knowledge/${article.slug}`, lang);
      const absImage = article.image ? toAbsoluteUrl(article.image) : `${CANONICAL_ORIGIN}/api/og-image?lang=${lang}`;
      const wordCount = article.sections
        .flatMap((s) => s.paragraphs[lang])
        .join(' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean).length;

      const articleNode: Record<string, unknown> = {
        '@type': 'Article',
        headline: t(article.title, lang),
        description: t(article.seoDescription, lang),
        image: [absImage],
        datePublished: article.publishedDate,
        dateModified: LASTMOD,
        inLanguage: lang,
        wordCount,
        mainEntityOfPage: { '@type': 'WebPage', '@id': `${CANONICAL_ORIGIN}${route}` },
        author: { '@type': 'Organization', name: 'Bharat QuizVerse', url: `${CANONICAL_ORIGIN}/` },
        publisher: {
          '@type': 'Organization',
          name: t(UI_COPY.brandName, lang),
          logo: { '@type': 'ImageObject', url: `${CANONICAL_ORIGIN}/favicon.svg` },
        },
      };

      const faqItems = article.faqs ?? [];
      const faqSchemaEntities =
        faqItems.length > 0
          ? faqItems.map((faq) => ({
              '@type': 'Question',
              name: t(faq.question, lang),
              acceptedAnswer: {
                '@type': 'Answer',
                text: t(faq.answer, lang),
              },
            }))
          : article.quickCheck
            ? [
                {
                  '@type': 'Question',
                  name: t(article.quickCheck.question, lang),
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: `${article.quickCheck.options[lang][article.quickCheck.correctIndex] ?? ''} — ${t(article.quickCheck.explanation, lang)}`,
                  },
                },
              ]
            : [];

      const schema: Record<string, unknown> =
        faqSchemaEntities.length > 0
          ? {
              '@context': 'https://schema.org',
              '@graph': [
                articleNode,
                {
                  '@type': 'FAQPage',
                  mainEntity: faqSchemaEntities,
                },
              ],
            }
          : { '@context': 'https://schema.org', ...articleNode };

      const relatedQuizMeta = QUIZ_MODES.find((q) => q.id === article.relatedQuizMode);
      const relatedLinks = article.relatedArticleSlugs
        .map((s) => KNOWLEDGE_ARTICLES.find((a) => a.slug === s))
        .filter((a): a is NonNullable<typeof a> => Boolean(a))
        .map((a) => ({ label: t(a.title, lang), href: buildPath(`/knowledge/${a.slug}`, lang) }));

      routes.push({
        route,
        lang,
        title: t(article.seoTitle, lang),
        description: t(article.seoDescription, lang),
        keywords: `${t(article.title, lang)}, ${t(article.categoryLabel, lang)}, India general knowledge, Indian culture, Indian history, Bharat QuizVerse`,
        type: 'article',
        image: article.image || `/api/og-image?lang=${lang}`,
        publishedTime: article.publishedDate,
        breadcrumbs: [
          { name: t(UI_COPY.nav.knowledge, lang), path: knowledgeRoute },
          { name: t(article.title, lang), path: route },
        ],
        schema,
        h1: t(article.title, lang),
        intro: t(article.intro, lang),
        sections: [
          ...article.sections.map((sec) => ({
            heading: t(sec.h2, lang),
            text: sec.paragraphs[lang].slice(0, 2).join(' '),
          })),
          ...(faqItems.length > 0
            ? [
                {
                  heading: lang === 'hi' ? 'अक्सर पूछे जाने वाले प्रश्न (FAQ)' : 'Frequently Asked Questions',
                  text: faqItems.map((f) => `${t(f.question, lang)} ${t(f.answer, lang)}`).join(' '),
                },
              ]
            : []),
          {
            heading: lang === 'hi' ? 'संबंधित लेख एवं क्विज़' : 'Related Study Guides & Quiz',
            links: [
              {
                label: relatedQuizMeta
                  ? lang === 'hi'
                    ? `${t(relatedQuizMeta.title, lang)} खेलें`
                    : `Play ${t(relatedQuizMeta.title, lang)}`
                  : lang === 'hi'
                    ? 'इस विषय पर क्विज़ खेलें'
                    : 'Take the Related Quiz',
                href: buildPath(`/quiz/${article.relatedQuizMode}`, lang),
              },
              ...relatedLinks,
            ],
          },
        ],
      });
    }

    // 8. Categories
    const categoriesRoute = buildPath('/categories', lang);
    const categoriesTitle =
      lang === 'hi'
        ? 'क्विज़ और ज्ञान श्रेणियां | Bharat QuizVerse'
        : 'India GK Quiz & Study Categories | Bharat QuizVerse';
    const categoriesDesc =
      lang === 'hi'
        ? 'भारत क्विज़वर्स की सभी क्विज़ और अध्ययन श्रेणियां देखें—भारतीय राज्य, स्मारक, इतिहास, भूगोल, संस्कृति, त्योहार और क्षेत्रीय व्यंजन।'
        : 'Browse Bharat QuizVerse categories across Indian states, monuments, history, geography, culture, festivals, and cuisine with linked quizzes.';
    routes.push({
      route: categoriesRoute,
      lang,
      title: categoriesTitle,
      description: categoriesDesc,
      keywords:
        lang === 'hi'
          ? 'भारत क्विज़ श्रेणियां, ज्ञान विषय, भारतीय संस्कृति, स्मारक, राज्य, इतिहास'
          : 'India quiz categories, knowledge topics, Indian culture, monuments, states, history, food',
      type: 'website',
      image: `/api/og-image?lang=${lang}`,
      breadcrumbs: [{ name: t(UI_COPY.nav.categories, lang), path: categoriesRoute }],
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: categoriesTitle,
            description: categoriesDesc,
            inLanguage: lang,
            url: `${CANONICAL_ORIGIN}${categoriesRoute}`,
          },
          {
            '@type': 'ItemList',
            name: categoriesTitle,
            itemListElement: ARTICLE_CATEGORIES.map((cat, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: t(cat.label, lang),
              url: `${CANONICAL_ORIGIN}${categoriesRoute}`,
            })),
          },
        ],
      },
      h1: t(UI_COPY.home.popularCategoriesTitle, lang),
      intro: categoriesDesc,
      sections: [
        { heading: t(UI_COPY.knowledge.hubTitle, lang), links: buildArticleLinks(lang) },
        { heading: t(UI_COPY.home.interactiveTitle, lang), links: buildQuizLinks(lang) },
      ],
    });

    // 9. Trust & Info Pages (5)
    const infoPages: Array<{
      slug: string;
      titleEn: string;
      titleHi: string;
      descEn: string;
      descHi: string;
      keywordsEn: string;
      keywordsHi: string;
      schemaType: string;
      label: string;
    }> = [
      {
        slug: '/about',
        titleEn: 'About Us | Bharat QuizVerse',
        titleHi: 'हमारे बारे में | Bharat QuizVerse',
        descEn:
          'Learn about Bharat QuizVerse, our three-level curriculum design, bilingual English & Hindi editorial workflow, and educational mission.',
        descHi:
          'भारत क्विज़वर्स के उद्देश्य, तीन-स्तरीय अध्ययन पद्धति, द्विभाषी संपादकीय मानकों और भारतीय ज्ञान मंच के बारे में विस्तार से जानें।',
        keywordsEn:
          'about Bharat QuizVerse, Indian knowledge platform, bilingual India quiz, educational quiz mission',
        keywordsHi: 'भारत क्विज़वर्स के बारे में, भारतीय ज्ञान मंच, द्विभाषी क्विज़, UPSC SSC अध्ययन',
        schemaType: 'AboutPage',
        label: t(UI_COPY.footer.links.about, lang),
      },
      {
        slug: '/contact',
        titleEn: 'Contact Us | Bharat QuizVerse',
        titleHi: 'संपर्क करें | Bharat QuizVerse',
        descEn:
          'Contact Bharat QuizVerse for quiz feedback, factual corrections, Hindi translation notes, copyright queries, or new India GK topic ideas.',
        descHi:
          'भारत क्विज़वर्स से क्विज़ सुझाव, तथ्य सुधार, हिंदी अनुवाद, कॉपीराइट प्रश्नों या नए भारतीय GK अध्ययन विषयों के लिए सीधे संपर्क करें।',
        keywordsEn: 'contact Bharat QuizVerse, quiz feedback, editorial desk, suggest India GK topics',
        keywordsHi: 'भारत क्विज़वर्स संपर्क, सुझाव, प्रश्नोत्तरी सहायता, संपादकीय ईमेल',
        schemaType: 'ContactPage',
        label: t(UI_COPY.footer.links.contact, lang),
      },
      {
        slug: '/privacy-policy',
        titleEn: 'Privacy Policy | Bharat QuizVerse',
        titleHi: 'गोपनीयता नीति | Bharat QuizVerse',
        descEn:
          'Detailed Privacy Policy for Bharat QuizVerse explaining browser storage, Bharat WebBot web search handling, cookies, and user controls.',
        descHi:
          'भारत क्विज़वर्स की विस्तृत गोपनीयता नीति: स्थानीय ब्राउज़र स्टोरेज, Bharat WebBot खोज, विज्ञापन कुकीज़ और उपयोगकर्ता डेटा नियंत्रण।',
        keywordsEn:
          'Bharat QuizVerse privacy policy, localStorage privacy, cookies policy, Google AdSense notice',
        keywordsHi: 'गोपनीयता नीति, भारत क्विज़वर्स, कुकीज़ नीति, स्थानीय स्टोरेज',
        schemaType: 'WebPage',
        label: t(UI_COPY.footer.links.privacy, lang),
      },
      {
        slug: '/disclaimer',
        titleEn: 'Disclaimer | Bharat QuizVerse',
        titleHi: 'अस्वीकरण | Bharat QuizVerse',
        descEn:
          'Detailed editorial and educational disclaimer covering factual references, competitive exam guidance, and cultural materials on Bharat QuizVerse.',
        descHi:
          'भारत क्विज़वर्स पर प्रकाशित शैक्षिक सामग्री, आधिकारिक संदर्भ स्रोतों, सांस्कृतिक विविधता और सामान्य ज्ञान क्विज़ हेतु अस्वीकरण।',
        keywordsEn:
          'Bharat QuizVerse disclaimer, educational disclaimer, India GK reference sources',
        keywordsHi: 'अस्वीकरण, भारत क्विज़वर्स, शैक्षिक संदर्भ, परीक्षा तैयारी सूचना',
        schemaType: 'WebPage',
        label: t(UI_COPY.footer.links.disclaimer, lang),
      },
      {
        slug: '/terms',
        titleEn: 'Terms of Use | Bharat QuizVerse',
        titleHi: 'उपयोग की शर्तें | Bharat QuizVerse',
        descEn:
          'Terms of Use governing access to Bharat QuizVerse quizzes, Indian Culture study modules, Knowledge Hub guides, and fair classroom use.',
        descHi:
          'भारत क्विज़वर्स की उपयोग शर्तें जानें—निःशुल्क शैक्षिक व कक्षा उपयोग, बौद्धिक संपदा सुरक्षा, सामग्री अद्यतन और प्लेटफ़ॉर्म नीतियां।',
        keywordsEn: 'Bharat QuizVerse terms of use, educational quiz terms, fair classroom use',
        keywordsHi: 'उपयोग की शर्तें, भारत क्विज़वर्स, शैक्षिक उपयोग नीति',
        schemaType: 'WebPage',
        label: t(UI_COPY.footer.links.terms, lang),
      },
      {
        slug: '/licenses',
        titleEn: 'Open Source Licenses & Attributions | Bharat QuizVerse',
        titleHi: 'ओपन सोर्स लाइसेंस और श्रेय | Bharat QuizVerse',
        descEn:
          'View Bharat QuizVerse MIT source license, Google Fonts OFL-1.1 notices, public reference attributions, and all 388 npm package licenses.',
        descHi:
          'भारत क्विज़वर्स का MIT लाइसेंस, Google Fonts OFL-1.1 सूचनाएं, Wikipedia व Wikidata श्रेय और सभी 388 ओपन सोर्स पैकेज लाइसेंस देखें।',
        keywordsEn:
          'Bharat QuizVerse licenses, open source attributions, MIT license, third-party licenses, SIL OFL',
        keywordsHi: 'ओपन सोर्स लाइसेंस, MIT लाइसेंस, भारत क्विज़वर्स, तृतीय-पक्ष सूचनाएं, SIL OFL',
        schemaType: 'WebPage',
        label: t(UI_COPY.footer.links.licenses, lang),
      },
    ];

    for (const info of infoPages) {
      const route = buildPath(info.slug, lang);
      const title = lang === 'hi' ? info.titleHi : info.titleEn;
      const desc = lang === 'hi' ? info.descHi : info.descEn;
      routes.push({
        route,
        lang,
        title,
        description: desc,
        keywords: lang === 'hi' ? info.keywordsHi : info.keywordsEn,
        type: 'website',
        image: `/api/og-image?lang=${lang}`,
        breadcrumbs: [{ name: info.label, path: route }],
        schema: {
          '@context': 'https://schema.org',
          '@type': info.schemaType,
          name: title,
          description: desc,
          inLanguage: lang,
          url: `${CANONICAL_ORIGIN}${route}`,
        },
        h1: info.label,
        intro: desc,
        sections: [{ heading: lang === 'hi' ? 'साइट लिंक' : 'Site Links', links: buildCoreNavLinks(lang) }],
      });
    }
  }

  return routes;
}

function renderNoscript(entry: SeoRouteEntry): string {
  const parts: string[] = [
    '<main style="max-width: 780px; margin: 40px auto; padding: 24px; font-family: system-ui, sans-serif; line-height: 1.65; color: #0F2347;">',
    `<h1>${escapeHtml(entry.h1)}</h1>`,
    `<p>${escapeHtml(entry.intro)}</p>`,
  ];

  for (const sec of entry.sections) {
    parts.push(`<h2>${escapeHtml(sec.heading)}</h2>`);
    if (sec.text) {
      parts.push(`<p>${escapeHtml(sec.text)}</p>`);
    }
    if (sec.links && sec.links.length > 0) {
      const anchors = sec.links
        .map((lnk) => `<a href="${escapeHtml(lnk.href)}">${escapeHtml(lnk.label)}</a>`)
        .join(' · ');
      parts.push(`<nav>${anchors}</nav>`);
    }
  }

  parts.push('</main>');
  return parts.join('\n      ');
}

function replaceOrInsertMeta(
  html: string,
  attr: 'name' | 'property',
  key: string,
  content: string,
): string {
  const escaped = escapeHtml(content);
  const tag = `<meta ${attr}="${key}" content="${escaped}" />`;
  const regex = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[\\s\\S]*?"\\s*/?>`, 'i');
  if (regex.test(html)) {
    return html.replace(regex, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function replaceOrInsertLink(
  html: string,
  rel: string,
  href: string,
  hreflang?: string,
): string {
  const escaped = escapeHtml(href);
  const tag = hreflang
    ? `<link rel="${rel}" hreflang="${hreflang}" href="${escaped}" />`
    : `<link rel="${rel}" href="${escaped}" />`;
  const regex = hreflang
    ? new RegExp(`<link\\s+rel="${rel}"\\s+hreflang="${hreflang}"\\s+href="[^"]*"\\s*/?>`, 'i')
    : new RegExp(`<link\\s+rel="${rel}"\\s+href="[^"]*"\\s*/?>`, 'i');
  if (regex.test(html)) {
    return html.replace(regex, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function applyRouteSeoToHtml(templateHtml: string, entry: SeoRouteEntry): string {
  const cleanPath = normalizePath(entry.route);
  const canonicalUrl = `${CANONICAL_ORIGIN}${cleanPath}`;
  const enAlt = `${CANONICAL_ORIGIN}${normalizePath(switchLanguagePath(cleanPath, 'en'))}`;
  const hiAlt = `${CANONICAL_ORIGIN}${normalizePath(switchLanguagePath(cleanPath, 'hi'))}`;
  const fullImageUrl = toAbsoluteUrl(entry.image);
  const isSvg = fullImageUrl.includes('/api/og') || fullImageUrl.endsWith('.svg');

  let html = templateHtml;
  html = html.replace(/<html\s+lang="[^"]*"/i, `<html lang="${entry.lang}"`);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(entry.title)}</title>`);

  html = replaceOrInsertMeta(html, 'name', 'description', entry.description);
  html = replaceOrInsertMeta(html, 'name', 'keywords', entry.keywords);
  html = replaceOrInsertMeta(
    html,
    'name',
    'robots',
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  );

  html = replaceOrInsertLink(html, 'canonical', canonicalUrl);
  html = replaceOrInsertLink(html, 'alternate', enAlt, 'en');
  html = replaceOrInsertLink(html, 'alternate', hiAlt, 'hi');
  html = replaceOrInsertLink(html, 'alternate', enAlt, 'x-default');

  html = replaceOrInsertMeta(html, 'property', 'og:type', entry.type);
  html = replaceOrInsertMeta(html, 'property', 'og:title', entry.title);
  html = replaceOrInsertMeta(html, 'property', 'og:description', entry.description);
  html = replaceOrInsertMeta(html, 'property', 'og:url', canonicalUrl);
  html = replaceOrInsertMeta(html, 'property', 'og:locale', entry.lang === 'hi' ? 'hi_IN' : 'en_IN');
  html = replaceOrInsertMeta(
    html,
    'property',
    'og:locale:alternate',
    entry.lang === 'hi' ? 'en_IN' : 'hi_IN',
  );
  html = replaceOrInsertMeta(html, 'property', 'og:image', fullImageUrl);
  html = replaceOrInsertMeta(html, 'property', 'og:image:type', isSvg ? 'image/svg+xml' : 'image/jpeg');

  if (entry.type === 'article' && entry.publishedTime) {
    html = replaceOrInsertMeta(html, 'property', 'article:published_time', entry.publishedTime);
  }

  html = replaceOrInsertMeta(html, 'name', 'twitter:title', entry.title);
  html = replaceOrInsertMeta(html, 'name', 'twitter:description', entry.description);
  html = replaceOrInsertMeta(html, 'name', 'twitter:image', fullImageUrl);

  const jsonLdPayload = buildGraph(entry.schema, entry.breadcrumbs, entry.lang);
  const safeJsonLd = JSON.stringify(jsonLdPayload).replace(/</g, '\\u003c');
  html = html.replace(
    /<script\s+id="bharat-quizverse-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="bharat-quizverse-jsonld" type="application/ld+json">\n      ${safeJsonLd}\n    </script>`,
  );

  const noscriptBody = renderNoscript(entry);
  html = html.replace(
    /<noscript>[\s\S]*?<\/noscript>/i,
    `<noscript>\n      ${noscriptBody}\n    </noscript>`,
  );

  return html;
}

function getSitemapMeta(routePath: string): { changefreq: string; priority: string } {
  const clean = normalizePath(routePath);
  if (clean === '/' || clean === '/hi') {
    return { changefreq: 'daily', priority: '1.0' };
  }
  if (clean === '/quiz/daily' || clean === '/hi/quiz/daily') {
    return { changefreq: 'daily', priority: '0.9' };
  }
  if (
    clean === '/quiz' ||
    clean === '/hi/quiz' ||
    clean === '/quiz/india-gk' ||
    clean === '/hi/quiz/india-gk' ||
    clean === '/quiz/guess-state' ||
    clean === '/hi/quiz/guess-state' ||
    clean === '/quiz/guess-monument' ||
    clean === '/hi/quiz/guess-monument' ||
    clean === '/knowledge' ||
    clean === '/hi/knowledge' ||
    clean.includes('indian-states-and-capitals') ||
    clean.includes('famous-monuments-of-india')
  ) {
    return { changefreq: clean.includes('/knowledge/') ? 'monthly' : 'weekly', priority: '0.9' };
  }
  if (clean.startsWith('/knowledge/') || clean.startsWith('/hi/knowledge/')) {
    return { changefreq: 'monthly', priority: '0.8' };
  }
  if (
    clean.startsWith('/quiz/') ||
    clean.startsWith('/hi/quiz/') ||
    clean === '/culture-study' ||
    clean === '/hi/culture-study' ||
    clean === '/events' ||
    clean === '/hi/events'
  ) {
    return { changefreq: 'weekly', priority: '0.8' };
  }
  if (clean === '/categories' || clean === '/hi/categories') {
    return { changefreq: 'weekly', priority: '0.7' };
  }
  if (clean === '/about' || clean === '/hi/about') {
    return { changefreq: 'monthly', priority: '0.6' };
  }
  if (clean === '/contact' || clean === '/hi/contact') {
    return { changefreq: 'monthly', priority: '0.5' };
  }
  return { changefreq: 'yearly', priority: '0.3' };
}

function buildSitemapXml(entries: SeoRouteEntry[]): string {
  const ordered = [...entries].sort((a, b) => {
    const baseA = normalizePath(switchLanguagePath(normalizePath(a.route), 'en'));
    const baseB = normalizePath(switchLanguagePath(normalizePath(b.route), 'en'));
    if (baseA !== baseB) {
      return 0;
    }
    return a.lang === 'en' ? -1 : 1;
  });

  // Group English + Hindi pairs deterministically in route discovery order
  const seenBase = new Set<string>();
  const pairedEntries: SeoRouteEntry[] = [];
  for (const entry of ordered) {
    const enPath = normalizePath(switchLanguagePath(normalizePath(entry.route), 'en'));
    if (seenBase.has(enPath)) continue;
    seenBase.add(enPath);
    const hiPath = normalizePath(switchLanguagePath(enPath, 'hi'));
    const enEntry = entries.find((e) => normalizePath(e.route) === enPath);
    const hiEntry = entries.find((e) => normalizePath(e.route) === hiPath);
    if (enEntry) pairedEntries.push(enEntry);
    if (hiEntry) pairedEntries.push(hiEntry);
  }

  const lines: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ];

  for (const entry of pairedEntries) {
    const cleanPath = normalizePath(entry.route);
    const loc = `${CANONICAL_ORIGIN}${cleanPath}`;
    const enHref = `${CANONICAL_ORIGIN}${normalizePath(switchLanguagePath(cleanPath, 'en'))}`;
    const hiHref = `${CANONICAL_ORIGIN}${normalizePath(switchLanguagePath(cleanPath, 'hi'))}`;
    const { changefreq, priority } = getSitemapMeta(cleanPath);

    lines.push('  <url>');
    lines.push(`    <loc>${escapeHtml(loc)}</loc>`);
    lines.push(`    <lastmod>${LASTMOD}</lastmod>`);
    lines.push(`    <changefreq>${changefreq}</changefreq>`);
    lines.push(`    <priority>${priority}</priority>`);
    lines.push(`    <xhtml:link rel="alternate" hreflang="en" href="${escapeHtml(enHref)}" />`);
    lines.push(`    <xhtml:link rel="alternate" hreflang="hi" href="${escapeHtml(hiHref)}" />`);
    lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(enHref)}" />`);
    lines.push('  </url>');
  }

  lines.push('</urlset>', '');
  return lines.join('\n');
}

function main() {
  const baseIndexPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(baseIndexPath)) {
    throw new Error(`dist/index.html not found at ${baseIndexPath}. Run vite build first.`);
  }
  const templateHtml = fs.readFileSync(baseIndexPath, 'utf-8');
  const entries = collectAllRoutes();

  const manifest: Record<
    string,
    {
      lang: Lang;
      title: string;
      description: string;
      keywords: string;
      type: 'website' | 'article';
      image: string;
      publishedTime?: string;
      jsonLd: Record<string, unknown>;
    }
  > = {};

  for (const entry of entries) {
    const cleanPath = normalizePath(entry.route);
    const html = applyRouteSeoToHtml(templateHtml, entry);
    const targetFile =
      cleanPath === '/'
        ? baseIndexPath
        : path.join(DIST_DIR, cleanPath.slice(1), 'index.html');

    fs.mkdirSync(path.dirname(targetFile), { recursive: true });
    fs.writeFileSync(targetFile, html, 'utf-8');

    manifest[cleanPath] = {
      lang: entry.lang,
      title: entry.title,
      description: entry.description,
      keywords: entry.keywords,
      type: entry.type,
      image: entry.image,
      publishedTime: entry.publishedTime,
      jsonLd: buildGraph(entry.schema, entry.breadcrumbs, entry.lang),
    };
  }

  fs.writeFileSync(
    path.join(DIST_DIR, 'seo-manifest.json'),
    JSON.stringify(manifest, null, 2),
    'utf-8',
  );

  const sitemapXml = buildSitemapXml(entries);
  fs.writeFileSync(path.join(ROOT_DIR, 'public', 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');

  console.log(
    `Prerendered SEO HTML for ${entries.length} routes + dist/seo-manifest.json + synced sitemap.xml (${entries.length} URLs)`,
  );
}

main();
