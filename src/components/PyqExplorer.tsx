import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Building2,
  FolderOpen,
  FileText,
  Clock,
  ArrowRight,
  Calendar,
} from 'lucide-react';
import type { BoardId, ExamPaper } from '../types/exam';
import { BOARD_DEFINITIONS } from '../constants/exams';
import { getStoredCustomExams } from '../services/firebase';

interface PyqExplorerProps {
  papers: ExamPaper[];
  onSelectPaper: (paper: ExamPaper) => void;
}

export const PyqExplorer: React.FC<PyqExplorerProps> = ({ papers, onSelectPaper }) => {
  const [selectedBoard, setSelectedBoard] = useState<BoardId | null>(null);
  const [selectedExam, setSelectedExam] = useState<string | null>(null);

  const pyqPapers = useMemo(
    () => papers.filter((p) => p.category === 'pyq'),
    [papers]
  );

  const customExams = useMemo(() => getStoredCustomExams(), []);

  // Level 2: Exams for selected board (default list + custom admin exams + any examName present in papers)
  const examsForBoard = useMemo(() => {
    if (!selectedBoard) return [];
    const base = [...BOARD_DEFINITIONS[selectedBoard].defaultExams];
    const extraCustom = customExams[selectedBoard] || [];
    const fromPapers = pyqPapers
      .filter((p) => p.board === selectedBoard)
      .map((p) => p.examName);

    const combined = Array.from(new Set([...base, ...extraCustom, ...fromPapers]));
    return combined.map((examName) => {
      const count = pyqPapers.filter(
        (p) => p.board === selectedBoard && p.examName === examName
      ).length;
      return { examName, count };
    });
  }, [selectedBoard, pyqPapers, customExams]);

  // Level 3: Papers for selected board & exam
  const papersForExam = useMemo(() => {
    if (!selectedBoard || !selectedExam) return [];
    return pyqPapers
      .filter((p) => p.board === selectedBoard && p.examName === selectedExam)
      .sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
  }, [selectedBoard, selectedExam, pyqPapers]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header + Breadcrumb */}
      <div className="mb-8 border-b border-slate-200 pb-6">
        <nav
          className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500"
          aria-label="PYQ Explorer Breadcrumb"
        >
          <button
            type="button"
            onClick={() => {
              setSelectedBoard(null);
              setSelectedExam(null);
            }}
            className={`hover:text-blue-700 ${!selectedBoard ? 'text-blue-700' : ''}`}
          >
            Previous Year Papers
          </button>
          {selectedBoard && (
            <>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              <button
                type="button"
                onClick={() => setSelectedExam(null)}
                className={`hover:text-blue-700 ${!selectedExam ? 'text-blue-700' : ''}`}
              >
                {selectedBoard}
              </button>
            </>
          )}
          {selectedExam && (
            <>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              <span className="text-blue-700">{selectedExam}</span>
            </>
          )}
        </nav>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {!selectedBoard
                ? 'Select Examination Board'
                : !selectedExam
                  ? `${selectedBoard} — Select Exam`
                  : `${selectedBoard} ${selectedExam} — Official Papers`}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {!selectedBoard
                ? 'Browse official Previous Year Question Papers organized by Rajasthan recruitment board.'
                : !selectedExam
                  ? BOARD_DEFINITIONS[selectedBoard].hindiName
                  : 'Choose a year and shift to launch the timed bilingual test.'}
            </p>
          </div>

          {(selectedBoard || selectedExam) && (
            <button
              type="button"
              onClick={() => {
                if (selectedExam) setSelectedExam(null);
                else setSelectedBoard(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
          )}
        </div>
      </div>

      {/* Level 1: Boards */}
      {!selectedBoard && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {(['RSSB', 'RPSC'] as const).map((boardId) => {
            const def = BOARD_DEFINITIONS[boardId];
            const count = pyqPapers.filter((p) => p.board === boardId).length;
            return (
              <button
                key={boardId}
                type="button"
                onClick={() => setSelectedBoard(boardId)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-all hover:border-blue-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Building2 className="h-6 w-6" />
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 font-mono-score text-xs font-semibold text-slate-700">
                      {count} {count === 1 ? 'Paper' : 'Papers'}
                    </span>
                  </div>
                  <h2 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-blue-700">
                    {def.name} — {def.fullName}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-blue-700">{def.hindiName}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{def.description}</p>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-blue-700">
                  Browse {def.defaultExams.length}+ Exams
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Level 2: Exams under selected board */}
      {selectedBoard && !selectedExam && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {examsForBoard.map(({ examName, count }) => (
            <button
              key={examName}
              type="button"
              onClick={() => setSelectedExam(examName)}
              className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:border-blue-300 hover:shadow-md"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 group-hover:bg-blue-50 group-hover:text-blue-700">
                  <FolderOpen className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-bold text-slate-900 group-hover:text-blue-700">
                    {examName}
                  </div>
                  <div className="mt-0.5 font-mono-score text-xs text-slate-500">
                    {count} {count === 1 ? 'Paper' : 'Papers'} available
                  </div>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-blue-700" />
            </button>
          ))}
        </div>
      )}

      {/* Level 3: Papers for selected exam */}
      {selectedBoard && selectedExam && (
        <div>
          {papersForExam.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="text-sm font-medium text-slate-700">
                No Previous Year Papers uploaded for <strong>{selectedExam}</strong> yet.
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Admins can upload PDFs or import JSON/CSV papers for this exam from the Admin Panel.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {papersForExam.map((paper) => (
                <article
                  key={paper.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-semibold">
                        {paper.year && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2.5 py-1 font-mono-score text-blue-700">
                            <Calendar className="h-3.5 w-3.5" />
                            {paper.year}
                          </span>
                        )}
                        {paper.shiftOrDate && (
                          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-slate-700">
                            {paper.shiftOrDate}
                          </span>
                        )}
                      </div>
                      {paper.hasOptionE && (
                        <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                          Option E Active
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 text-base font-bold text-slate-900">{paper.title}</h3>

                    <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1 font-mono-score font-semibold">
                        <FileText className="h-3.5 w-3.5 text-blue-600" />
                        {paper.questions.length} Qs
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono-score font-semibold">
                        <Clock className="h-3.5 w-3.5 text-blue-600" />
                        {paper.durationMinutes} min
                      </span>
                      <span className="font-mono-score">
                        +{paper.marking.positiveMarks} /{' '}
                        {paper.marking.negativeMarkingEnabled
                          ? `-${paper.marking.negativeMarks}`
                          : 'No Negative'}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPaper(paper)}
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                  >
                    Launch Paper
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
