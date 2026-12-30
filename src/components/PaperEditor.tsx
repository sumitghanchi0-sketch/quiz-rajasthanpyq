import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  Save,
  ArrowLeft,
  Table,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import type { BoardId, ExamPaper, PaperCategory, Question } from '../types/exam';
import { BOARD_DEFINITIONS, NEGATIVE_PRESETS, OPTION_LETTERS } from '../constants/exams';
import { getStoredCustomExams, saveCustomExamName } from '../services/firebase';
import { RichTextInput } from './RichTextInput';

interface PaperSettingsFormProps {
  category: PaperCategory;
  board: BoardId;
  examName: string;
  year: string;
  shiftOrDate: string;
  durationMinutes: number;
  positiveMarks: number;
  negativeMarkingEnabled: boolean;
  negativeMarks: number;
  deletedBonusEnabled: boolean;
  hasOptionE: boolean;
  onChange: (patch: Partial<PaperSettingsValues>) => void;
}

export interface PaperSettingsValues {
  category: PaperCategory;
  board: BoardId;
  examName: string;
  year: string;
  shiftOrDate: string;
  durationMinutes: number;
  positiveMarks: number;
  negativeMarkingEnabled: boolean;
  negativeMarks: number;
  deletedBonusEnabled: boolean;
  hasOptionE: boolean;
}

export const PaperSettingsForm: React.FC<PaperSettingsFormProps> = ({
  category,
  board,
  examName,
  year,
  shiftOrDate,
  durationMinutes,
  positiveMarks,
  negativeMarkingEnabled,
  negativeMarks,
  deletedBonusEnabled,
  hasOptionE,
  onChange,
}) => {
  const [customExamInput, setCustomExamInput] = useState('');
  const [addingCustomExam, setAddingCustomExam] = useState(false);
  const [customExams, setCustomExams] = useState(() => getStoredCustomExams());

  const examOptions = Array.from(
    new Set([
      ...BOARD_DEFINITIONS[board].defaultExams,
      ...(customExams[board] || []),
      ...(examName ? [examName] : []),
    ])
  );

  const handleAddCustomExam = () => {
    const clean = customExamInput.trim();
    if (!clean) return;
    saveCustomExamName(board, clean);
    setCustomExams(getStoredCustomExams());
    onChange({ examName: clean });
    setCustomExamInput('');
    setAddingCustomExam(false);
  };

  return (
    <div className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Content Type
          </label>
          <select
            value={category}
            onChange={(e) => onChange({ category: e.target.value as PaperCategory })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
            <option value="mock">Mock Test</option>
            <option value="pyq">Previous Year Paper (PYQ)</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Board</label>
          <select
            value={board}
            onChange={(e) => {
              const nextBoard = e.target.value as BoardId;
              onChange({
                board: nextBoard,
                examName: BOARD_DEFINITIONS[nextBoard].defaultExams[0],
              });
            }}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
            <option value="RSSB">RSSB</option>
            <option value="RPSC">RPSC</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-semibold text-slate-700">Exam Name</label>
          {!addingCustomExam ? (
            <select
              value={examName}
              onChange={(e) => {
                if (e.target.value === '__ADD_CUSTOM__') {
                  setAddingCustomExam(true);
                } else {
                  onChange({ examName: e.target.value });
                }
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
            >
              {examOptions.map((ex) => (
                <option key={ex} value={ex}>
                  {ex}
                </option>
              ))}
              <option value="__ADD_CUSTOM__">+ Add New Custom Exam Name...</option>
            </select>
          ) : (
            <div className="flex gap-2">
              <input
                type="text"
                value={customExamInput}
                onChange={(e) => setCustomExamInput(e.target.value)}
                placeholder="Enter custom exam name"
                className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
              <button
                type="button"
                onClick={handleAddCustomExam}
                className="rounded-lg bg-blue-700 px-3 py-2 text-xs font-semibold text-white"
              >
                Add
              </button>
              <button
                type="button"
                onClick={() => setAddingCustomExam(false)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Paper Year (Optional)
          </label>
          <input
            type="number"
            value={year}
            onChange={(e) => onChange({ year: e.target.value })}
            placeholder="2024"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Shift / Exam Date
          </label>
          <input
            type="text"
            value={shiftOrDate}
            onChange={(e) => onChange({ shiftOrDate: e.target.value })}
            placeholder="e.g. 22 Sep 2024 • Shift I"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Duration (Minutes)
          </label>
          <input
            type="number"
            min={1}
            value={durationMinutes}
            onChange={(e) => onChange({ durationMinutes: Math.max(1, Number(e.target.value) || 60) })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono-score text-sm"
          />
        </div>
      </div>

      {/* Marking & Option E Controls */}
      <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-4 lg:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-700">
              Marks &amp; Negative Marking
            </span>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold">
              <input
                type="checkbox"
                checked={negativeMarkingEnabled}
                onChange={(e) => onChange({ negativeMarkingEnabled: e.target.checked })}
                className="h-4 w-4 rounded border-slate-300 text-blue-700"
              />
              Negative Marking {negativeMarkingEnabled ? 'ON' : 'OFF'}
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Correct Marks
              </label>
              <div className="flex gap-1.5">
                {[1, 2].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => onChange({ positiveMarks: preset })}
                    className={`rounded border px-2 py-1 font-mono-score text-xs font-semibold ${
                      positiveMarks === preset
                        ? 'border-blue-700 bg-blue-50 text-blue-700'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    +{preset}
                  </button>
                ))}
                <input
                  type="number"
                  step="0.01"
                  value={positiveMarks}
                  onChange={(e) => onChange({ positiveMarks: Number(e.target.value) || 0 })}
                  className="w-full rounded border border-slate-300 px-2 py-1 font-mono-score text-xs"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Negative Deduction
              </label>
              <input
                type="number"
                step="0.01"
                disabled={!negativeMarkingEnabled}
                value={negativeMarks}
                onChange={(e) => onChange({ negativeMarks: Number(e.target.value) || 0 })}
                className="w-full rounded border border-slate-300 px-2.5 py-1 font-mono-score text-xs disabled:bg-slate-100"
              />
            </div>
          </div>

          {negativeMarkingEnabled && (
            <div className="flex flex-wrap gap-1.5">
              {NEGATIVE_PRESETS.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => onChange({ negativeMarks: p.value })}
                  className={`rounded-md border px-2 py-1 font-mono-score text-[11px] font-semibold ${
                    negativeMarks === p.value
                      ? 'border-rose-500 bg-rose-50 text-rose-700'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
          <span className="block text-xs font-bold uppercase tracking-wide text-slate-700">
            OMR &amp; Bonus Policies
          </span>

          <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/50 p-3">
            <input
              type="checkbox"
              checked={hasOptionE}
              onChange={(e) => onChange({ hasOptionE: e.target.checked })}
              className="mt-0.5 h-4 w-4 rounded border-amber-400 text-amber-600"
            />
            <div>
              <div className="text-xs font-bold text-amber-950">
                Enable 5th Option (E) — अनुत्तरित प्रश्न / Question Not Attempted
              </div>
              <div className="text-[11px] text-amber-800">
                Selecting Option E awards 0 marks with zero negative marking penalty.
              </div>
            </div>
          </label>

          <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-slate-700">
            <input
              type="checkbox"
              checked={deletedBonusEnabled}
              onChange={(e) => onChange({ deletedBonusEnabled: e.target.checked })}
              className="h-4 w-4 rounded border-slate-300 text-blue-700"
            />
            Award full bonus marks for official Deleted (*) questions
          </label>
        </div>
      </div>
    </div>
  );
};

interface PaperEditorProps {
  initialPaper: ExamPaper;
  onSave: (paper: ExamPaper) => Promise<void>;
  onCancel: () => void;
}

export const PaperEditor: React.FC<PaperEditorProps> = ({
  initialPaper,
  onSave,
  onCancel,
}) => {
  const [title, setTitle] = useState(initialPaper.title);
  const [settings, setSettings] = useState<PaperSettingsValues>({
    category: initialPaper.category,
    board: initialPaper.board,
    examName: initialPaper.examName,
    year: initialPaper.year ? String(initialPaper.year) : '',
    shiftOrDate: initialPaper.shiftOrDate || '',
    durationMinutes: initialPaper.durationMinutes,
    positiveMarks: initialPaper.marking.positiveMarks,
    negativeMarkingEnabled: initialPaper.marking.negativeMarkingEnabled,
    negativeMarks: initialPaper.marking.negativeMarks,
    deletedBonusEnabled: initialPaper.marking.deletedBonusEnabled,
    hasOptionE: initialPaper.hasOptionE,
  });
  const [questions, setQuestions] = useState<Question[]>(initialPaper.questions);
  const [questionSearch, setQuestionSearch] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const updateQuestion = (idx: number, patch: Partial<Question>) => {
    setQuestions((prev) => prev.map((q, i) => (i === idx ? { ...q, ...patch } : q)));
  };

  const addQuestion = () => {
    setQuestions((prev) => [
      ...prev,
      {
        id: `q-${Date.now()}-${prev.length + 1}`,
        questionText: '',
        options: ['', '', '', ''],
        correctIndex: 0,
        isDeleted: false,
        subject: '',
        explanation: '',
      },
    ]);
  };

  const deleteQuestion = (idx: number) => {
    setQuestions((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSave = async () => {
    if (!title.trim()) {
      setError('Paper title is required.');
      return;
    }
    if (questions.length === 0) {
      setError('Add at least one question before saving.');
      return;
    }
    setError('');
    setSaving(true);
    try {
      const updatedPaper: ExamPaper = {
        ...initialPaper,
        title: title.trim(),
        category: settings.category,
        board: settings.board,
        examName: settings.examName,
        year: settings.year ? Number(settings.year) : undefined,
        shiftOrDate: settings.shiftOrDate.trim() || undefined,
        durationMinutes: settings.durationMinutes,
        hasOptionE: settings.hasOptionE,
        marking: {
          positiveMarks: settings.positiveMarks,
          negativeMarkingEnabled: settings.negativeMarkingEnabled,
          negativeMarks: settings.negativeMarks,
          deletedBonusEnabled: settings.deletedBonusEnabled,
        },
        questions,
      };
      await onSave(updatedPaper);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save paper.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Admin Panel
        </button>

        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-800 disabled:opacity-50"
        >
          <Save className="h-4 w-4" />
          {saving ? 'Saving...' : 'Save Paper'}
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-4">
          <label className="mb-1 block text-xs font-semibold text-slate-700">Paper Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. RPSC RAS Pre 2026 — Full Mock Test 01"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-semibold text-slate-900"
          />
        </div>

        <PaperSettingsForm
          {...settings}
          onChange={(patch) => setSettings((prev) => ({ ...prev, ...patch }))}
        />
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-slate-900">
            Questions ({questions.length})
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={questionSearch}
              onChange={(e) => setQuestionSearch(e.target.value)}
              placeholder="Jump to Q.# (e.g. 75) or search text..."
              className="w-56 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400"
            />
            <button
              type="button"
              onClick={addQuestion}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100"
            >
              <Plus className="h-4 w-4" />
              Add Question
            </button>
          </div>
        </div>

        {questions.map((q, qIdx) => {
          const term = questionSearch.trim().toLowerCase();
          if (term) {
            const numStr = String(qIdx + 1);
            const matchesNum = numStr === term.replace(/^#/, '');
            const matchesText =
              q.questionText.toLowerCase().includes(term) ||
              (q.subject || '').toLowerCase().includes(term);
            if (!matchesNum && !matchesText) return null;
          }
          return (
          <div
            key={q.id}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="rounded bg-slate-900 px-2.5 py-1 font-mono-score text-xs font-bold text-white">
                  Q.{qIdx + 1}
                </span>
                <input
                  type="text"
                  value={q.subject || ''}
                  onChange={(e) => updateQuestion(qIdx, { subject: e.target.value })}
                  placeholder="Subject (e.g. Rajasthan GK)"
                  className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs"
                />
              </div>

              <div className="flex items-center gap-3">
                <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-violet-800">
                  <input
                    type="checkbox"
                    checked={Boolean(q.isDeleted)}
                    onChange={(e) =>
                      updateQuestion(qIdx, {
                        isDeleted: e.target.checked,
                        correctIndex: e.target.checked ? -1 : 0,
                      })
                    }
                    className="h-4 w-4 rounded border-violet-300 text-violet-600"
                  />
                  Deleted (*)
                </label>

                <button
                  type="button"
                  onClick={() => deleteQuestion(qIdx)}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            </div>

            <RichTextInput
              label="Question Stem (Hindi / Bilingual)"
              value={q.questionText}
              onChange={(val) => updateQuestion(qIdx, { questionText: val })}
              rows={3}
            />

            {/* Match Table Toggle / Editor */}
            {!q.matchTable ? (
              <button
                type="button"
                onClick={() =>
                  updateQuestion(qIdx, {
                    matchTable: {
                      leftHeader: 'सूची-I',
                      rightHeader: 'सूची-II',
                      rows: [{ left: '', right: '' }],
                    },
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <Table className="h-3.5 w-3.5" />
                Add Match-the-Following Table
              </button>
            ) : (
              <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">Match Table</span>
                  <button
                    type="button"
                    onClick={() => updateQuestion(qIdx, { matchTable: undefined })}
                    className="text-xs font-semibold text-rose-600 hover:underline"
                  >
                    Remove Table
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={q.matchTable.leftHeader || ''}
                    onChange={(e) =>
                      updateQuestion(qIdx, {
                        matchTable: { ...q.matchTable!, leftHeader: e.target.value },
                      })
                    }
                    placeholder="Left Header"
                    className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold"
                  />
                  <input
                    type="text"
                    value={q.matchTable.rightHeader || ''}
                    onChange={(e) =>
                      updateQuestion(qIdx, {
                        matchTable: { ...q.matchTable!, rightHeader: e.target.value },
                      })
                    }
                    placeholder="Right Header"
                    className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold"
                  />
                </div>
                {q.matchTable.rows.map((row, rIdx) => (
                  <div key={rIdx} className="flex gap-2">
                    <input
                      type="text"
                      value={row.left}
                      onChange={(e) => {
                        const rows = [...q.matchTable!.rows];
                        rows[rIdx] = { ...row, left: e.target.value };
                        updateQuestion(qIdx, {
                          matchTable: { ...q.matchTable!, rows },
                        });
                      }}
                      placeholder="Left item"
                      className="flex-1 rounded border border-slate-300 bg-white px-2.5 py-1 text-xs"
                    />
                    <input
                      type="text"
                      value={row.right}
                      onChange={(e) => {
                        const rows = [...q.matchTable!.rows];
                        rows[rIdx] = { ...row, right: e.target.value };
                        updateQuestion(qIdx, {
                          matchTable: { ...q.matchTable!, rows },
                        });
                      }}
                      placeholder="Right item"
                      className="flex-1 rounded border border-slate-300 bg-white px-2.5 py-1 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const rows = q.matchTable!.rows.filter((_, i) => i !== rIdx);
                        updateQuestion(qIdx, {
                          matchTable: { ...q.matchTable!, rows },
                        });
                      }}
                      className="rounded border border-slate-200 bg-white px-2 text-xs text-rose-600"
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    updateQuestion(qIdx, {
                      matchTable: {
                        ...q.matchTable!,
                        rows: [...q.matchTable!.rows, { left: '', right: '' }],
                      },
                    })
                  }
                  className="text-xs font-semibold text-blue-700 hover:underline"
                >
                  + Add Row
                </button>
              </div>
            )}

            {/* Options A-D */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[0, 1, 2, 3].map((optIdx) => {
                const isCorrect = !q.isDeleted && q.correctIndex === optIdx;
                return (
                  <div key={optIdx} className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={Boolean(q.isDeleted)}
                      onClick={() => updateQuestion(qIdx, { correctIndex: optIdx })}
                      title="Mark as official correct answer"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono-score text-xs font-bold ${
                        isCorrect
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      } disabled:opacity-40`}
                    >
                      {isCorrect ? <CheckCircle2 className="h-4 w-4" /> : OPTION_LETTERS[optIdx]}
                    </button>
                    <input
                      type="text"
                      value={q.options[optIdx] || ''}
                      onChange={(e) => {
                        const nextOpts = [...q.options];
                        nextOpts[optIdx] = e.target.value;
                        updateQuestion(qIdx, { options: nextOpts });
                      }}
                      placeholder={`Option ${OPTION_LETTERS[optIdx]}`}
                      className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                    />
                  </div>
                );
              })}
            </div>

            {settings.hasOptionE && (
              <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-900">
                <strong>Option E Active:</strong> अनुत्तरित प्रश्न / Question Not Attempted (auto-appended in runner, 0 marks)
              </div>
            )}

            <RichTextInput
              label="Explanation (Optional)"
              value={q.explanation || ''}
              onChange={(val) => updateQuestion(qIdx, { explanation: val })}
              rows={2}
            />
          </div>
          );
        })}
      </div>
    </div>
  );
};
