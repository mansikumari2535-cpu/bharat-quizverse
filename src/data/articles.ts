import type { ArticleCategory, KnowledgeArticle, LocalizedText } from '../types/bharat';
import { ARTICLES_PART_1 } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';

export const ARTICLE_CATEGORIES: Array<{
  id: ArticleCategory;
  label: LocalizedText;
  description: LocalizedText;
}> = [
  {
    id: 'states',
    label: { en: 'States & Capitals', hi: 'राज्य एवं राजधानियां' },
    description: {
      en: 'Administrative geography, state capitals, and regional identities across India’s 28 states and 8 union territories.',
      hi: 'भारत के 28 राज्यों और 8 केंद्र शासित प्रदेशों का प्रशासनिक भूगोल, राजधानियां और क्षेत्रीय पहचान।',
    },
  },
  {
    id: 'monuments',
    label: { en: 'Famous Monuments', hi: 'प्रसिद्ध स्मारक' },
    description: {
      en: 'Architectural history of India’s temples, forts, stepwells, caves, and UNESCO World Heritage sites.',
      hi: 'भारत के मंदिरों, किलों, बावड़ियों, गुफाओं और यूनेस्को विश्व धरोहर स्थलों का स्थापत्य इतिहास।',
    },
  },
  {
    id: 'festivals',
    label: { en: 'Indian Festivals', hi: 'भारतीय त्योहार' },
    description: {
      en: 'Harvest celebrations, seasonal calendars, and cultural festivals observed across every region of India.',
      hi: 'भारत के हर क्षेत्र में मनाए जाने वाले फसल उत्सव, ऋतु पर्व और सांस्कृतिक त्योहार।',
    },
  },
  {
    id: 'culture',
    label: { en: 'Culture & Traditions', hi: 'संस्कृति एवं परंपराएं' },
    description: {
      en: 'Classical dances, Hindustani and Carnatic music traditions, handloom textiles, and living folk arts.',
      hi: 'शास्त्रीय नृत्य, हिंदुस्तानी एवं कर्नाटक संगीत, हथकरघा वस्त्र और जीवंत लोक कलाएं।',
    },
  },
  {
    id: 'geography',
    label: { en: 'Indian Geography', hi: 'भारत का भूगोल' },
    description: {
      en: 'Physiographic divisions from the Himalayan ranges and Gangetic plains to the Deccan plateau and coastal ghats.',
      hi: 'हिमालय पर्वत श्रृंखला और गंगा के मैदान से दक्कन पठार और तटीय घाटों तक भौगोलिक विभाजन।',
    },
  },
  {
    id: 'history',
    label: { en: 'Indian History & Civics', hi: 'भारतीय इतिहास एवं संविधान' },
    description: {
      en: 'Major civilizational milestones from Harappan urbanism and classical empires to the Constitution and ISRO.',
      hi: 'हड़प्पा सभ्यता और प्राचीन साम्राज्यों से लेकर भारतीय संविधान और इसरो तक के प्रमुख मोड़।',
    },
  },
  {
    id: 'food',
    label: { en: 'Regional Foods', hi: 'क्षेत्रीय व्यंजन' },
    description: {
      en: 'Culinary traditions shaped by climate, harvests, spices, and local cooking vessels across Indian states.',
      hi: 'जलवायु, फसलों, मसालों और पारंपरिक बर्तनों से बनी विभिन्न भारतीय राज्यों की पाक परंपराएं।',
    },
  },
];

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [...ARTICLES_PART_1, ...ARTICLES_PART_2];
