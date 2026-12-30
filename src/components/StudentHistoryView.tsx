import React, { useState } from 'react';
import { History, Star, Trash2, Clock, Award, CheckCircle2 } from 'lucide-react';
import type { AttemptRecord, BookmarkedQuestion } from '../services/studentProgress';
import { formatDurationSeconds } from '../utils/scoring';
import { OPTION_LETTERS } from '../constants/exams';
import { RichText } from './RichText';
import { MatchTableView } from './MatchTableView';

interface StudentHistoryViewProps {
  attempts: AttemptRecord[];
  bookmarks: BookmarkedQuestion[];
  onRemoveBookmark: (bookmark: BookmarkedQuestion) => void;
  studentEmail?: string | null;
  onOpenLogin: () => void;
}

export const StudentHistoryView: React.FC<StudentHistoryViewProps> = ({
  attempts,
  bookmarks,
  onRemoveBookmark,
  studentEmail,
  onOpenLogin,
}) => {
  const [tab, setTab] = useState<'history' | 'bookmarks'>('history');

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            My Progress &amp; Revision
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {studentEmail
              ? `Signed in as ${studentEmail}`
              : 'Saved on this browser. Sign in to sync with your student profile.'}
          </p>
        </div>

        {!studentEmail && (
          <button
            type="button"
            onClick={onOpenLogin}
            className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
          >
            Student Sign In
          </button>
        )}
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab('history')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold ${
            tab === 'history'
              ? 'bg-blue-700 text-white'
              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          <History className="h-4 w-4" />
          Attempt History ({attempts.length})
        </button>

        <button
          type="button"
          onClick={() => setTab('bookmarks')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold ${
            tab === 'bookmarks'
              ? 'bg-blue-700 text-white'
              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Star className="h-4 w-4" />
          Saved Questions ({bookmarks.length})
        </button>
      </div>

      {tab === 'history' ? (
        attempts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-600">
            No completed tests yet. Attempt any Mock Test or PYQ to see your score history here.
          </div>
        ) : (
          <div className="space-y-3">
            {attempts.map((att) => (
              <div
                key={att.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                    <span className="rounded bg-blue-50 px-2 py-0.5 text-blue-700">
                      {att.board}
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700">
                      {att.examName}
                    </span>
                    <span className="text-slate-400">
                      {new Date(att.completedAt).toLocaleString()}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-slate-900">{att.paperTitle}</h3>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-600">
                    <span className="text-emerald-700">Right: {att.correctCount}</span>
                    <span className="text-rose-700">Wrong: {att.wrongCount}</span>
                    {att.optionECount > 0 && (
                      <span className="text-amber-700">Option E: {att.optionECount}</span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {formatDurationSeconds(att.timeTakenSeconds)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="flex items-center justify-end gap-1 font-mono-score text-lg font-extrabold text-blue-800">
                      <Award className="h-4 w-4 text-blue-600" />
                      {att.totalScore.toFixed(2)} / {att.maxMarks.toFixed(2)}
                    </div>
                    <div className="font-mono-score text-xs font-semibold text-emerald-700">
                      Accuracy: {att.accuracyPercent.toFixed(1)}%
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      ) : bookmarks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-600">
          No saved questions yet. Click &ldquo;Save&rdquo; on any question during a test or review
          to add it here.
        </div>
      ) : (
        <div className="space-y-4">
          {bookmarks.map((bm) => (
            <article
              key={bm.key}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded bg-blue-50 px-2 py-0.5 font-semibold text-blue-700">
                    {bm.board}
                  </span>
                  <span className="font-medium text-slate-600">{bm.paperTitle}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onRemoveBookmark(bm)}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>

              <div className="mt-3 text-sm leading-relaxed text-slate-900">
                <RichText text={bm.question.questionText} />
              </div>

              {bm.question.matchTable && <MatchTableView table={bm.question.matchTable} />}

              {!bm.question.isDeleted &&
                bm.question.correctIndex >= 0 &&
                bm.question.options[bm.question.correctIndex] && (
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    Official Answer ({OPTION_LETTERS[bm.question.correctIndex]}):{' '}
                    <RichText text={bm.question.options[bm.question.correctIndex]} />
                  </div>
                )}

              {bm.question.explanation && (
                <div className="mt-3 rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-xs text-slate-800">
                  <strong className="text-blue-900">Explanation: </strong>
                  <RichText text={bm.question.explanation} />
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
