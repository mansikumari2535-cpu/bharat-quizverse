export type Lang = 'en' | 'hi';

export type QuizMode =
  | 'daily'
  | 'india-gk'
  | 'guess-state'
  | 'guess-monument'
  | 'indian-food';

export type ArticleCategory =
  | 'states'
  | 'monuments'
  | 'festivals'
  | 'culture'
  | 'geography'
  | 'history'
  | 'food';

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface LocalizedList {
  en: string[];
  hi: string[];
}

export type VisualMotif =
  | 'taj-mahal'
  | 'hawa-mahal'
  | 'konark'
  | 'masala-dosa'
  | 'biryani'
  | 'india-heritage'
  | 'state-rajasthan'
  | 'state-kerala'
  | 'state-assam'
  | 'state-gujarat'
  | 'state-maharashtra'
  | 'state-himachal'
  | 'monument-qutub'
  | 'monument-ajanta'
  | 'monument-brihadisvara'
  | 'food-dhokla'
  | 'food-litti'
  | 'food-rogan'
  | 'food-mishti'
  | 'gk-constitution'
  | 'gk-space'
  | 'gk-rivers'
  | 'gk-dance'
  | 'gk-awards'
  | 'gk-heritage';

export interface QuizQuestion {
  id: string;
  mode: Exclude<QuizMode, 'daily'>;
  category: ArticleCategory;
  image?: string;
  imageAlt?: LocalizedText;
  motif: VisualMotif;
  clue?: LocalizedText;
  prompt: LocalizedText;
  options: LocalizedList;
  correctIndex: number;
  explanation: LocalizedText;
  metaLabel?: LocalizedText;
  factHighlight?: LocalizedText;
  relatedArticleSlug?: string;
}

export interface QuizModeMeta {
  id: QuizMode;
  title: LocalizedText;
  shortTitle: LocalizedText;
  description: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  motif: VisualMotif;
  image?: string;
  imageAlt?: LocalizedText;
}

export interface ArticleSubSection {
  h3: LocalizedText;
  paragraphs: LocalizedList;
}

export interface ArticleSection {
  h2: LocalizedText;
  paragraphs: LocalizedList;
  subsections?: ArticleSubSection[];
  bullets?: LocalizedList;
}

export interface KnowledgeArticle {
  slug: string;
  category: ArticleCategory;
  categoryLabel: LocalizedText;
  publishedDate: string;
  readMinutes: number;
  image?: string;
  imageAlt: LocalizedText;
  motif: VisualMotif;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  intro: LocalizedText;
  keyFacts: LocalizedList;
  sections: ArticleSection[];
  relatedQuizMode: QuizMode;
  relatedArticleSlugs: string[];
}

export type RouteMatch =
  | { page: 'home'; lang: Lang }
  | { page: 'quiz-hub'; lang: Lang }
  | { page: 'quiz-play'; lang: Lang; mode: string }
  | { page: 'knowledge-hub'; lang: Lang }
  | { page: 'article'; lang: Lang; slug: string }
  | { page: 'categories'; lang: Lang }
  | { page: 'about'; lang: Lang }
  | { page: 'contact'; lang: Lang }
  | { page: 'privacy-policy'; lang: Lang }
  | { page: 'disclaimer'; lang: Lang }
  | { page: 'terms'; lang: Lang }
  | { page: 'not-found'; lang: Lang; pathname: string };
