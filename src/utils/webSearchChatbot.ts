import { ARTICLES_PART_1 } from '../data/articlesPart1.ts';
import { ARTICLES_PART_2 } from '../data/articlesPart2.ts';
import { CULTURE_STUDY_MODULES } from '../data/cultureStudy.ts';
import { FESTIVALS_AND_EVENTS } from '../data/festivalsAndEvents.ts';
import type { KnowledgeArticle, Lang } from '../types/bharat.ts';
import {
  detectImageIntent,
  generateChatPosterSvg,
  matchLocalHeritageAsset,
  stripImagePromptPrefix,
} from './chatVisualGenerator.ts';
import { runAssistantTool, type AssistantToolIntent } from './assistantTools.ts';

export interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

export interface ChatContextInfo {
  pageTitle?: string;
  quizTitle?: string;
  topic?: string;
}

export interface ChatSourceLink {
  title: string;
  url: string;
  kind: 'web' | 'guide';
  domain?: string;
}

export interface ChatImageItem {
  url: string;
  alt: string;
  kind: 'poster' | 'web-photo' | 'gallery';
  label: string;
  downloadName?: string;
  sourceUrl?: string;
}

export interface AnalyzedRequest {
  effectiveLang: Lang;
  rawQuery: string;
  cleanKeywords: string;
  entityQuery: string;
  isGreeting: boolean;
  isCapabilitiesQuestion: boolean;
  isFestivalScheduleIntent: boolean;
  isHintRequest: boolean;
  isImageRequest: boolean;
  imagePrompt: string;
  isFollowUp: boolean;
  tokens: string[];
}

export interface WebSearchBotResponse {
  reply: string;
  sources: ChatSourceLink[];
  images?: ChatImageItem[];
  analyzed: {
    intent:
      | 'greeting'
      | 'capabilities'
      | 'festival-schedule'
      | 'quiz-hint'
      | 'image-generation'
      | 'knowledge-and-web'
      | AssistantToolIntent;
    searchQuery: string;
    searchedWeb: boolean;
  };
}

export interface RawQuizQuestion {
  id: string;
  mode: string;
  prompt: string;
  clue?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  factHighlight?: string;
  relatedArticleSlug?: string;
}

const ALL_ARTICLES: KnowledgeArticle[] = [...ARTICLES_PART_1, ...ARTICLES_PART_2];
const QUESTION_BANK_CACHE: Partial<Record<Lang, RawQuizQuestion[]>> = {};

const STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'is',
  'are',
  'was',
  'were',
  'be',
  'been',
  'being',
  'have',
  'has',
  'had',
  'do',
  'does',
  'did',
  'can',
  'could',
  'will',
  'would',
  'should',
  'may',
  'might',
  'i',
  'you',
  'we',
  'they',
  'he',
  'she',
  'it',
  'my',
  'your',
  'me',
  'us',
  'to',
  'of',
  'in',
  'on',
  'at',
  'for',
  'from',
  'by',
  'with',
  'about',
  'into',
  'as',
  'and',
  'or',
  'but',
  'so',
  'if',
  'than',
  'this',
  'that',
  'these',
  'those',
  'what',
  'which',
  'who',
  'whom',
  'whose',
  'when',
  'where',
  'why',
  'how',
  'tell',
  'give',
  'show',
  'explain',
  'search',
  'find',
  'check',
  'please',
  'hey',
  'hi',
  'hello',
  'there',
  'want',
  'know',
  'trick',
  'memory',
  'क्या',
  'कौन',
  'कब',
  'कहाँ',
  'क्यों',
  'कैसे',
  'किस',
  'किसका',
  'किसकी',
  'के',
  'का',
  'की',
  'को',
  'में',
  'से',
  'पर',
  'और',
  'या',
  'है',
  'हैं',
  'था',
  'थे',
  'होता',
  'होती',
  'बारे',
  'बताएं',
  'बताओ',
  'दें',
  'करें',
  'मुझे',
  'आप',
  'कृपया',
  'ट्रिक',
]);

const GREETING_PATTERN =
  /^(hi|hii+|hello|hey|hey\s+there|namaste|namaskar|pranam|good\s+(morning|afternoon|evening)|hola|yo|sup|thanks|thank\s+you|ok|okay|नमस्ते|नमस्कार|प्रणाम|हैलो|धन्यवाद|शुक्रिया)[!.\s?]*$/i;

const CAPABILITY_PATTERN =
  /(who are you|what are you|what can you do|how do you work|your name|आप कौन हैं|तुम कौन हो|क्या कर सकते)/i;

const FESTIVAL_SCHEDULE_PATTERN =
  /(next festival|upcoming festival|upcoming event|live festival|festival calendar|5 days|five days|before.*festival|opens.*before|new year event|अगला त्योहार|आगामी त्योहार|आने वाले पर्व|5 दिन पहले|नववर्ष उत्सव)/i;

const HINT_PATTERN =
  /\b(hint|clue|give me a clue|संकेत|इशारा|हिंट)\b/i;

const FOLLOWUP_PATTERN =
  /^(tell me more|more|more info|more details|details|continue|explain more|why|how|example|and more|और बताएं|विस्तार से|और जानकारी|क्यों|कैसे)[?!.\s]*$/i;

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function getTodayUtcDateKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
}

function parseDateKeyUtc(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(Date.UTC(y || 2026, (m || 1) - 1, d || 1));
}

function formatDateKeyUtc(dt: Date): string {
  return `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth() + 1)}-${pad2(dt.getUTCDate())}`;
}

function addDaysUtc(key: string, delta: number): string {
  const dt = parseDateKeyUtc(key);
  dt.setUTCDate(dt.getUTCDate() + delta);
  return formatDateKeyUtc(dt);
}

function diffDaysUtc(fromKey: string, toKey: string): number {
  const a = parseDateKeyUtc(fromKey).getTime();
  const b = parseDateKeyUtc(toKey).getTime();
  return Math.round((b - a) / 86_400_000);
}

function formatShortDate(dateKey: string, lang: Lang): string {
  const dt = parseDateKeyUtc(dateKey);
  return new Intl.DateTimeFormat(lang === 'hi' ? 'hi-IN' : 'en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}

function getNextScheduledFestivals(todayKey: string) {
  const EARLY_DAYS = 5;
  const currentYear = Number(todayKey.slice(0, 4)) || 2026;

  return FESTIVALS_AND_EVENTS.map((event) => {
    const candidates: string[] = [];
    if (event.fixedMonthDay) {
      for (let yr = currentYear - 1; yr <= currentYear + 2; yr += 1) {
        candidates.push(`${yr}-${event.fixedMonthDay}`);
      }
    } else if (event.occurrenceDates?.length) {
      candidates.push(...event.occurrenceDates);
    }

    candidates.sort();
    let chosenEventDate = candidates[candidates.length - 1] ?? todayKey;
    for (const dateKey of candidates) {
      if (diffDaysUtc(todayKey, dateKey) >= 0) {
        chosenEventDate = dateKey;
        break;
      }
    }

    const earlyStartDate = addDaysUtc(chosenEventDate, -EARLY_DAYS);
    const daysUntilEvent = diffDaysUtc(todayKey, chosenEventDate);
    const daysUntilEarly = diffDaysUtc(todayKey, earlyStartDate);
    const isLive = daysUntilEarly <= 0 && daysUntilEvent >= 0;

    return {
      event,
      eventDate: chosenEventDate,
      earlyStartDate,
      daysUntilEvent,
      daysUntilEarly,
      isLive,
    };
  }).sort((a, b) => {
    if (a.isLive !== b.isLive) return a.isLive ? -1 : 1;
    return a.daysUntilEvent - b.daysUntilEvent;
  });
}

function stripHtmlTags(raw: string): string {
  return raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\[\d+\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isSafeHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return false;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
      host === '169.254.169.254'
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function analyzeUserRequest(
  messages: ChatTurn[],
  fallbackLang: Lang,
  context?: ChatContextInfo,
): AnalyzedRequest {
  const latestUser = [...messages].reverse().find((m) => m.role === 'user')?.text.trim() ?? '';
  const hasDevanagari = /[\u0900-\u097F]/.test(latestUser);
  const effectiveLang: Lang = hasDevanagari ? 'hi' : fallbackLang;

  const isGreeting = GREETING_PATTERN.test(latestUser);
  const isCapabilitiesQuestion = CAPABILITY_PATTERN.test(latestUser);
  const isFollowUp = FOLLOWUP_PATTERN.test(latestUser);

  let effectiveText = latestUser;
  if (isFollowUp) {
    const prevUsers = messages.filter((m) => m.role === 'user');
    if (prevUsers.length >= 2) {
      effectiveText = `${prevUsers[prevUsers.length - 2].text} ${latestUser}`;
    }
  }

  const isFestivalScheduleIntent = FESTIVAL_SCHEDULE_PATTERN.test(effectiveText);
  const isImageRequest = detectImageIntent(latestUser);
  const imagePrompt = isImageRequest ? stripImagePromptPrefix(latestUser) : '';
  const isHintRequest =
    HINT_PATTERN.test(effectiveText) ||
    (Boolean(context?.quizTitle) && effectiveText.length < 70 && /help|answer|not sure/i.test(effectiveText));

  const queryForKeywords = (isImageRequest && imagePrompt ? imagePrompt : effectiveText)
    .replace(/\bopen\s+ai\b/gi, 'OpenAI')
    .replace(/\bchat\s+gpt\b/gi, 'ChatGPT')
    .replace(/\bspace\s+x\b/gi, 'SpaceX');
  const cleanedForSearch = queryForKeywords
    .replace(/['"`?!.,:;()[\]{}]/g, ' ')
    .replace(
      /\b(hey|hi|hello|please|can you|could you|tell me about|tell me|what is|what are|who is|who was|where is|when is|when does|how many|give me|memory trick for|memory trick|explain|search the web for|search for|search|find out|check|generate|create|draw|paint|sketch|image|picture|photo|poster|भारत में)\b/gi,
      ' ',
    )
    .replace(/\s+/g, ' ')
    .trim();

  const rawTokens = cleanedForSearch
    .toLowerCase()
    .split(/\s+/)
    .filter((tok) => tok.length >= 2 && !STOP_WORDS.has(tok));

  const entityTokens = rawTokens.slice(0, 6);
  const cleanKeywords = (entityTokens.length > 0 ? entityTokens.join(' ') : cleanedForSearch || latestUser).slice(
    0,
    180,
  );
  const entityQuery = entityTokens.slice(0, 3).join(' ') || cleanKeywords;

  return {
    effectiveLang,
    rawQuery: latestUser,
    cleanKeywords,
    entityQuery,
    isGreeting,
    isCapabilitiesQuestion,
    isFestivalScheduleIntent,
    isHintRequest,
    isImageRequest,
    imagePrompt,
    isFollowUp,
    tokens: rawTokens,
  };
}

async function loadBrowserQuestionBank(lang: Lang): Promise<RawQuizQuestion[]> {
  if (QUESTION_BANK_CACHE[lang]) {
    return QUESTION_BANK_CACHE[lang]!;
  }
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const res = await fetch(`/data/questions/${lang}.json`);
    if (res.ok) {
      const parsed = (await res.json()) as RawQuizQuestion[];
      if (Array.isArray(parsed)) {
        QUESTION_BANK_CACHE[lang] = parsed;
        return parsed;
      }
    }
  } catch {
    // Graceful fallback if question bank cannot be fetched
  }
  return [];
}

function scoreMatch(haystack: string, tokens: string[], cleanKeywords: string): number {
  if (!haystack || tokens.length === 0) return 0;
  const lower = haystack.toLowerCase();
  let score = 0;
  if (cleanKeywords.length >= 3 && lower.includes(cleanKeywords.toLowerCase())) {
    score += 12;
  }
  for (const tok of tokens) {
    if (lower.includes(tok)) {
      score += tok.length >= 5 ? 4 : 2;
    }
  }
  return score;
}

function buildAppUrl(subPath: string, lang: Lang): string {
  const clean = subPath.startsWith('/') ? subPath : `/${subPath}`;
  return lang === 'hi' ? (clean === '/' ? '/hi' : `/hi${clean}`) : clean;
}

interface LocalKnowledgeHit {
  score: number;
  title: string;
  answerText: string;
  source?: ChatSourceLink;
}

function searchLocalBharatKnowledge(
  analyzed: AnalyzedRequest,
  context?: ChatContextInfo,
  questions: RawQuizQuestion[] = [],
): LocalKnowledgeHit[] {
  const lang = analyzed.effectiveLang;
  const hits: LocalKnowledgeHit[] = [];

  // 1. Festivals & Events (all 31 items)
  for (const item of FESTIVALS_AND_EVENTS) {
    const title = item.name[lang];
    const body = [
      title,
      item.name.en,
      item.name.hi,
      item.regions[lang],
      item.summary[lang],
      item.signatureFoods[lang],
      ...item.traditions[lang],
    ].join(' ');
    const score = scoreMatch(body, analyzed.tokens, analyzed.cleanKeywords);
    if (score >= 4) {
      hits.push({
        score: score + 2,
        title,
        answerText:
          lang === 'hi'
            ? `${title} (${item.dateWindow.hi}): ${item.summary.hi} मुख्य क्षेत्र: ${item.regions.hi}। प्रमुख व्यंजन: ${item.signatureFoods.hi}।`
            : `${title} (${item.dateWindow.en}): ${item.summary.en} Regions: ${item.regions.en}. Signature foods: ${item.signatureFoods.en}.`,
        source: {
          title:
            lang === 'hi'
              ? `${title} — पर्व कैलेंडर`
              : `${title} — Events Calendar`,
          url: buildAppUrl('/events', lang),
          kind: 'guide',
        },
      });
    }
  }

  // 2. Curated Knowledge Hub Articles
  for (const art of ALL_ARTICLES) {
    const title = art.title[lang];
    const sectionText = art.sections
      .map((s) => `${s.h2[lang]} ${s.paragraphs[lang].join(' ')}`)
      .join(' ');
    const fullText = [
      title,
      art.categoryLabel[lang],
      art.subtitle[lang],
      art.intro[lang],
      ...art.keyFacts[lang],
      sectionText,
    ].join(' ');

    const score = scoreMatch(fullText, analyzed.tokens, analyzed.cleanKeywords);
    if (score >= 5) {
      const bestFacts = art.keyFacts[lang]
        .map((fact) => ({
          fact,
          s: scoreMatch(fact, analyzed.tokens, analyzed.cleanKeywords),
        }))
        .sort((a, b) => b.s - a.s);

      const snippet =
        bestFacts[0] && bestFacts[0].s > 0 ? bestFacts[0].fact : art.keyFacts[lang][0] ?? art.intro[lang];

      hits.push({
        score,
        title,
        answerText: `${snippet} ${art.subtitle[lang]}`,
        source: {
          title: art.categoryLabel[lang],
          url: buildAppUrl(`/knowledge/${art.slug}`, lang),
          kind: 'guide',
        },
      });
    }
  }

  // 3. Culture Study Modules
  for (const mod of CULTURE_STUDY_MODULES) {
    const title = mod.title[lang];
    const text = [
      title,
      mod.region[lang],
      mod.summary[lang],
      mod.deepInsight[lang],
      ...mod.detailedNotes[lang],
    ].join(' ');
    const score = scoreMatch(text, analyzed.tokens, analyzed.cleanKeywords);
    if (score >= 6) {
      hits.push({
        score,
        title,
        answerText: `${mod.summary[lang]} ${mod.deepInsight[lang]}`,
        source: {
          title: lang === 'hi' ? `${mod.region.hi} — संस्कृति अध्ययन` : `${mod.region.en} — Culture Study`,
          url: buildAppUrl('/culture-study', lang),
          kind: 'guide',
        },
      });
    }
  }

  // 4. Question Bank explanations & clues
  for (const q of questions) {
    const text = `${q.prompt} ${q.clue ?? ''} ${q.explanation} ${q.factHighlight ?? ''} ${q.options.join(' ')}`;
    const score = scoreMatch(text, analyzed.tokens, analyzed.cleanKeywords);
    if (score >= 8) {
      const shouldHideDirectAnswer = analyzed.isHintRequest || Boolean(context?.quizTitle);
      const answerLine = shouldHideDirectAnswer
        ? q.clue || q.factHighlight || q.explanation
        : `${q.options[q.correctIndex]} — ${q.explanation}`;
      hits.push({
        score: score + 1,
        title: q.prompt,
        answerText: answerLine,
        source: q.relatedArticleSlug
          ? {
              title: lang === 'hi' ? 'संबंधित ज्ञान लेख' : 'Related Study Guide',
              url: buildAppUrl(`/knowledge/${q.relatedArticleSlug}`, lang),
              kind: 'guide',
            }
          : undefined,
      });
    }
  }

  return hits.sort((a, b) => b.score - a.score);
}

interface WebSearchHit {
  title: string;
  extract: string;
  url: string;
  domain: string;
  thumbnailUrl?: string;
}

function isBrowserRuntime(): boolean {
  return typeof window !== 'undefined';
}

function fetchWithOptionalTimeout(url: string, timeoutMs: number, sendUserAgent: boolean): Promise<Response> {
  const init: RequestInit = {};
  if (sendUserAgent) {
    init.headers = { 'User-Agent': 'BharatQuizVerse-WebSearchBot/1.0 (https://bharat-quizverse.vercel.app)' };
  }
  if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
    init.signal = AbortSignal.timeout(timeoutMs);
  }
  return fetch(url, init);
}

async function fetchWikipediaResults(
  query: string,
  wikiLang: 'en' | 'hi',
  clientMode: boolean,
): Promise<WebSearchHit[]> {
  if (!query.trim()) return [];
  const encodedQuery = encodeURIComponent(query.slice(0, 160));
  const corsParam = clientMode ? '&origin=*' : '';
  const searchEndpoint = `https://${wikiLang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodedQuery}&format=json&srlimit=3&utf8=1${corsParam}`;

  try {
    const searchRes = await fetchWithOptionalTimeout(searchEndpoint, 4500, !clientMode);
    if (!searchRes.ok) return [];

    const data = (await searchRes.json()) as {
      query?: { search?: Array<{ title?: string; snippet?: string }> };
    };
    const items = data.query?.search ?? [];
    if (items.length === 0) return [];

    const topItems = items.slice(0, 2);
    const enriched = await Promise.all(
      topItems.map(async (item): Promise<WebSearchHit | null> => {
        const title = item.title?.trim();
        if (!title) return null;
        const summaryUrl = `https://${wikiLang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/\s+/g, '_'))}`;
        let extract = item.snippet ? stripHtmlTags(item.snippet) : '';
        let pageUrl = `https://${wikiLang}.wikipedia.org/wiki/${encodeURIComponent(title.replace(/\s+/g, '_'))}`;
        let thumbnailUrl: string | undefined;

        try {
          const sumRes = await fetchWithOptionalTimeout(summaryUrl, 3500, !clientMode);
          if (sumRes.ok) {
            const sumData = (await sumRes.json()) as {
              extract?: string;
              type?: string;
              content_urls?: { desktop?: { page?: string } };
              thumbnail?: { source?: string };
              originalimage?: { source?: string };
            };
            if (sumData.extract && sumData.type !== 'disambiguation') {
              extract = stripHtmlTags(sumData.extract);
            }
            if (sumData.content_urls?.desktop?.page) {
              pageUrl = sumData.content_urls.desktop.page;
            }
            const candidateImg = sumData.thumbnail?.source || sumData.originalimage?.source;
            if (candidateImg && isSafeHttpUrl(candidateImg)) {
              thumbnailUrl = candidateImg;
            }
          }
        } catch {
          // Keep snippet fallback if summary endpoint times out
        }

        if (!extract || !isSafeHttpUrl(pageUrl)) return null;
        return {
          title,
          extract: extract.length > 420 ? `${extract.slice(0, 417).trim()}...` : extract,
          url: pageUrl,
          domain: `${wikiLang}.wikipedia.org`,
          thumbnailUrl,
        };
      }),
    );

    return enriched.filter((hit): hit is WebSearchHit => hit !== null);
  } catch {
    return [];
  }
}

async function fetchDuckDuckGoInstant(query: string, clientMode: boolean): Promise<WebSearchHit[]> {
  if (!query.trim() || clientMode) return [];
  const endpoint = `https://api.duckduckgo.com/?q=${encodeURIComponent(query.slice(0, 140))}&format=json&no_html=1&skip_disambig=1`;

  try {
    const res = await fetchWithOptionalTimeout(endpoint, 4000, !clientMode);
    if (!res.ok) return [];

    const data = (await res.json()) as {
      Heading?: string;
      AbstractText?: string;
      AbstractURL?: string;
      Answer?: string;
      RelatedTopics?: Array<{ Text?: string; FirstURL?: string }>;
    };

    const hits: WebSearchHit[] = [];

    if ((data.AbstractText || data.Answer) && data.AbstractURL && isSafeHttpUrl(data.AbstractURL)) {
      hits.push({
        title: data.Heading || query,
        extract: stripHtmlTags(data.AbstractText || data.Answer || ''),
        url: data.AbstractURL,
        domain: new URL(data.AbstractURL).hostname,
      });
    } else if (Array.isArray(data.RelatedTopics)) {
      for (const topic of data.RelatedTopics.slice(0, 2)) {
        if (topic.Text && topic.FirstURL && isSafeHttpUrl(topic.FirstURL)) {
          hits.push({
            title: topic.Text.split(' - ')[0]?.slice(0, 80) || query,
            extract: stripHtmlTags(topic.Text),
            url: topic.FirstURL,
            domain: new URL(topic.FirstURL).hostname,
          });
        }
      }
    }

    return hits;
  } catch {
    return [];
  }
}

function buildFestivalScheduleSummary(lang: Lang, todayKey: string): {
  summary: string;
  source: ChatSourceLink;
} {
  const scheduled = getNextScheduledFestivals(todayKey);
  const liveNow = scheduled.filter((s) => s.isLive);
  const upcoming = scheduled.filter((s) => !s.isLive).slice(0, 3);

  const lines: string[] = [];

  if (lang === 'hi') {
    if (liveNow.length > 0) {
      lines.push(
        `अभी सक्रिय (5-दिन पूर्व प्रारंभ नियम के अंतर्गत): ${liveNow
          .map(
            (s) =>
              `${s.event.name.hi} (शुरू: ${formatShortDate(s.earlyStartDate, 'hi')} · मुख्य तिथि: ${formatShortDate(s.eventDate, 'hi')})`,
          )
          .join('; ')}।`,
      );
    } else {
      lines.push(`आज (${formatShortDate(todayKey, 'hi')}) कोई उत्सव 5-दिवसीय सक्रिय विंडो में नहीं है।`);
    }
    if (upcoming.length > 0) {
      lines.push(
        `अगले प्रमुख पर्व (हर पर्व मुख्य तिथि से 5 दिन पहले सक्रिय होता है): ${upcoming
          .map(
            (s) =>
              `${s.event.name.hi} — प्रारंभ ${formatShortDate(s.earlyStartDate, 'hi')} (मुख्य तिथि ${formatShortDate(s.eventDate, 'hi')})`,
          )
          .join(' | ')}`,
      );
    }
  } else {
    if (liveNow.length > 0) {
      lines.push(
        `Active right now (5-day early-start window): ${liveNow
          .map(
            (s) =>
              `${s.event.name.en} (opened ${formatShortDate(s.earlyStartDate, 'en')}, main date ${formatShortDate(s.eventDate, 'en')})`,
          )
          .join('; ')}.`,
      );
    } else {
      lines.push(`No festival is inside its 5-day early window today (${formatShortDate(todayKey, 'en')}).`);
    }
    if (upcoming.length > 0) {
      lines.push(
        `Next upcoming events (each opens 5 days prior): ${upcoming
          .map(
            (s) =>
              `${s.event.name.en} — opens ${formatShortDate(s.earlyStartDate, 'en')} (festival day ${formatShortDate(s.eventDate, 'en')})`,
          )
          .join(' | ')}`,
      );
    }
  }

  return {
    summary: lines.join('\n\n'),
    source: {
      title: lang === 'hi' ? '31 भारतीय पर्व एवं उत्सव कैलेंडर' : '31 Indian Events & Festivals Calendar',
      url: buildAppUrl('/events', lang),
      kind: 'guide',
    },
  };
}

export async function generateIndependentWebChatReply(
  messages: ChatTurn[],
  fallbackLang: Lang,
  context?: ChatContextInfo,
  options?: {
    todayKey?: string;
    disableRemoteFetch?: boolean;
    forceImage?: boolean;
    clientMode?: boolean;
    inlinePosterDataUri?: boolean;
    questions?: RawQuizQuestion[];
  },
): Promise<WebSearchBotResponse> {
  const analyzed = analyzeUserRequest(messages, fallbackLang, context);
  const lang = analyzed.effectiveLang;
  const clientMode = options?.clientMode ?? isBrowserRuntime();
  const wantsImage = Boolean(options?.forceImage || analyzed.isImageRequest);
  const imagePrompt = (analyzed.imagePrompt || analyzed.rawQuery || analyzed.cleanKeywords)
    .trim()
    .slice(0, 120);

  // 1. Handle direct greetings / capabilities checks immediately without unneeded web clutter
  if (analyzed.isGreeting && !wantsImage) {
    return {
      reply:
        lang === 'hi'
          ? 'नमस्ते! मैं Bharat WebBot हूँ — एक स्वतंत्र वेब-सर्च चैटबॉट। मैं आपके प्रश्न की जाँच करके भारत के ज्ञान भंडार (राज्यों, स्मारकों, 31 पर्वों, संस्कृति व व्यंजन) और लाइव वेब सर्च (Wikipedia एवं DuckDuckGo) से सटीक उत्तर और स्रोत लिंक देता हूँ।'
          : 'Namaste! I am Bharat WebBot — an independent web-search chatbot. I inspect your request, search Bharat QuizVerse’s verified knowledge base & 31-festival calendar, and run live web searches (Wikipedia & DuckDuckGo) to answer with clear facts and clickable source links.',
      sources: [
        {
          title: lang === 'hi' ? 'पर्व एवं उत्सव कैलेंडर' : 'Events & Festivals Calendar',
          url: buildAppUrl('/events', lang),
          kind: 'guide',
        },
        {
          title: lang === 'hi' ? 'ज्ञान केंद्र' : 'Knowledge Hub',
          url: buildAppUrl('/knowledge', lang),
          kind: 'guide',
        },
      ],
      analyzed: {
        intent: 'greeting',
        searchQuery: analyzed.rawQuery,
        searchedWeb: false,
      },
    };
  }

  if (analyzed.isCapabilitiesQuestion) {
    return {
      reply:
        lang === 'hi'
          ? 'मैं बिना किसी बाहरी AI कुंजी के स्वतंत्र रूप से काम करता हूँ: पहले मैं आपके प्रश्न के मुख्य विषय और भाषा की पहचान करता हूँ, फिर अपनी वेबसाइट की सत्यापित सामग्री जाँचता हूँ और लाइव वेब सर्च के ज़रिए प्रामाणिक जानकारी व लिंक प्रस्तुत करता हूँ।'
          : 'I work independently without any paid AI model key: I analyze what your request is asking for, cross-check Bharat QuizVerse’s curated study guides and 5-day festival schedule, and query live public web search endpoints for current summaries and source links.',
      sources: [],
      analyzed: {
        intent: 'capabilities',
        searchQuery: analyzed.rawQuery,
        searchedWeb: false,
      },
    };
  }

  // 1b. Run smart tools (calculator, unit/currency converters, live weather, clock, dictionary, live Wikidata CEO/President/PM/Capital, jokes/riddles)
  if (!wantsImage && !analyzed.isFestivalScheduleIntent && !analyzed.isHintRequest) {
    const toolResult = await runAssistantTool(analyzed.rawQuery, lang, {
      disableRemoteFetch: options?.disableRemoteFetch,
    });
    if (toolResult) {
      return {
        reply: toolResult.reply,
        sources: toolResult.sources.slice(0, 5),
        analyzed: {
          intent: toolResult.intent,
          searchQuery: toolResult.searchQuery,
          searchedWeb: toolResult.searchedWeb,
        },
      };
    }
  }

  const todayKey = options?.todayKey ?? getTodayUtcDateKey();
  const sources: ChatSourceLink[] = [];
  const paragraphs: string[] = [];

  // 2. Check festival schedule intent right away
  let festivalScheduleSummary: string | null = null;
  if (analyzed.isFestivalScheduleIntent) {
    const sched = buildFestivalScheduleSummary(lang, todayKey);
    festivalScheduleSummary = sched.summary;
    sources.push(sched.source);
  }

  // 3. Search curated Bharat Knowledge Base + Quiz Clues
  const questionBank =
    options?.questions ?? (clientMode ? await loadBrowserQuestionBank(lang) : []);
  const localHits = searchLocalBharatKnowledge(analyzed, context, questionBank);

  // 4. Live Web Search across Wikipedia (EN/HI) & DuckDuckGo Instant Answer
  let webHits: WebSearchHit[] = [];
  if (!options?.disableRemoteFetch && analyzed.cleanKeywords.trim().length > 0) {
    const [wikiPrimary, wikiEnglishFallback, ddgEntityHits, ddgFullHits] = await Promise.all([
      fetchWikipediaResults(analyzed.cleanKeywords, lang, clientMode),
      lang === 'hi' ? fetchWikipediaResults(analyzed.cleanKeywords, 'en', clientMode) : Promise.resolve([]),
      fetchDuckDuckGoInstant(analyzed.entityQuery, clientMode),
      analyzed.entityQuery !== analyzed.cleanKeywords
        ? fetchDuckDuckGoInstant(analyzed.cleanKeywords, clientMode)
        : Promise.resolve([]),
    ]);

    const seenUrls = new Set<string>();
    const combined = [...wikiPrimary, ...ddgEntityHits, ...ddgFullHits, ...wikiEnglishFallback];
    for (const hit of combined) {
      const normalizedUrl = hit.url.toLowerCase();
      if (!seenUrls.has(normalizedUrl) && hit.extract) {
        seenUrls.add(normalizedUrl);
        webHits.push(hit);
      }
      if (webHits.length >= 3) break;
    }
  }

  // 5. Assemble response clearly showing Request Check + Knowledge/Schedule + Web Search
  const requestHeader =
    lang === 'hi'
      ? `अनुरोध जाँच (खोज विषय: "${analyzed.cleanKeywords}"):`
      : `Request checked (search query: "${analyzed.cleanKeywords}"):`;
  paragraphs.push(requestHeader);

  if (festivalScheduleSummary) {
    paragraphs.push(festivalScheduleSummary);
  }

  if (localHits.length > 0) {
    const topLocal = localHits[0];
    paragraphs.push(
      lang === 'hi'
        ? `भारत ज्ञान सारांश — ${topLocal.title}: ${topLocal.answerText}`
        : `Bharat Study Match — ${topLocal.title}: ${topLocal.answerText}`,
    );
    if (topLocal.source && !sources.some((s) => s.url === topLocal.source!.url)) {
      sources.push(topLocal.source);
    }
  }

  if (webHits.length > 0) {
    const topWeb = webHits[0];
    paragraphs.push(
      lang === 'hi'
        ? `वेब सर्च परिणाम (${topWeb.title}): ${topWeb.extract}`
        : `Web Search Result (${topWeb.title}): ${topWeb.extract}`,
    );
    if (webHits[1] && webHits[1].extract !== topWeb.extract) {
      paragraphs.push(`${webHits[1].title}: ${webHits[1].extract.slice(0, 220)}`);
    }
    for (const hit of webHits.slice(0, 3)) {
      if (!sources.some((s) => s.url === hit.url)) {
        sources.push({
          title: hit.title,
          url: hit.url,
          kind: 'web',
          domain: hit.domain,
        });
      }
    }
  }

  const images: ChatImageItem[] = [];
  const localHeritageMatch = matchLocalHeritageAsset(wantsImage ? imagePrompt : analyzed.cleanKeywords);

  if (wantsImage && imagePrompt) {
    const seed = String(Date.now() % 100000);
    const posterUrl = options?.inlinePosterDataUri
      ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(generateChatPosterSvg(imagePrompt, lang, seed))}`
      : `/api/chat-image?prompt=${encodeURIComponent(imagePrompt)}&lang=${lang}&v=${seed}`;
    const safeFileSlug = imagePrompt
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 36);
    images.push({
      url: posterUrl,
      alt: imagePrompt,
      kind: 'poster',
      label: lang === 'hi' ? 'चित्र कार्ड (डाउनलोड योग्य)' : 'Illustrated Poster Card',
      downloadName: `bharat-webbot-${safeFileSlug || 'card'}.svg`,
    });
  }

  if (localHeritageMatch) {
    images.push({
      url: localHeritageMatch.url,
      alt: lang === 'hi' ? localHeritageMatch.altHi : localHeritageMatch.altEn,
      kind: 'gallery',
      label: lang === 'hi' ? 'भारत गैलरी फ़ोटो' : 'Bharat Gallery Photo',
    });
  }

  const webThumbHit = webHits.find((h) => h.thumbnailUrl);
  if (webThumbHit?.thumbnailUrl && images.length < 3) {
    images.push({
      url: webThumbHit.thumbnailUrl,
      alt: webThumbHit.title,
      kind: 'web-photo',
      label: lang === 'hi' ? 'वेब फ़ोटो (Wikimedia)' : 'Web Photo (Wikimedia)',
      sourceUrl: webThumbHit.url,
    });
  }

  if (wantsImage) {
    const introMsg =
      lang === 'hi'
        ? `"${imagePrompt}" के लिए चित्र कार्ड तैयार है! आप इसे नीचे से PNG या SVG में डाउनलोड कर सकते हैं${
            images.length > 1 ? ' और साथ में संबंधित फ़ोटो भी देख सकते हैं।' : '।'
          }`
        : `Created an illustrated visual card for "${imagePrompt}"! You can download it as PNG or SVG below${
            images.length > 1 ? ', along with matching reference photos.' : '.'
          }`;
    paragraphs.unshift(introMsg);
  }

  if (!wantsImage && !festivalScheduleSummary && localHits.length === 0 && webHits.length === 0) {
    paragraphs.push(
      lang === 'hi'
        ? `"${analyzed.cleanKeywords}" के लिए वेब सर्च या स्थानीय ज्ञान में सीधा परिणाम नहीं मिला। कृपया मुख्य नाम या विषय लिखकर पुनः पूछें (जैसे: "राजस्थान की राजधानी", "ताजमहल", "होली" या "इसरो")।`
        : `No direct web or knowledge-base match was found for "${analyzed.cleanKeywords}". Try asking with key nouns such as "Capital of Rajasthan", "Konark Sun Temple", "Diwali", or "ISRO".`,
    );
  }

  return {
    reply: paragraphs.join('\n\n'),
    sources: sources.slice(0, 5),
    images: images.length > 0 ? images.slice(0, 3) : undefined,
    analyzed: {
      intent: wantsImage
        ? 'image-generation'
        : analyzed.isFestivalScheduleIntent
          ? 'festival-schedule'
          : analyzed.isHintRequest
            ? 'quiz-hint'
            : 'knowledge-and-web',
      searchQuery: wantsImage ? imagePrompt : analyzed.cleanKeywords,
      searchedWeb: !options?.disableRemoteFetch,
    },
  };
}
