import type {
  DifficultyLevel,
  Lang,
  LocalizedQuizQuestion,
  QuizLevelFilter,
  QuizMode,
} from '../types/bharat';

export interface QuizScoreSummary {
  correctCount: number;
  totalQuestions: number;
  percentage: number;
  band: 'master' | 'explorer' | 'learner';
}

export type BaseQuizQuestion = Pick<LocalizedQuizQuestion, 'id' | 'mode' | 'correctIndex'> & {
  level?: DifficultyLevel;
};

export function isValidQuizMode(mode: string): mode is QuizMode {
  return (
    mode === 'daily' ||
    mode === 'india-gk' ||
    mode === 'guess-state' ||
    mode === 'guess-monument' ||
    mode === 'indian-food' ||
    mode === 'indian-culture'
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
export function selectDailyQuestions<T extends BaseQuizQuestion>(
  allQuestions: T[],
  dateKey: string,
  count = 6,
): T[] {
  if (allQuestions.length === 0 || count <= 0) {
    return [];
  }

  const byMode: Record<string, T[]> = {};
  for (const q of allQuestions) {
    if (!byMode[q.mode]) {
      byMode[q.mode] = [];
    }
    byMode[q.mode].push(q);
  }

  const orderedModes = Object.keys(byMode).sort();
  const picked: T[] = [];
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
 * Filters questions by optional difficulty level (`all` returns every item).
 */
export function filterQuestionsByLevel<T extends BaseQuizQuestion>(
  questions: T[],
  level: QuizLevelFilter = 'all',
): T[] {
  if (level === 'all') {
    return questions;
  }
  return questions.filter((q) => (q.level ?? 'beginner') === level);
}

/**
 * Filters and returns questions for the requested quiz mode and optional difficulty level.
 */
export function getQuestionsForMode<T extends BaseQuizQuestion>(
  allQuestions: T[],
  mode: QuizMode,
  dateKey: string = getLocalDateKey(),
  level: QuizLevelFilter = 'all',
): T[] {
  const levelPool = filterQuestionsByLevel(allQuestions, level);
  if (mode === 'daily') {
    return selectDailyQuestions(levelPool, dateKey, 6);
  }
  return levelPool.filter((q) => q.mode === mode);
}

/**
 * Evaluates a user's selected answers against a question set.
 */
export function evaluateQuizAnswers<T extends BaseQuizQuestion>(
  questions: T[],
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

export const OFFICIAL_SITE_ORIGIN = 'https://bharat-quizverse.vercel.app';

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
    return `भारत क्विज़वर्स (${dateKey})\n${quizTitle}: ${summary.correctCount}/${summary.totalQuestions} (${summary.percentage}%)\nक्या आप मेरे पॉइंट्स और उपलब्धि को पीछे छोड़ सकते हैं?\n${OFFICIAL_SITE_ORIGIN}`;
  }
  return `Bharat QuizVerse (${dateKey})\n${quizTitle}: ${summary.correctCount}/${summary.totalQuestions} (${summary.percentage}%)\nCan you beat my points & achievement?\n${OFFICIAL_SITE_ORIGIN}`;
}

export type ShareSnippetStyle = 'compact' | 'detailed';

export interface ShareSnippetOptions {
  quizTitle: string;
  summary: QuizScoreSummary;
  lang: Lang;
  dateKey: string;
  style?: ShareSnippetStyle;
  questionOutcomes?: boolean[];
  streakDays?: number;
  unlockedBadgeTitle?: string;
  shareUrl?: string;
}

function buildOutcomeRow(summary: QuizScoreSummary, questionOutcomes?: boolean[]): string {
  if (questionOutcomes && questionOutcomes.length > 0 && questionOutcomes.length <= 12) {
    return questionOutcomes.map((ok) => (ok ? '🟩' : '🟥')).join('');
  }
  const slots = 10;
  const filled = Math.max(0, Math.min(slots, Math.round((summary.percentage / 100) * slots)));
  return `${'🟩'.repeat(filled)}${'⬜'.repeat(slots - filled)}`;
}

/**
 * Formats a neat, ready-to-share text snippet containing the quiz title,
 * score, visual result row, optional streak/badge details, and link.
 */
export function buildShareSnippet({
  quizTitle,
  summary,
  lang,
  dateKey,
  style = 'detailed',
  questionOutcomes,
  streakDays,
  unlockedBadgeTitle,
  shareUrl,
}: ShareSnippetOptions): string {
  const bandLabel =
    lang === 'hi'
      ? summary.band === 'master'
        ? 'मास्टर'
        : summary.band === 'explorer'
          ? 'अन्वेषक'
          : 'शिक्षार्थी'
      : summary.band === 'master'
        ? 'Master'
        : summary.band === 'explorer'
          ? 'Explorer'
          : 'Learner';

  if (style === 'compact') {
    const scoreLine =
      lang === 'hi'
        ? `🏆 मैंने भारत क्विज़वर्स के "${quizTitle}" में ${summary.correctCount}/${summary.totalQuestions} (${summary.percentage}%) स्कोर किया — क्या आप मेरे पॉइंट्स तोड़ सकते हैं?`
        : `🏆 I scored ${summary.correctCount}/${summary.totalQuestions} (${summary.percentage}%) on "${quizTitle}" in Bharat QuizVerse — beat my points!`;
    const row = buildOutcomeRow(summary, questionOutcomes);
    return shareUrl ? `${scoreLine}\n${row}\n${shareUrl}` : `${scoreLine}\n${row}`;
  }

  const lines: string[] = [];
  if (lang === 'hi') {
    lines.push(`🏆 भारत क्विज़वर्स · ${dateKey}`);
    lines.push(`🎯 क्विज़: ${quizTitle}`);
    lines.push(
      `📊 स्कोर: ${summary.correctCount}/${summary.totalQuestions} (${summary.percentage}%) · ${bandLabel}`,
    );
    lines.push(buildOutcomeRow(summary, questionOutcomes));
    if (streakDays && streakDays > 0) {
      lines.push(`🔥 स्ट्रीक: ${streakDays} दिन`);
    }
    if (unlockedBadgeTitle) {
      lines.push(`🏅 पदक: ${unlockedBadgeTitle}`);
    }
    lines.push('');
    lines.push(
      unlockedBadgeTitle
        ? 'क्या आप मेरे पॉइंट्स और उपलब्धि को पीछे छोड़ सकते हैं?'
        : 'क्या आप मेरे पॉइंट्स को पीछे छोड़ सकते हैं?',
    );
  } else {
    lines.push(`🏆 Bharat QuizVerse · ${dateKey}`);
    lines.push(`🎯 Quiz: ${quizTitle}`);
    lines.push(
      `📊 Score: ${summary.correctCount}/${summary.totalQuestions} (${summary.percentage}%) · ${bandLabel}`,
    );
    lines.push(buildOutcomeRow(summary, questionOutcomes));
    if (streakDays && streakDays > 0) {
      lines.push(`🔥 Streak: ${streakDays} ${streakDays === 1 ? 'day' : 'days'}`);
    }
    if (unlockedBadgeTitle) {
      lines.push(`🏅 Badge: ${unlockedBadgeTitle}`);
    }
    lines.push('');
    lines.push(
      unlockedBadgeTitle
        ? 'Can you beat my points & achievement?'
        : 'Can you beat my points?',
    );
  }

  if (shareUrl) {
    lines.push(shareUrl);
  }

  return lines.join('\n');
}

/**
 * Copies text to the clipboard using the async Clipboard API with a legacy
 * textarea fallback for iframes or non-secure contexts.
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy fallback
    }
  }

  if (typeof document === 'undefined') {
    return false;
  }

  let textarea: HTMLTextAreaElement | null = null;
  try {
    textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    if (textarea && textarea.parentNode) {
      textarea.parentNode.removeChild(textarea);
    }
  }
}

export type StepStatus = 'correct' | 'incorrect' | 'current' | 'upcoming';

export interface QuizSessionStep {
  questionId: string;
  stepNumber: number;
  status: StepStatus;
}

export interface QuizSessionProgress {
  totalQuestions: number;
  currentStep: number;
  answeredCount: number;
  remainingCount: number;
  progressPercentage: number;
  isCompleted: boolean;
  steps: QuizSessionStep[];
}

/**
 * Computes step-by-step progress and remaining question count for the active quiz session.
 */
export function getQuizSessionProgress<T extends BaseQuizQuestion>(
  questions: T[],
  currentIndex: number,
  selectedAnswers: Record<string, number>,
  isCompleted: boolean,
): QuizSessionProgress {
  const totalQuestions = questions.length;
  if (totalQuestions === 0) {
    return {
      totalQuestions: 0,
      currentStep: 0,
      answeredCount: 0,
      remainingCount: 0,
      progressPercentage: 0,
      isCompleted,
      steps: [],
    };
  }

  let answeredCount = 0;
  const steps: QuizSessionStep[] = questions.map((q, idx) => {
    const chosen = selectedAnswers[q.id];
    const hasAnswered = chosen !== undefined;
    if (hasAnswered) {
      answeredCount += 1;
    }

    let status: StepStatus;
    if (hasAnswered) {
      status = chosen === q.correctIndex ? 'correct' : 'incorrect';
    } else if (!isCompleted && idx === currentIndex) {
      status = 'current';
    } else {
      status = 'upcoming';
    }

    return {
      questionId: q.id,
      stepNumber: idx + 1,
      status,
    };
  });

  const remainingCount = isCompleted ? 0 : Math.max(0, totalQuestions - answeredCount);
  const progressPercentage = isCompleted
    ? 100
    : Math.round((answeredCount / totalQuestions) * 100);

  return {
    totalQuestions,
    currentStep: Math.min(currentIndex + 1, totalQuestions),
    answeredCount,
    remainingCount,
    progressPercentage,
    isCompleted,
    steps,
  };
}
