import type { Lang, LocalizedQuizQuestion } from '../types/bharat';

const questionCache = new Map<Lang, LocalizedQuizQuestion[]>();
const inFlightRequests = new Map<Lang, Promise<LocalizedQuizQuestion[]>>();

function isValidQuestionItem(item: unknown): item is LocalizedQuizQuestion {
  if (!item || typeof item !== 'object') {
    return false;
  }
  const candidate = item as Partial<LocalizedQuizQuestion>;
  return (
    typeof candidate.id === 'string' &&
    candidate.id.length > 0 &&
    typeof candidate.mode === 'string' &&
    typeof candidate.prompt === 'string' &&
    candidate.prompt.length > 0 &&
    Array.isArray(candidate.options) &&
    candidate.options.length === 4 &&
    typeof candidate.correctIndex === 'number' &&
    candidate.correctIndex >= 0 &&
    candidate.correctIndex < candidate.options.length &&
    typeof candidate.explanation === 'string'
  );
}

/**
 * Dynamically fetches and caches the question bank JSON for the requested language.
 * Concurrent calls for the same language share one in-flight network request.
 */
export async function loadQuestionsForLang(
  lang: Lang,
  fetcher: typeof fetch = fetch,
): Promise<LocalizedQuizQuestion[]> {
  const cached = questionCache.get(lang);
  if (cached) {
    return cached;
  }

  const pending = inFlightRequests.get(lang);
  if (pending) {
    return pending;
  }

  const requestPromise = (async () => {
    const response = await fetcher(`/data/questions/${lang}.json`, {
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      throw new Error(`Failed to load ${lang} question bank (${response.status})`);
    }

    const payload: unknown = await response.json();
    if (!Array.isArray(payload)) {
      throw new Error(`Invalid question bank format for ${lang}`);
    }

    const validItems = payload.filter(isValidQuestionItem);
    if (validItems.length === 0) {
      throw new Error(`No valid questions found in ${lang} question bank`);
    }

    questionCache.set(lang, validItems);
    return validItems;
  })();

  inFlightRequests.set(lang, requestPromise);

  try {
    return await requestPromise;
  } finally {
    inFlightRequests.delete(lang);
  }
}

export function getCachedQuestions(lang: Lang): LocalizedQuizQuestion[] | null {
  return questionCache.get(lang) ?? null;
}

export function clearQuestionCache(): void {
  questionCache.clear();
  inFlightRequests.clear();
}
