import type { Lang, QuizMode, QuizQuestion } from '../types/bharat';

export interface QuizScoreSummary {
  correctCount: number;
  totalQuestions: number;
  percentage: number;
  band: 'master' | 'explorer' | 'learner';
}

export function isValidQuizMode(mode: string): mode is QuizMode {
  return (
    mode === 'daily' ||
    mode === 'india-gk' ||
    mode === 'guess-state' ||
    mode === 'guess-monument' ||
    mode === 'indian-food'
  );
}

/**
 * Formats YYYY-MM-DD in local time for deterministic daily challenge rotation.
 */
export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Simple deterministic string hash for repeatable daily shuffle.
 */
export function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/**
 * Deterministically selects `count` questions across modes for a given date key.
 */
export function selectDailyQuestions(
  allQuestions: QuizQuestion[],
  dateKey: string,
  count = 6,
): QuizQuestion[] {
  if (allQuestions.length === 0 || count <= 0) {
    return [];
  }

  const byMode: Record<string, QuizQuestion[]> = {};
  for (const q of allQuestions) {
    if (!byMode[q.mode]) {
      byMode[q.mode] = [];
    }
    byMode[q.mode].push(q);
  }

  const orderedModes = Object.keys(byMode).sort();
  const picked: QuizQuestion[] = [];
  const usedIds = new Set<string>();

  // First pick at least 1 question from each quiz mode deterministically for variety
  orderedModes.forEach((mode, modeIdx) => {
    const pool = byMode[mode];
    if (pool.length > 0 && picked.length < count) {
      const seed = hashString(`${dateKey}:${mode}:${modeIdx}`);
      const chosen = pool[seed % pool.length];
      picked.push(chosen);
      usedIds.add(chosen.id);
    }
  });

  // Fill remaining slots deterministically from unused questions
  const remaining = allQuestions
    .filter((q) => !usedIds.has(q.id))
    .sort((a, b) => {
      const ha = hashString(`${dateKey}:${a.id}`);
      const hb = hashString(`${dateKey}:${b.id}`);
      return ha - hb;
    });

  for (const q of remaining) {
    if (picked.length >= count) {
      break;
    }
    picked.push(q);
  }

  return picked;
}

/**
 * Filters and returns questions for the requested quiz mode.
 */
export function getQuestionsForMode(
  allQuestions: QuizQuestion[],
  mode: QuizMode,
  dateKey: string = getLocalDateKey(),
): QuizQuestion[] {
  if (mode === 'daily') {
    return selectDailyQuestions(allQuestions, dateKey, 6);
  }
  return allQuestions.filter((q) => q.mode === mode);
}

/**
 * Evaluates a user's selected answers against a question set.
 */
export function evaluateQuizAnswers(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, number>,
): QuizScoreSummary {
  const totalQuestions = questions.length;
  if (totalQuestions === 0) {
    return {
      correctCount: 0,
      totalQuestions: 0,
      percentage: 0,
      band: 'learner',
    };
  }

  let correctCount = 0;
  for (const question of questions) {
    if (selectedAnswers[question.id] === question.correctIndex) {
      correctCount += 1;
    }
  }

  const percentage = Math.round((correctCount / totalQuestions) * 100);
  const band: QuizScoreSummary['band'] =
    percentage >= 80 ? 'master' : percentage >= 50 ? 'explorer' : 'learner';

  return {
    correctCount,
    totalQuestions,
    percentage,
    band,
  };
}

/**
 * Builds shareable plain-text summary for Daily Challenge and quiz results.
 */
export function buildShareSummary(
  quizTitle: string,
  summary: QuizScoreSummary,
  lang: Lang,
  dateKey: string,
): string {
  if (lang === 'hi') {
    return `भारत क्विज़वर्स (${dateKey})\n${quizTitle}: ${summary.correctCount}/${summary.totalQuestions} (${summary.percentage}%)\nभारत के इतिहास, राज्यों, स्मारकों और व्यंजनों पर अपना ज्ञान परखें!`;
  }
  return `Bharat QuizVerse (${dateKey})\n${quizTitle}: ${summary.correctCount}/${summary.totalQuestions} (${summary.percentage}%)\nTest your knowledge of India's states, monuments, heritage, and cuisine!`;
}
