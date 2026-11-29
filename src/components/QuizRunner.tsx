import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  RotateCcw,
  Share2,
  XCircle,
} from 'lucide-react';
import { KNOWLEDGE_ARTICLES } from '../data/articles';
import { QUIZ_MODES, QUIZ_QUESTIONS } from '../data/quizzes';
import { UI_COPY, t } from '../data/translations';
import type { Lang, QuizMode } from '../types/bharat';
import {
  buildShareSummary,
  evaluateQuizAnswers,
  getLocalDateKey,
  getQuestionsForMode,
} from '../utils/quizEngine';
import { buildPath } from '../utils/routing';
import { HeritageVisual } from './HeritageVisual';

interface QuizRunnerProps {
  mode: QuizMode;
  lang: Lang;
  onNavigate: (path: string) => void;
  onDailyCompleted?: (scoreText: string) => void;
}

const OPTION_LETTERS_EN = ['A', 'B', 'C', 'D'];
const OPTION_LETTERS_HI = ['अ', 'ब', 'स', 'द'];

export function QuizRunner({ mode, lang, onNavigate, onDailyCompleted }: QuizRunnerProps) {
  const dateKey = useMemo(() => getLocalDateKey(), []);
  const modeMeta = useMemo(() => QUIZ_MODES.find((m) => m.id === mode)!, [mode]);
  const questions = useMemo(() => getQuestionsForMode(QUIZ_QUESTIONS, mode, dateKey), [mode, dateKey]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  const currentQuestion = questions[currentIndex];
  const selectedOption = currentQuestion ? selectedAnswers[currentQuestion.id] : undefined;
  const hasAnswered = selectedOption !== undefined;

  const summary = useMemo(
    () => evaluateQuizAnswers(questions, selectedAnswers),
    [questions, selectedAnswers],
  );

  const runningCorrectCount = useMemo(() => {
    let count = 0;
    for (const q of questions) {
      if (selectedAnswers[q.id] === q.correctIndex) {
        count += 1;
      }
    }
    return count;
  }, [questions, selectedAnswers]);

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion || hasAnswered) {
      return;
    }
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowResults(true);
      if (mode === 'daily') {
        const finalSummary = evaluateQuizAnswers(questions, selectedAnswers);
        try {
          localStorage.setItem(
            `bharat_daily_${dateKey}`,
            JSON.stringify({
              correct: finalSummary.correctCount,
              total: finalSummary.totalQuestions,
              percentage: finalSummary.percentage,
            }),
          );
        } catch {
          // Ignore storage unavailability
        }
        onDailyCompleted?.(`${finalSummary.correctCount}/${finalSummary.totalQuestions}`);
      }
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedAnswers({});
    setShowResults(false);
    setShareCopied(false);
  };

  const handleShare = async () => {
    const shareText = buildShareSummary(t(modeMeta.title, lang), summary, lang, dateKey);
    if (navigator.share) {
      try {
        await navigator.share({
          title: t(modeMeta.title, lang),
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch {
        // Fall through to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2600);
    } catch {
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2600);
    }
  };

  if (questions.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-[#FAFAF8] p-8 text-center">
        <p className="text-base font-medium text-[#0F2347]">
          {t(UI_COPY.quiz.notFoundTitle, lang)}
        </p>
      </div>
    );
  }

  if (showResults) {
    const bandMessage = UI_COPY.quiz.bandMessages[summary.band];
    const relatedArticles = Array.from(
      new Set(questions.map((q) => q.relatedArticleSlug).filter(Boolean) as string[]),
    )
      .map((slug) => KNOWLEDGE_ARTICLES.find((a) => a.slug === slug))
      .filter((a): a is NonNullable<typeof a> => Boolean(a))
      .slice(0, 2);

    return (
      <section
        aria-label={t(UI_COPY.quiz.resultsTitle, lang)}
        className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10"
      >
        <div className="flex flex-col items-start justify-between gap-6 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#D96B12]">
              {t(modeMeta.title, lang)}
            </p>
            <h2
              className="mt-1 text-2xl font-bold text-[#0F2347] sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(UI_COPY.quiz.resultsTitle, lang)}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{t(bandMessage, lang)}</p>
          </div>
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#D96B12]">
            <Award className="h-7 w-7" aria-hidden="true" />
          </div>
        </div>

        {/* Score Metrics Row */}
        <div className="mt-6 grid grid-cols-2 divide-y divide-slate-200 overflow-hidden rounded-xl bg-[#FAFAF8] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="p-4 sm:p-5">
            <div className="text-xs text-slate-500">{t(UI_COPY.quiz.scoreLabel, lang)}</div>
            <div className="mt-1 text-2xl font-bold text-[#0F2347] tabular-nums">
              {summary.correctCount} / {summary.totalQuestions}
            </div>
          </div>
          <div className="p-4 sm:p-5">
            <div className="text-xs text-slate-500">{t(UI_COPY.quiz.accuracyLabel, lang)}</div>
            <div className="mt-1 text-2xl font-bold text-[#D96B12] tabular-nums">
              {summary.percentage}%
            </div>
          </div>
          <div className="col-span-2 p-4 sm:col-span-1 sm:p-5">
            <div className="text-xs text-slate-500">{lang === 'hi' ? 'तिथि' : 'Challenge Date'}</div>
            <div className="mt-1 text-lg font-semibold text-[#0F2347] tabular-nums">{dateKey}</div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F2347] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#173363]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{t(UI_COPY.quiz.playAgain, lang)}</span>
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D96B12] bg-[#FFF7ED] px-5 py-2.5 text-sm font-semibold text-[#B85408] transition-colors hover:bg-[#D96B12] hover:text-white"
          >
            {shareCopied ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Share2 className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {shareCopied ? t(UI_COPY.quiz.copiedMessage, lang) : t(UI_COPY.quiz.shareResult, lang)}
            </span>
          </button>
          <a
            href={buildPath('/quiz', lang)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(buildPath('/quiz', lang));
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <span>{t(UI_COPY.quiz.allQuizzes, lang)}</span>
          </a>
        </div>

        {/* Related Knowledge Guides */}
        {relatedArticles.length > 0 ? (
          <div className="mt-8 border-t border-slate-200 pt-6">
            <h3 className="text-sm font-semibold text-[#0F2347]">
              {t(UI_COPY.quiz.relatedGuide, lang)}
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {relatedArticles.map((article) => {
                const path = buildPath(`/knowledge/${article.slug}`, lang);
                return (
                  <a
                    key={article.slug}
                    href={path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(path);
                    }}
                    className="group flex items-start gap-3 rounded-xl border border-slate-200 p-4 transition-colors hover:border-[#D96B12]"
                  >
                    <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B12]" aria-hidden="true" />
                    <div>
                      <div className="text-xs text-slate-500">{t(article.categoryLabel, lang)}</div>
                      <div className="mt-0.5 text-sm font-semibold text-[#0F2347] group-hover:text-[#D96B12]">
                        {t(article.title, lang)}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        ) : null}
      </section>
    );
  }

  const options = currentQuestion.options[lang];
  const letters = lang === 'hi' ? OPTION_LETTERS_HI : OPTION_LETTERS_EN;
  const progressPercent = Math.round(((currentIndex + 1) / questions.length) * 100);
  const isCorrect = hasAnswered && selectedOption === currentQuestion.correctIndex;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
      {/* Progress & Score Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="text-sm font-semibold text-[#0F2347] tabular-nums">
          {t(UI_COPY.quiz.questionLabel, lang)} {currentIndex + 1} {t(UI_COPY.quiz.ofLabel, lang)}{' '}
          {questions.length}
        </div>
        <div className="flex items-center gap-4 text-sm font-medium text-slate-600 tabular-nums">
          {currentQuestion.metaLabel ? <span>{t(currentQuestion.metaLabel, lang)}</span> : null}
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span className="font-semibold text-[#0F2347]">
            {t(UI_COPY.quiz.scoreLabel, lang)}: {runningCorrectCount}/{questions.length}
          </span>
        </div>
      </div>

      <div
        role="progressbar"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100"
      >
        <div
          className="h-full bg-[#D96B12] transition-all duration-200"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Question Stage */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <HeritageVisual
            image={currentQuestion.image}
            alt={
              currentQuestion.imageAlt
                ? t(currentQuestion.imageAlt, lang)
                : t(currentQuestion.prompt, lang)
            }
            motif={currentQuestion.motif}
            caption={
              currentQuestion.metaLabel ? t(currentQuestion.metaLabel, lang) : undefined
            }
            className="rounded-xl border border-slate-200"
          />
        </div>

        <div className="lg:col-span-7">
          {currentQuestion.clue ? (
            <div className="mb-4 rounded-xl border border-amber-200/80 bg-[#FFF7ED] p-4 text-sm leading-relaxed text-[#7C2D12]">
              <span className="font-semibold text-[#B85408]">
                {t(UI_COPY.quiz.clueLabel, lang)}:{' '}
              </span>
              {t(currentQuestion.clue, lang)}
            </div>
          ) : null}

          <h2
            className="text-xl font-bold leading-snug text-[#0F2347] sm:text-2xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t(currentQuestion.prompt, lang)}
          </h2>

          {/* Four Options */}
          <div className="mt-5 grid gap-3">
            {options.map((optionText, idx) => {
              const isSelected = selectedOption === idx;
              const isOptionCorrect = idx === currentQuestion.correctIndex;

              let buttonStyle =
                'border-slate-200 bg-white text-[#0F2347] hover:border-[#0F2347] hover:bg-slate-50';

              if (hasAnswered) {
                if (isOptionCorrect) {
                  buttonStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950';
                } else if (isSelected && !isOptionCorrect) {
                  buttonStyle = 'border-red-600 bg-red-50 text-red-950';
                } else {
                  buttonStyle = 'border-slate-200 bg-slate-50/70 text-slate-500';
                }
              }

              return (
                <button
                  key={`${currentQuestion.id}-opt-${idx}`}
                  type="button"
                  disabled={hasAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B12] ${buttonStyle}`}
                >
                  <span className="flex items-center gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-current/20 text-xs font-bold">
                      {letters[idx]}
                    </span>
                    <span>{optionText}</span>
                  </span>
                  {hasAnswered && isOptionCorrect ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                  ) : null}
                  {hasAnswered && isSelected && !isOptionCorrect ? (
                    <XCircle className="h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Instant Feedback & Explanation */}
          {hasAnswered ? (
            <div
              role="status"
              aria-live="polite"
              className={`mt-5 rounded-xl border p-4 sm:p-5 ${
                isCorrect
                  ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                  : 'border-red-200 bg-red-50/70 text-red-950'
              }`}
            >
              <div className="flex items-center gap-2 text-sm font-bold">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span>{t(UI_COPY.quiz.correctLabel, lang)}</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 text-red-700" aria-hidden="true" />
                    <span>{t(UI_COPY.quiz.incorrectLabel, lang)}</span>
                  </>
                )}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-800">
                {t(currentQuestion.explanation, lang)}
              </p>
              {currentQuestion.factHighlight ? (
                <p className="mt-2 text-xs font-semibold text-[#0F2347]">
                  {t(currentQuestion.factHighlight, lang)}
                </p>
              ) : null}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                {currentQuestion.relatedArticleSlug ? (
                  <a
                    href={buildPath(`/knowledge/${currentQuestion.relatedArticleSlug}`, lang)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(
                        buildPath(`/knowledge/${currentQuestion.relatedArticleSlug}`, lang),
                      );
                    }}
                    className="text-xs font-semibold text-[#0F2347] underline hover:text-[#D96B12]"
                  >
                    {t(UI_COPY.quiz.relatedGuide, lang)}
                  </a>
                ) : (
                  <span />
                )}

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F2347] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#173363]"
                >
                  <span>
                    {currentIndex + 1 < questions.length
                      ? t(UI_COPY.quiz.nextQuestion, lang)
                      : t(UI_COPY.quiz.seeResults, lang)}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
