import React from 'react';
import {
  ArrowLeft,
  Clock,
  FileText,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Sparkles,
  Play,
} from 'lucide-react';
import type { ExamPaper } from '../types/exam';
import { OPTION_E_DEFAULT_LABEL } from '../constants/exams';

interface PreTestInstructionsProps {
  paper: ExamPaper;
  onStart: () => void;
  onBack: () => void;
}

export const PreTestInstructions: React.FC<PreTestInstructionsProps> = ({
  paper,
  onStart,
  onBack,
}) => {
  const { positiveMarks, negativeMarkingEnabled, negativeMarks, deletedBonusEnabled } =
    paper.marking;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Papers
      </button>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 bg-slate-50/80 px-6 py-5 sm:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide">
            <span className="rounded-md bg-blue-100 px-2.5 py-1 text-blue-800">
              {paper.board}
            </span>
            <span className="rounded-md bg-slate-200/80 px-2.5 py-1 text-slate-700">
              {paper.examName}
            </span>
            <span className="rounded-md bg-emerald-100 px-2.5 py-1 text-emerald-800">
              {paper.category === 'pyq' ? 'Previous Year Paper' : 'Mock Test'}
            </span>
            {paper.hasOptionE && (
              <span className="rounded-md bg-amber-100 px-2.5 py-1 text-amber-800">
                5th Option (E) Active
              </span>
            )}
          </div>
          <h1 className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl">
            {paper.title}
          </h1>
          {(paper.year || paper.shiftOrDate) && (
            <p className="mt-1 text-sm text-slate-600">
              {[paper.year ? `Year ${paper.year}` : null, paper.shiftOrDate]
                .filter(Boolean)
                .join(' • ')}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 border-b border-slate-200 bg-white px-6 py-5 sm:grid-cols-4 sm:px-8">
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <FileText className="h-4 w-4 text-blue-600" />
              Questions
            </div>
            <div className="mt-1 font-mono-score text-xl font-bold text-slate-900">
              {paper.questions.length}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Clock className="h-4 w-4 text-blue-600" />
              Duration
            </div>
            <div className="mt-1 font-mono-score text-xl font-bold text-slate-900">
              {paper.durationMinutes} min
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Correct Marks
            </div>
            <div className="mt-1 font-mono-score text-xl font-bold text-emerald-700">
              +{positiveMarks.toFixed(2)}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <AlertTriangle className="h-4 w-4 text-rose-600" />
              Negative Marking
            </div>
            <div
              className={`mt-1 font-mono-score text-xl font-bold ${
                negativeMarkingEnabled ? 'text-rose-700' : 'text-slate-600'
              }`}
            >
              {negativeMarkingEnabled ? `-${negativeMarks.toFixed(2)}` : 'OFF (0.00)'}
            </div>
          </div>
        </div>

        <div className="space-y-4 px-6 py-6 sm:px-8">
          <h2 className="text-base font-bold text-slate-900">
            Important Exam Instructions (महत्वपूर्ण निर्देश)
          </h2>

          <ul className="space-y-3 text-sm text-slate-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                Each correct answer awards{' '}
                <strong className="font-mono-score text-slate-900">
                  +{positiveMarks.toFixed(2)}
                </strong>{' '}
                marks. Total maximum score is{' '}
                <strong className="font-mono-score text-slate-900">
                  {(paper.questions.length * positiveMarks).toFixed(2)}
                </strong>
                .
              </span>
            </li>

            <li className="flex items-start gap-2.5">
              <AlertTriangle
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  negativeMarkingEnabled ? 'text-rose-600' : 'text-slate-400'
                }`}
              />
              <span>
                {negativeMarkingEnabled ? (
                  <>
                    Negative marking is <strong>ON</strong>: each wrong response (A–D) deducts{' '}
                    <strong className="font-mono-score text-rose-700">
                      -{negativeMarks.toFixed(2)}
                    </strong>{' '}
                    marks.
                  </>
                ) : (
                  <>
                    Negative marking is <strong>OFF</strong>: no marks are deducted for incorrect answers.
                  </>
                )}
              </span>
            </li>

            <li className="flex items-start gap-2.5">
              <ShieldAlert
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  paper.hasOptionE ? 'text-amber-600' : 'text-slate-400'
                }`}
              />
              <span>
                {paper.hasOptionE ? (
                  <>
                    <strong>5th Option (E) is Active:</strong> Selecting{' '}
                    <span className="font-medium text-amber-800">
                      {paper.optionELabel || OPTION_E_DEFAULT_LABEL}
                    </span>{' '}
                    records <strong>0 marks</strong> with{' '}
                    <strong>zero negative marking penalty</strong>, matching RPSC &amp; RSSB OMR rules.
                  </>
                ) : (
                  <>
                    This paper uses the standard <strong>4-Option (A–D)</strong> pattern without Option E.
                  </>
                )}
              </span>
            </li>

            <li className="flex items-start gap-2.5">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-violet-600" />
              <span>
                <strong>Deleted / Starred (*) Questions Policy:</strong>{' '}
                {deletedBonusEnabled
                  ? `Questions marked as deleted (*) in the official answer key award +${positiveMarks.toFixed(2)} bonus marks to all candidates.`
                  : 'Deleted (*) questions carry 0 marks.'}
              </span>
            </li>
          </ul>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
            <button
              type="button"
              onClick={onBack}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <Play className="h-4 w-4 fill-current" />
              Start Test Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
