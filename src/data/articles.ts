import type { KnowledgeArticle } from '../types/bharat';
import { ARTICLE_CATEGORIES } from './articleSummaries';
import { ARTICLES_PART_1 } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';

export { ARTICLE_CATEGORIES };

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [...ARTICLES_PART_1, ...ARTICLES_PART_2];
