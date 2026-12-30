import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  MinusCircle,
  Sparkles,
  Clock,
  RotateCcw,
  ArrowLeft,
  Star,
  AlertTriangle,
  Languages,
} from 'lucide-react';
import type { EvaluatedStatus, ExamPaper, Question, QuestionResponse } from '../types/exam';
import { OPTION_E_DEFAULT_LABEL, OPTION_LETTERS } from '../constants/exams';
import { evaluateExam, formatDurationSeconds } from '../utils/scoring';
import { formatBilingualText, type LanguageMode } from '../utils/bilingual';
import { RichText } from './RichText';
import { MatchTableView } from './MatchTableView';

interface ResultScreenProps {
  paper: ExamPaper;
  responses: Record<string, QuestionResponse>;
  timeTakenSeconds: number;
  bookmarkedQuestionIds?: Set<string>;
  onToggleBookmark?: (question: Question) => void;
  onRetake: () => void;
  onBackHome: () => void;
}

type ReviewFilter = 'all' | EvaluatedStatus;

export const ResultScreen: React.FC<ResultScreenProps> = ({
  paper,
  responses,
  timeTakenSeconds,
  bookmarkedQuestionIds,
  onToggleBookmark,
  onRetake,
  onBackHome,
}) => {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [langMode, setLangMode] = useState<LanguageMode>('both');

  const result = useMemo(
    () => evaluateExam(paper, responses, timeTakenSeconds),
    [paper, responses, timeTakenSeconds]
  );

  const filteredDetails = useMemo(() => {
    if (filter === 'all') return result.details;
    return result.details.filter((d) => d.status === filter);
  }, [result.details, filter]);

  const total = Math.max(1, result.totalQuestions);
  const pct = (count: number) => `${(count / total) * 100}%`;

  const filterTabs: Array<{ id: ReviewFilter; label: string; count: number }> = [
    { id: 'all', label: 'All', count: result.totalQuestions },
    { id: 'correct', label: 'Correct', count: result.correctCount },
    { id: 'wrong', label: 'Wrong', count: result.wrongCount },
    ...(paper.hasOptionE || result.optionECount > 0
      ? [{ id: 'option_e' as const, label: 'Option E', count: result.optionECount }]
      : []),
    { id: 'skipped', label: 'Skipped', count: result.skippedCount },
    ...(result.deletedCount > 0
      ? [{ id: 'deleted' as const, label: 'Deleted (*)', count: result.deletedCount }]
      : []),
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Papers
        </button>

        <button
          type="button"
          onClick={onRetake}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-4 w-4" />
          Retake Test
        </button>
      </div>

      {/* Header & Summary Cards */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded bg-blue-50 px-2.5 py-1 text-blue-700">{paper.board}</span>
          <span className="rounded bg-slate-100 px-2.5 py-1 text-slate-700">{paper.examName}</span>
        </div>
        <h1 className="mt-2.5 text-xl font-bold text-slate-900 sm:text-2xl">{paper.title}</h1>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-800">
              <Award className="h-4 w-4" />
              Total Score
            </div>
            <div className="mt-1.5 font-mono-score text-2xl font-extrabold text-blue-950">
              {result.totalScore.toFixed(2)}{' '}
              <span className="text-sm font-semibold text-blue-700">
                / {result.maxMarks.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="h-4 w-4" />
              Accuracy
            </div>
            <div className="mt-1.5 font-mono-score text-2xl font-extrabold text-emerald-950">
              {result.accuracyPercent.toFixed(1)}%
            </div>
            <div className="mt-0.5 text-xs text-emerald-700">
              {result.correctCount} / {result.attemptedCount} attempted
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <Clock className="h-4 w-4 text-blue-600" />
              Time Taken
            </div>
            <div className="mt-1.5 font-mono-score text-2xl font-extrabold text-slate-900">
              {formatDurationSeconds(result.timeTakenSeconds)}
            </div>
            <div className="mt-0.5 text-xs text-slate-500">
              of {paper.durationMinutes} min allotted
            </div>
          </div>

          <div className="rounded-xl border border-violet-200 bg-violet-50/60 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-violet-800">
              <Sparkles className="h-4 w-4" />
              Deductions &amp; Bonus
            </div>
            <div className="mt-1.5 font-mono-score text-lg font-bold text-slate-900">
              <span className="text-rose-700">-{result.negativeDeducted.toFixed(2)}</span>
              {' / '}
              <span className="text-violet-700">+{result.bonusMarks.toFixed(2)}</span>
            </div>
            <div className="mt-0.5 text-xs text-slate-600">
              {result.deletedCount} deleted (*) questions
            </div>
          </div>
        </div>

        {/* Breakdown Pills */}
        <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-semibold">
          <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-emerald-800">
            Right: <span className="font-mono-score">{result.correctCount}</span>
          </span>
          <span className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-rose-800">
            Wrong: <span className="font-mono-score">{result.wrongCount}</span>
          </span>
          {(paper.hasOptionE || result.optionECount > 0) && (
            <span className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-amber-800">
              Option E (0 Penalty): <span className="font-mono-score">{result.optionECount}</span>
            </span>
          )}
          <span className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-slate-700">
            Unattempted: <span className="font-mono-score">{result.skippedCount}</span>
          </span>
          {paper.hasOptionE && (
            <span
              className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 ${
                result.skippedCount > Math.floor(result.totalQuestions * 0.1)
                  ? 'border-rose-300 bg-rose-50 text-rose-800'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-800'
              }`}
            >
              {result.skippedCount > Math.floor(result.totalQuestions * 0.1) ? (
                <>
                  <AlertTriangle className="h-3.5 w-3.5" />
                  10% Rule Violated ({result.skippedCount}/{result.totalQuestions} empty)
                </>
              ) : (
                <>
                  <ShieldCheck className="h-3.5 w-3.5" />
                  10% Rule Passed ({result.skippedCount} empty)
                </>
              )}
            </span>
          )}
        </div>

        {/* Proportional Distribution Bar */}
        <div className="mt-5">
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200">
            {result.correctCount > 0 && (
              <div
                style={{ width: pct(result.correctCount) }}
                className="bg-emerald-600"
                title={`Correct: ${result.correctCount}`}
              />
            )}
            {result.wrongCount > 0 && (
              <div
                style={{ width: pct(result.wrongCount) }}
                className="bg-rose-500"
                title={`Wrong: ${result.wrongCount}`}
              />
            )}
            {result.optionECount > 0 && (
              <div
                style={{ width: pct(result.optionECount) }}
                className="bg-amber-500"
                title={`Option E: ${result.optionECount}`}
              />
            )}
            {result.deletedCount > 0 && (
              <div
                style={{ width: pct(result.deletedCount) }}
                className="bg-violet-500"
                title={`Deleted (*): ${result.deletedCount}`}
              />
            )}
          </div>
        </div>
      </section>

      {/* Filterable Solution Review */}
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-xl font-bold text-slate-900">Detailed Solution Review</h2>
            <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5">
              <Languages className="mx-1.5 h-3.5 w-3.5 text-slate-500" />
              {(
                [
                  { id: 'both', label: 'Both' },
                  { id: 'hi', label: 'हिंदी' },
                  { id: 'en', label: 'EN' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setLangMode(m.id)}
                  className={`rounded-md px-2 py-1 text-[11px] font-semibold ${
                    langMode === m.id
                      ? 'bg-blue-700 text-white'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  filter === tab.id
                    ? 'bg-blue-700 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>
        </div>

        {filteredDetails.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
            No questions match the selected filter.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredDetails.map(({ question, index, selectedIndex, status, marksAwarded }) => (
              <article
                key={question.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-slate-900 px-2 py-0.5 font-mono-score text-xs font-bold text-white">
                      Q.{index + 1}
                    </span>
                    {question.subject && (
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                        {question.subject}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {status === 'correct' && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Correct (+{marksAwarded.toFixed(2)})
                      </span>
                    )}
                    {status === 'wrong' && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700">
                        <XCircle className="h-3.5 w-3.5" />
                        Wrong ({marksAwarded.toFixed(2)})
                      </span>
                    )}
                    {status === 'option_e' && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Option E (0.00)
                      </span>
                    )}
                    {status === 'skipped' && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                        <MinusCircle className="h-3.5 w-3.5" />
                        Skipped (0.00)
                      </span>
                    )}
                    {status === 'deleted' && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-800">
                        <Sparkles className="h-3.5 w-3.5" />
                        Deleted (*) (+{marksAwarded.toFixed(2)})
                      </span>
                    )}
                    {onToggleBookmark && (
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(question)}
                        className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-semibold ${
                          bookmarkedQuestionIds?.has(question.id)
                            ? 'border-amber-300 bg-amber-50 text-amber-800'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <Star
                          className={`h-3.5 w-3.5 ${
                            bookmarkedQuestionIds?.has(question.id)
                              ? 'fill-amber-500 text-amber-500'
                              : ''
                          }`}
                        />
                        {bookmarkedQuestionIds?.has(question.id) ? 'Saved' : 'Save'}
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-4 text-[15px] leading-relaxed text-slate-900">
                  <RichText text={formatBilingualText(question.questionText, langMode)} />
                </div>

                {question.matchTable && <MatchTableView table={question.matchTable} />}

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {question.options.slice(0, 4).map((opt, optIdx) => {
                    const isOfficial = !question.isDeleted && question.correctIndex === optIdx;
                    const isUserChoice = selectedIndex === optIdx;

                    let cardCls = 'border-slate-200 bg-slate-50/50 text-slate-700';
                    if (isOfficial) {
                      cardCls = 'border-emerald-400 bg-emerald-50 text-emerald-950 font-medium';
                    } else if (isUserChoice && !isOfficial) {
                      cardCls = 'border-rose-400 bg-rose-50 text-rose-950';
                    }

                    return (
                      <div
                        key={optIdx}
                        className={`flex items-start gap-2.5 rounded-xl border p-3 text-sm ${cardCls}`}
                      >
                        <span className="font-mono-score font-bold">
                          {OPTION_LETTERS[optIdx]}.
                        </span>
                        <div className="flex-1">
                          <RichText text={formatBilingualText(opt, langMode)} />
                          {isOfficial && (
                            <span className="ml-2 inline-block rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                              Official Key
                            </span>
                          )}
                          {isUserChoice && !isOfficial && (
                            <span className="ml-2 inline-block rounded bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                              Your Choice
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {selectedIndex === 4 && (
                    <div className="sm:col-span-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
                      <strong className="font-mono-score">E.</strong>{' '}
                      {paper.optionELabel || OPTION_E_DEFAULT_LABEL}{' '}
                      <span className="ml-2 rounded bg-amber-600 px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                        Your Choice (0 Penalty)
                      </span>
                    </div>
                  )}
                </div>

                {question.explanation && (
                  <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/50 p-3.5 text-sm text-slate-800">
                    <span className="font-bold text-blue-900">Explanation: </span>
                    <RichText text={question.explanation} />
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
