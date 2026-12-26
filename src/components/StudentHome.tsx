import React, { useState } from 'react';
import {
  RefreshCw,
  Clock,
  FileText,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Database,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import type { BoardId, ExamPaper } from '../types/exam';

interface StudentHomeProps {
  papers: ExamPaper[];
  fromFirestore: boolean;
  loading: boolean;
  onRefresh: () => void;
  onSelectPaper: (paper: ExamPaper) => void;
  onOpenPyqExplorer: () => void;
}

export const StudentHome: React.FC<StudentHomeProps> = ({
  papers,
  fromFirestore,
  loading,
  onRefresh,
  onSelectPaper,
  onOpenPyqExplorer,
}) => {
  const [boardFilter, setBoardFilter] = useState<'ALL' | BoardId>('ALL');

  const mockPapers = papers.filter((p) => p.category === 'mock');
  const filteredMocks =
    boardFilter === 'ALL'
      ? mockPapers
      : mockPapers.filter((p) => p.board === boardFilter);

  const totalQuestionsInBank = papers.reduce((acc, p) => acc + p.questions.length, 0);

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-14">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-semibold text-blue-800">
              <span>RPSC &amp; RSSB Official OMR Pattern</span>
              <span className="text-blue-400">•</span>
              <span>Bilingual Hindi / English</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
              Master Rajasthan Competitive Exams with Precision Mock Tests &amp; PYQs
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Practice full-length RSSB &amp; RPSC mock tests and official previous year papers with
              authentic <strong className="font-semibold text-slate-800">5th Option (E)</strong>{' '}
              handling, configurable negative marking, and instant bilingual solution reviews.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  if (filteredMocks[0]) {
                    onSelectPaper(filteredMocks[0]);
                  } else if (papers[0]) {
                    onSelectPaper(papers[0]);
                  }
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800"
              >
                Start Free Mock Test
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenPyqExplorer}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                <BookOpen className="h-4 w-4 text-blue-700" />
                Explore Previous Year Papers
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
              <img
                src="/images/jaipur-study-desk.jpg"
                alt="Jaipur sandstone study desk with bilingual Rajasthan exam preparation notes"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Marking Highlights Strip */}
        <div className="border-t border-slate-200 bg-slate-50/70">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-4 sm:grid-cols-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <div className="font-mono-score text-sm font-bold text-slate-900">+2.00 Default</div>
                <div className="text-xs text-slate-500">Per Correct Answer</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-5 w-5 shrink-0 text-rose-600" />
              <div>
                <div className="font-mono-score text-sm font-bold text-slate-900">1/3 or Custom</div>
                <div className="text-xs text-slate-500">Configurable Negative</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-amber-600" />
              <div>
                <div className="font-mono-score text-sm font-bold text-slate-900">Option E: 0.00</div>
                <div className="text-xs text-slate-500">Zero Penalty Rule</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Database className="h-5 w-5 shrink-0 text-blue-600" />
              <div>
                <div className="font-mono-score text-sm font-bold text-slate-900">
                  {papers.length} Papers • {totalQuestionsInBank} Qs
                </div>
                <div className="text-xs text-slate-500">
                  {fromFirestore ? 'Cloud + Built-in Bank' : 'Built-in Sample Bank'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Available Mock Tests */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Available Mock Tests
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Timed practice sets modelled on latest RSSB and RPSC exam blueprints.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1">
              {(['ALL', 'RSSB', 'RPSC'] as const).map((board) => (
                <button
                  key={board}
                  type="button"
                  onClick={() => setBoardFilter(board)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    boardFilter === board
                      ? 'bg-blue-700 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {board === 'ALL' ? 'All Boards' : board}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {!fromFirestore && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600">
            Showing built-in sample mock papers. Connect Firebase Firestore or publish new tests from the{' '}
            <span className="font-semibold text-slate-800">Admin Panel</span> to sync live cloud papers.
          </div>
        )}

        {filteredMocks.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-sm font-medium text-slate-600">
              No mock tests found for {boardFilter}. Try switching the board filter or check Previous Year Papers.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredMocks.map((paper) => (
              <article
                key={paper.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
                        {paper.board}
                      </span>
                      <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                        {paper.examName}
                      </span>
                    </div>
                    {paper.hasOptionE && (
                      <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 border border-amber-200">
                        5-Option (E)
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3.5 text-base font-bold leading-snug text-slate-900">
                    {paper.title}
                  </h3>
                  {paper.shiftOrDate && (
                    <p className="mt-1 text-xs text-slate-500">{paper.shiftOrDate}</p>
                  )}

                  <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs">
                    <div>
                      <div className="text-slate-500">Questions</div>
                      <div className="mt-0.5 flex items-center gap-1 font-mono-score font-bold text-slate-900">
                        <FileText className="h-3.5 w-3.5 text-blue-600" />
                        {paper.questions.length}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-500">Duration</div>
                      <div className="mt-0.5 flex items-center gap-1 font-mono-score font-bold text-slate-900">
                        <Clock className="h-3.5 w-3.5 text-blue-600" />
                        {paper.durationMinutes}m
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-500">Marking</div>
                      <div className="mt-0.5 font-mono-score font-bold text-slate-900">
                        +{paper.marking.positiveMarks} /{' '}
                        {paper.marking.negativeMarkingEnabled
                          ? `-${paper.marking.negativeMarks}`
                          : '0'}
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPaper(paper)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
                >
                  Attempt Test
                  <ArrowRight className="h-4 w-4" />
                </button>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Exam Pattern & Marking Scheme Reference */}
      <section id="marking-scheme" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="max-w-2xl">
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
              RPSC &amp; RSSB Exam Pattern &amp; Marking Scheme
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Every mock test and PYQ adheres to official Rajasthan OMR evaluation rules.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Correct Response
              </div>
              <p className="mt-2 text-xs leading-relaxed text-emerald-800">
                Awards configured positive marks (typically <strong>+2.00</strong> or{' '}
                <strong>+1.33</strong> per question).
              </p>
            </div>

            <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-rose-900">
                <AlertTriangle className="h-4 w-4 text-rose-600" />
                Negative Marking
              </div>
              <p className="mt-2 text-xs leading-relaxed text-rose-800">
                When enabled, deducts <strong>1/3</strong> (0.33 / 0.66) or custom marks for
                incorrect A–D selections.
              </p>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-900">
                <ShieldCheck className="h-4 w-4 text-amber-600" />
                5th Option (E) Rule
              </div>
              <p className="mt-2 text-xs leading-relaxed text-amber-900">
                <em>अनुत्तरित प्रश्न / Question Not Attempted</em>: awards{' '}
                <strong>0 marks</strong> with <strong>zero negative penalty</strong>.
              </p>
            </div>

            <div className="rounded-xl border border-violet-200 bg-violet-50/50 p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-violet-900">
                <Sparkles className="h-4 w-4 text-violet-600" />
                Deleted (*) Questions
              </div>
              <p className="mt-2 text-xs leading-relaxed text-violet-900">
                Questions cancelled in the official key (<code>*</code>) grant full bonus marks when
                bonus policy is active.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
