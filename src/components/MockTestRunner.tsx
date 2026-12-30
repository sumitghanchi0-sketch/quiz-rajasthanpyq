import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Eraser,
  Send,
  Grid,
  X,
  AlertTriangle,
  ShieldCheck,
  Star,
  Languages,
} from 'lucide-react';
import type { ExamPaper, PaletteStatus, Question, QuestionResponse } from '../types/exam';
import { OPTION_E_DEFAULT_LABEL, OPTION_LETTERS } from '../constants/exams';
import { formatDurationSeconds, getPaletteStatus } from '../utils/scoring';
import { formatBilingualText, type LanguageMode } from '../utils/bilingual';
import { RichText } from './RichText';
import { MatchTableView } from './MatchTableView';

interface MockTestRunnerProps {
  paper: ExamPaper;
  bookmarkedQuestionIds?: Set<string>;
  onToggleBookmark?: (question: Question) => void;
  onSubmit: (responses: Record<string, QuestionResponse>, timeTakenSeconds: number) => void;
  onExit: () => void;
}

const PALETTE_STYLE: Record<PaletteStatus, string> = {
  not_visited: 'border-slate-300 bg-white text-slate-600 hover:bg-slate-100',
  not_answered: 'border-rose-300 bg-rose-50 text-rose-700',
  answered: 'border-emerald-600 bg-emerald-600 text-white',
  option_e: 'border-amber-500 bg-amber-500 text-white',
  marked: 'border-violet-600 bg-violet-600 text-white',
  answered_marked: 'border-violet-700 bg-violet-700 text-white ring-2 ring-emerald-400',
};

export const MockTestRunner: React.FC<MockTestRunnerProps> = ({
  paper,
  bookmarkedQuestionIds,
  onToggleBookmark,
  onSubmit,
  onExit,
}) => {
  const totalDurationSeconds = Math.max(60, paper.durationMinutes * 60);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(totalDurationSeconds);
  const [langMode, setLangMode] = useState<LanguageMode>('both');
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);

  const [responses, setResponses] = useState<Record<string, QuestionResponse>>(() => {
    const initial: Record<string, QuestionResponse> = {};
    paper.questions.forEach((q, idx) => {
      initial[q.id] = {
        selectedIndex: null,
        markedForReview: false,
        visited: idx === 0,
      };
    });
    return initial;
  });

  const submittedRef = useRef(false);
  const responsesRef = useRef(responses);
  responsesRef.current = responses;

  const secondsLeftRef = useRef(secondsLeft);
  secondsLeftRef.current = secondsLeft;

  // Countdown timer with auto-submit at 00:00
  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          if (!submittedRef.current) {
            submittedRef.current = true;
            onSubmit(responsesRef.current, totalDurationSeconds);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [onSubmit, totalDurationSeconds]);

  const currentQuestion = paper.questions[currentIndex];
  const currentResp = responses[currentQuestion?.id] ?? {
    selectedIndex: null,
    markedForReview: false,
    visited: true,
  };

  const goToQuestion = (targetIndex: number) => {
    if (targetIndex < 0 || targetIndex >= paper.questions.length) return;
    const targetQ = paper.questions[targetIndex];
    setResponses((prev) => ({
      ...prev,
      [targetQ.id]: {
        ...(prev[targetQ.id] ?? { selectedIndex: null, markedForReview: false }),
        visited: true,
      },
    }));
    setCurrentIndex(targetIndex);
    setMobilePaletteOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectOption = (optionIdx: number) => {
    if (!currentQuestion) return;
    setResponses((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        ...(prev[currentQuestion.id] ?? { markedForReview: false, visited: true }),
        selectedIndex: optionIdx,
        visited: true,
      },
    }));
  };

  const clearResponse = () => {
    if (!currentQuestion) return;
    setResponses((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        ...(prev[currentQuestion.id] ?? { markedForReview: false, visited: true }),
        selectedIndex: null,
        visited: true,
      },
    }));
  };

  const handleSaveAndNext = () => {
    if (currentIndex < paper.questions.length - 1) {
      goToQuestion(currentIndex + 1);
    } else {
      setConfirmSubmitOpen(true);
    }
  };

  const handleMarkAndNext = () => {
    if (!currentQuestion) return;
    setResponses((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        ...(prev[currentQuestion.id] ?? { selectedIndex: null, visited: true }),
        markedForReview: true,
        visited: true,
      },
    }));
    if (currentIndex < paper.questions.length - 1) {
      goToQuestion(currentIndex + 1);
    }
  };

  const counts = useMemo(() => {
    const c = {
      answered: 0,
      not_answered: 0,
      option_e: 0,
      marked: 0,
      answered_marked: 0,
      not_visited: 0,
    };
    paper.questions.forEach((q) => {
      const st = getPaletteStatus(responses[q.id]);
      c[st]++;
    });
    return c;
  }, [paper.questions, responses]);

  const isCriticalTime = secondsLeft <= 60;
  const isLowTime = secondsLeft > 60 && secondsLeft <= 300;

  const finalizeSubmit = () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const taken = totalDurationSeconds - secondsLeftRef.current;
    onSubmit(responsesRef.current, taken);
  };

  if (!currentQuestion) {
    return null;
  }

  const PaletteBody = (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-900">Question Palette</h3>
        <span className="font-mono-score text-xs font-semibold text-slate-500">
          {currentIndex + 1}/{paper.questions.length}
        </span>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {paper.questions.map((q, idx) => {
          const status = getPaletteStatus(responses[q.id]);
          const isCurrent = idx === currentIndex;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => goToQuestion(idx)}
              className={`flex h-9 items-center justify-center rounded-lg border font-mono-score text-xs font-bold transition-all ${
                PALETTE_STYLE[status]
              } ${isCurrent ? 'ring-2 ring-blue-600 ring-offset-1' : ''}`}
              aria-label={`Question ${idx + 1}`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-2 border-t border-slate-200 pt-3 text-[11px] text-slate-600">
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-emerald-600" />
          Answered ({counts.answered + counts.answered_marked})
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded border border-rose-300 bg-rose-50" />
          Not Answered ({counts.not_answered})
        </div>
        {paper.hasOptionE && (
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-amber-500" />
            Option E ({counts.option_e})
          </div>
        )}
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-violet-600" />
          Marked ({counts.marked + counts.answered_marked})
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded border border-slate-300 bg-white" />
          Not Visited ({counts.not_visited})
        </div>
      </div>

      <button
        type="button"
        onClick={() => setConfirmSubmitOpen(true)}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
      >
        <Send className="h-4 w-4" />
        Submit Test
      </button>
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 pb-20 lg:pb-8">
      {/* Exam Runner Sub-Header */}
      <div className="sticky top-16 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="rounded bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-700">
                {paper.board}
              </span>
              <h1 className="truncate text-sm font-bold text-slate-900 sm:text-base">
                {paper.title}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Bilingual Language Switcher */}
            <div
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5"
              role="group"
              aria-label="Language mode"
            >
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
                  className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                    langMode === m.id
                      ? 'bg-blue-700 text-white'
                      : 'text-slate-600 hover:bg-white'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono-score text-sm font-bold ${
                isCriticalTime
                  ? 'animate-pulse border-rose-300 bg-rose-50 text-rose-700'
                  : isLowTime
                    ? 'border-amber-300 bg-amber-50 text-amber-800'
                    : 'border-slate-200 bg-slate-100 text-slate-900'
              }`}
              aria-live="polite"
            >
              <Clock className="h-4 w-4" />
              {formatDurationSeconds(secondsLeft)}
            </div>

            <button
              type="button"
              onClick={() => setConfirmExitOpen(true)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Exit
            </button>

            <button
              type="button"
              onClick={() => setConfirmSubmitOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <Send className="h-3.5 w-3.5" />
              Submit
            </button>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 pt-6 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Question Area */}
        <div className="lg:col-span-8 xl:col-span-9">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            {/* Question Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg bg-blue-700 px-2.5 py-1 font-mono-score text-xs font-bold text-white">
                  Q.{currentIndex + 1}
                </span>
                {currentQuestion.subject && (
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                    {currentQuestion.subject}
                  </span>
                )}
                {currentQuestion.isDeleted && (
                  <span className="rounded-md bg-violet-100 px-2.5 py-1 text-xs font-semibold text-violet-800">
                    Marked Deleted (*) in Official Key
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3">
                {onToggleBookmark && (
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(currentQuestion)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                      bookmarkedQuestionIds?.has(currentQuestion.id)
                        ? 'border-amber-300 bg-amber-50 text-amber-800'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                    title="Save question for revision"
                  >
                    <Star
                      className={`h-3.5 w-3.5 ${
                        bookmarkedQuestionIds?.has(currentQuestion.id)
                          ? 'fill-amber-500 text-amber-500'
                          : ''
                      }`}
                    />
                    {bookmarkedQuestionIds?.has(currentQuestion.id) ? 'Saved' : 'Save'}
                  </button>
                )}
                <div className="font-mono-score text-xs text-slate-500">
                  +{paper.marking.positiveMarks} /{' '}
                  {paper.marking.negativeMarkingEnabled
                    ? `-${paper.marking.negativeMarks}`
                    : '0.00'}
                </div>
              </div>
            </div>

            {/* Stem & Match Table */}
            <div className="mt-5 text-base leading-relaxed text-slate-900 sm:text-[17px]">
              <RichText text={formatBilingualText(currentQuestion.questionText, langMode)} />
            </div>

            {currentQuestion.matchTable && (
              <MatchTableView table={currentQuestion.matchTable} />
            )}

            {/* Options A-D */}
            <div className="mt-6 space-y-3">
              {currentQuestion.options.slice(0, 4).map((opt, optIdx) => {
                const isSelected = currentResp.selectedIndex === optIdx;
                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => selectOption(optIdx)}
                    className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/80'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono-score text-xs font-bold ${
                        isSelected
                          ? 'border-blue-700 bg-blue-700 text-white'
                          : 'border-slate-300 bg-slate-50 text-slate-700'
                      }`}
                    >
                      {OPTION_LETTERS[optIdx]}
                    </span>
                    <span className="pt-0.5 text-sm leading-relaxed text-slate-800 sm:text-[15px]">
                      <RichText text={formatBilingualText(opt, langMode)} />
                    </span>
                  </button>
                );
              })}

              {/* Optional 5th Option (E) */}
              {paper.hasOptionE && (
                <button
                  type="button"
                  onClick={() => selectOption(4)}
                  className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all ${
                    currentResp.selectedIndex === 4
                      ? 'border-amber-600 bg-amber-500 text-white shadow-sm'
                      : 'border-amber-200 bg-amber-50/50 text-amber-950 hover:border-amber-300 hover:bg-amber-50'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono-score text-xs font-bold ${
                      currentResp.selectedIndex === 4
                        ? 'border-white bg-white text-amber-700'
                        : 'border-amber-300 bg-white text-amber-800'
                    }`}
                  >
                    E
                  </span>
                  <div className="flex flex-1 flex-col pt-0.5">
                    <span className="text-sm font-semibold sm:text-[15px]">
                      {paper.optionELabel || OPTION_E_DEFAULT_LABEL}
                    </span>
                    <span
                      className={`mt-0.5 flex items-center gap-1 text-xs ${
                        currentResp.selectedIndex === 4 ? 'text-amber-50' : 'text-amber-700'
                      }`}
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      0 Marks • Zero Negative Marking Penalty
                    </span>
                  </div>
                </button>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => goToQuestion(currentIndex - 1)}
                  disabled={currentIndex === 0}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 sm:text-sm"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>

                <button
                  type="button"
                  onClick={clearResponse}
                  disabled={currentResp.selectedIndex === null}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 sm:text-sm"
                >
                  <Eraser className="h-4 w-4" />
                  Clear Response
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleMarkAndNext}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-violet-300 bg-violet-50 px-3.5 py-2 text-xs font-semibold text-violet-800 hover:bg-violet-100 sm:text-sm"
                >
                  <Bookmark className="h-4 w-4" />
                  Mark for Review &amp; Next
                </button>

                <button
                  type="button"
                  onClick={handleSaveAndNext}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-blue-800 sm:text-sm"
                >
                  {currentIndex < paper.questions.length - 1 ? 'Save & Next' : 'Finish & Review'}
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Sticky Palette */}
        <aside className="hidden lg:col-span-4 lg:block xl:col-span-3">
          <div className="sticky top-36 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            {PaletteBody}
          </div>
        </aside>
      </div>

      {/* Mobile Bottom Palette Trigger */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between border-t border-slate-200 bg-white px-4 py-2.5 lg:hidden">
        <button
          type="button"
          onClick={() => setMobilePaletteOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800"
        >
          <Grid className="h-4 w-4 text-blue-700" />
          Palette ({currentIndex + 1}/{paper.questions.length})
        </button>

        <button
          type="button"
          onClick={() => setConfirmSubmitOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white"
        >
          <Send className="h-3.5 w-3.5" />
          Submit Test
        </button>
      </div>

      {/* Mobile Palette Drawer */}
      {mobilePaletteOpen && (
        <div className="fixed inset-0 z-50 flex items-end bg-slate-900/50 lg:hidden">
          <div className="max-h-[80vh] w-full overflow-y-auto rounded-t-2xl bg-white p-5">
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                onClick={() => setMobilePaletteOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                aria-label="Close palette"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {PaletteBody}
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {confirmSubmitOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <h2 className="text-lg font-bold text-slate-900">Submit Test?</h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Review your attempt summary before final submission:
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl bg-slate-50 p-3.5 text-xs">
              <div>
                Answered (A–D):{' '}
                <strong className="font-mono-score text-emerald-700">
                  {counts.answered + counts.answered_marked}
                </strong>
              </div>
              {paper.hasOptionE && (
                <div>
                  Option E:{' '}
                  <strong className="font-mono-score text-amber-700">{counts.option_e}</strong>
                </div>
              )}
              <div>
                Marked:{' '}
                <strong className="font-mono-score text-violet-700">
                  {counts.marked + counts.answered_marked}
                </strong>
              </div>
              <div>
                Unattempted:{' '}
                <strong className="font-mono-score text-slate-700">
                  {counts.not_answered + counts.not_visited}
                </strong>
              </div>
            </div>

            {paper.hasOptionE &&
              counts.not_answered + counts.not_visited >
                Math.floor(paper.questions.length * 0.1) && (
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  <div>
                    <strong>10% Option-E Rule Warning:</strong> You have left{' '}
                    <strong>{counts.not_answered + counts.not_visited}</strong> of{' '}
                    <strong>{paper.questions.length}</strong> questions completely empty (&gt;10%).
                    In official RPSC/RSSB exams, leaving more than 10% empty without marking Option
                    E leads to disqualification.
                  </div>
                </div>
              )}

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Continue Test
              </button>
              <button
                type="button"
                onClick={finalizeSubmit}
                className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Confirm Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirmation Modal */}
      {confirmExitOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center gap-2.5 text-amber-700">
              <AlertTriangle className="h-5 w-5" />
              <h2 className="text-lg font-bold text-slate-900">Exit Live Test?</h2>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              Your current responses will not be scored if you exit without submitting.
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmExitOpen(false)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Stay in Test
              </button>
              <button
                type="button"
                onClick={onExit}
                className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
              >
                Exit Test
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
