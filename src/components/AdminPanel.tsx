import React, { useState } from 'react';
import {
  FileUp,
  FileSpreadsheet,
  PlusCircle,
  Edit3,
  Trash2,
  Play,
  LogOut,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import type { ExamPaper, Question } from '../types/exam';
import { BOARD_DEFINITIONS } from '../constants/exams';
import { parseBulkQuestionsInput } from '../utils/paperParsers';
import {
  deleteTestFromFirestore,
  publishTestToFirestore,
  updateTestInFirestore,
} from '../services/firebase';
import { AdminAccess } from './AdminAccess';
import {
  PaperEditor,
  PaperSettingsForm,
  type PaperSettingsValues,
} from './PaperEditor';

interface AdminPanelProps {
  papers: ExamPaper[];
  onRefreshPapers: () => Promise<void>;
  onPreviewPaper: (paper: ExamPaper) => void;
}

const MAX_COMBINED_BYTES = 4 * 1024 * 1024; // 4 MB

export const AdminPanel: React.FC<AdminPanelProps> = ({
  papers,
  onRefreshPapers,
  onPreviewPaper,
}) => {
  const [activeTab, setActiveTab] = useState<'pdf' | 'bulk'>('pdf');
  const [editingPaper, setEditingPaper] = useState<ExamPaper | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ExamPaper | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [manageFilter, setManageFilter] = useState<'all' | 'firestore' | 'pyq' | 'mock'>('all');
  const [manageSearch, setManageSearch] = useState('');

  const [examTitle, setExamTitle] = useState('');
  const [settings, setSettings] = useState<PaperSettingsValues>({
    category: 'mock',
    board: 'RSSB',
    examName: BOARD_DEFINITIONS.RSSB.defaultExams[0],
    year: String(new Date().getFullYear()),
    shiftOrDate: '',
    durationMinutes: 60,
    positiveMarks: 2,
    negativeMarkingEnabled: true,
    negativeMarks: 0.66,
    deletedBonusEnabled: true,
    hasOptionE: true,
  });

  // PDF + Answer Key Upload state
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [keyFile, setKeyFile] = useState<File | null>(null);
  const [customGeminiKey, setCustomGeminiKey] = useState<string>(() => {
    try {
      return localStorage.getItem('quiz_raj_admin_gemini_key') || '';
    } catch {
      return '';
    }
  });
  const [uploadingPdf, setUploadingPdf] = useState(false);

  // Bulk JSON / CSV Import state
  const [bulkInput, setBulkInput] = useState('');
  const [importingBulk, setImportingBulk] = useState(false);
  const [promptCopied, setPromptCopied] = useState(false);

  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const buildPaperPayload = (questions: Question[]): ExamPaper => ({
    id: `paper-${Date.now()}`,
    title:
      examTitle.trim() ||
      `${settings.board} ${settings.examName} ${settings.year || ''} ${
        settings.category === 'pyq' ? 'PYQ' : 'Mock Test'
      }`.trim(),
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
    source: 'firestore',
  });

  const handlePdfUpload = async (getToken: () => Promise<string>) => {
    setFeedback(null);
    if (!pdfFile) {
      setFeedback({ type: 'error', text: 'Please select a Question Paper PDF.' });
      return;
    }

    const totalSize = pdfFile.size + (keyFile ? keyFile.size : 0);
    if (totalSize > MAX_COMBINED_BYTES) {
      setFeedback({
        type: 'error',
        text: 'Combined file size exceeds 4 MB limit. Please compress the PDF or image.',
      });
      return;
    }

    setUploadingPdf(true);
    try {
      const freshToken = await getToken();
      const formData = new FormData();
      formData.append('examTitle', examTitle.trim() || settings.examName);
      formData.append('questionPaper', pdfFile);
      if (keyFile) {
        formData.append('answerKey', keyFile);
      }

      const headers: Record<string, string> = {
        Authorization: `Bearer ${freshToken}`,
      };
      if (customGeminiKey.trim()) {
        headers['x-gemini-api-key'] = customGeminiKey.trim();
      }

      const res = await fetch('/.netlify/functions/process-paper', {
        method: 'POST',
        headers,
        body: formData,
      });

      const rawBody = await res.text();
      let data: {
        questions?: Question[];
        modelUsed?: string;
        error?: string;
      } = {};
      try {
        data = JSON.parse(rawBody);
      } catch {
        throw new Error(
          `Server returned HTTP ${res.status}: ${rawBody.slice(0, 180) || 'Empty response'}`
        );
      }

      if (!res.ok || !data.questions) {
        throw new Error(data.error || `Extraction failed (HTTP ${res.status})`);
      }

      const normalizedQuestions: Question[] = data.questions.map((q, idx) => ({
        id: q.id || `q-${Date.now()}-${idx + 1}`,
        questionText: q.questionText,
        options: Array.isArray(q.options) ? q.options.slice(0, 4) : ['', '', '', ''],
        correctIndex: typeof q.correctIndex === 'number' ? q.correctIndex : 0,
        isDeleted: Boolean(q.isDeleted) || q.correctIndex === -1,
        subject: q.subject,
        explanation: q.explanation,
        matchTable: q.matchTable,
      }));

      const newPaper = buildPaperPayload(normalizedQuestions);
      await publishTestToFirestore(newPaper);
      await onRefreshPapers();

      setPdfFile(null);
      setKeyFile(null);
      setExamTitle('');
      setFeedback({
        type: 'success',
        text: `Extracted ${normalizedQuestions.length} questions (${data.modelUsed || 'Gemini'}) and published to Firestore.`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'PDF processing failed.',
      });
    } finally {
      setUploadingPdf(false);
    }
  };

  const handleBulkImport = async () => {
    setFeedback(null);
    const parsed = parseBulkQuestionsInput(bulkInput);
    if (parsed.questions.length === 0) {
      setFeedback({
        type: 'error',
        text: parsed.warnings[0] || 'No valid questions found in JSON/CSV input.',
      });
      return;
    }

    setImportingBulk(true);
    try {
      const payload = buildPaperPayload(parsed.questions);
      if (parsed.detectedOptionE) {
        payload.hasOptionE = true;
      }
      await publishTestToFirestore(payload);
      await onRefreshPapers();
      setBulkInput('');
      setExamTitle('');
      setFeedback({
        type: 'success',
        text: `Imported ${parsed.questions.length} questions and published to Firestore.`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Bulk publish failed.',
      });
    } finally {
      setImportingBulk(false);
    }
  };

  const handleCreateManual = () => {
    const blank = buildPaperPayload([
      {
        id: `q-${Date.now()}-1`,
        questionText: '',
        options: ['', '', '', ''],
        correctIndex: 0,
        isDeleted: false,
      },
    ]);
    setEditingPaper(blank);
  };

  const handleSaveEditor = async (updated: ExamPaper) => {
    const exists = papers.some((p) => p.id === updated.id);
    if (exists) {
      await updateTestInFirestore(updated);
    } else {
      await publishTestToFirestore(updated);
    }
    await onRefreshPapers();
    setEditingPaper(null);
    setFeedback({
      type: 'success',
      text: `Saved "${updated.title}" successfully.`,
    });
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteTestFromFirestore(deleteTarget.id);
      await onRefreshPapers();
      setFeedback({
        type: 'success',
        text: `Deleted "${deleteTarget.title}" from Firestore.`,
      });
      setDeleteTarget(null);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Delete failed.',
      });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AdminAccess>
      {({ userEmail, getFreshToken, onSignOut }) => (
        <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
          {/* Admin Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Admin Paper Studio
              </h1>
              <p className="mt-0.5 text-sm text-slate-600">
                Signed in as <span className="font-semibold text-slate-800">{userEmail}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>

          {feedback && (
            <div
              className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                feedback.type === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-rose-200 bg-rose-50 text-rose-900'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          {editingPaper ? (
            <PaperEditor
              initialPaper={editingPaper}
              onSave={handleSaveEditor}
              onCancel={() => setEditingPaper(null)}
            />
          ) : (
            <>
              {/* Shared Paper Settings + Creation Modes */}
              <section className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-bold text-slate-900">
                    Create or Upload New Paper
                  </h2>
                  <button
                    type="button"
                    onClick={handleCreateManual}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                  >
                    <PlusCircle className="h-4 w-4" />
                    Create Paper Manually
                  </button>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Paper Title
                  </label>
                  <input
                    type="text"
                    value={examTitle}
                    onChange={(e) => setExamTitle(e.target.value)}
                    placeholder="e.g. RSSB CET Graduation 2024 — Shift I Official Paper"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900"
                  />
                </div>

                <PaperSettingsForm
                  {...settings}
                  onChange={(patch) => setSettings((prev) => ({ ...prev, ...patch }))}
                />

                {/* Upload Mode Tabs */}
                <div className="border-t border-slate-200 pt-5">
                  <div className="mb-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab('pdf')}
                      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold ${
                        activeTab === 'pdf'
                          ? 'bg-blue-700 text-white'
                          : 'border border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      <FileUp className="h-4 w-4" />
                      PDF + Answer Key Upload (AI)
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('bulk')}
                      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold ${
                        activeTab === 'bulk'
                          ? 'bg-blue-700 text-white'
                          : 'border border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      <FileSpreadsheet className="h-4 w-4" />
                      Bulk JSON / CSV Import
                    </button>
                  </div>

                  {activeTab === 'pdf' ? (
                    <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/60 p-5">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-slate-700">
                            Question Paper (PDF) *
                          </label>
                          <input
                            type="file"
                            accept="application/pdf"
                            onChange={(e) => setPdfFile(e.target.files?.[0] ?? null)}
                            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-slate-700">
                            Official Answer Key (JPG / PNG / WebP)
                          </label>
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={(e) => setKeyFile(e.target.files?.[0] ?? null)}
                            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-slate-700">
                          Gemini API Key (Optional Override — use if Netlify env key fails)
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="password"
                            value={customGeminiKey}
                            onChange={(e) => {
                              const val = e.target.value;
                              setCustomGeminiKey(val);
                              try {
                                localStorage.setItem('quiz_raj_admin_gemini_key', val);
                              } catch {
                                // ignore
                              }
                            }}
                            placeholder="AIzaSy... (leave blank to use Netlify server key)"
                            className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono-score text-xs text-slate-900"
                          />
                          {customGeminiKey && (
                            <button
                              type="button"
                              onClick={() => {
                                setCustomGeminiKey('');
                                try {
                                  localStorage.removeItem('quiz_raj_admin_gemini_key');
                                } catch {
                                  // ignore
                                }
                              }}
                              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-xs text-slate-500">
                          Combined size limit: 4 MB. Extracts Hindi/bilingual MCQs, match tables,
                          and deleted (*) keys.
                        </p>
                        <button
                          type="button"
                          disabled={uploadingPdf}
                          onClick={() => handlePdfUpload(getFreshToken)}
                          className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
                        >
                          {uploadingPdf && <Loader2 className="h-4 w-4 animate-spin" />}
                          {uploadingPdf ? 'Processing with Gemini...' : 'Extract & Publish'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/60 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-blue-200 bg-blue-50/70 p-3">
                        <div className="text-xs text-blue-900">
                          <strong>No API Key Needed:</strong> Copy this prompt, upload your PDF +
                          Answer Key in <strong>gemini.google.com</strong> or{' '}
                          <strong>ChatGPT</strong>, and paste the JSON result below.
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const promptText = `Extract all MCQs from the attached Question Paper PDF and match answers from the Answer Key. Return ONLY a JSON array:\n[{"questionText":"Hindi/bilingual question","options":["Opt A","Opt B","Opt C","Opt D"],"correctIndex":0,"isDeleted":false,"subject":"Rajasthan GK","explanation":""}]\nRules: correctIndex is 0=A,1=B,2=C,3=D. For deleted (*) questions set isDeleted:true, correctIndex:-1. For Match-the-Following include "matchTable":{"leftHeader":"सूची-I","rightHeader":"सूची-II","rows":[{"left":"...","right":"..."}]}.`;
                            navigator.clipboard?.writeText(promptText);
                            setPromptCopied(true);
                            window.setTimeout(() => setPromptCopied(false), 2500);
                          }}
                          className="rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
                        >
                          {promptCopied ? 'Copied Prompt!' : 'Copy AI Prompt'}
                        </button>
                      </div>

                      <div>
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                          <label className="text-xs font-semibold text-slate-700">
                            Upload .json / .csv File OR Paste Below (auto-detected)
                          </label>
                          <input
                            type="file"
                            accept=".json,.csv,application/json,text/csv"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              const text = await file.text();
                              setBulkInput(text);
                            }}
                            className="text-xs text-slate-600 file:mr-2 file:rounded-lg file:border file:border-slate-300 file:bg-white file:px-2.5 file:py-1 file:text-xs file:font-semibold file:text-slate-700 hover:file:bg-slate-50"
                          />
                        </div>
                        <textarea
                          rows={7}
                          value={bulkInput}
                          onChange={(e) => setBulkInput(e.target.value)}
                          placeholder='[{"questionText":"<b>प्रश्न</b>...","options":["A","B","C","D"],"correctIndex":0}]'
                          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono-score text-xs text-slate-900"
                        />
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-xs text-slate-500">
                          Supports 4 or 5 options (including <code>optionE</code>),{' '}
                          <code>&lt;b&gt;/&lt;u&gt;/&lt;i&gt;</code> tags, deleted <code>*</code>{' '}
                          answers, and <code>matchTable</code>.
                        </p>
                        <button
                          type="button"
                          disabled={importingBulk}
                          onClick={handleBulkImport}
                          className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
                        >
                          {importingBulk && <Loader2 className="h-4 w-4 animate-spin" />}
                          {importingBulk ? 'Publishing...' : 'Import & Publish'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </section>

              {/* Existing Papers Management */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Manage Papers ({papers.length})
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Edit any Firestore paper (old or new) or built-in sample paper.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={manageSearch}
                      onChange={(e) => setManageSearch(e.target.value)}
                      placeholder="Search paper title or exam..."
                      className="w-48 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
                    />
                    <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                      {(
                        [
                          { id: 'all', label: 'All' },
                          { id: 'firestore', label: 'Firestore' },
                          { id: 'pyq', label: 'PYQ' },
                          { id: 'mock', label: 'Mock' },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setManageFilter(tab.id)}
                          className={`rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                            manageFilter === tab.id
                              ? 'bg-blue-700 text-white'
                              : 'text-slate-600 hover:bg-white'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 divide-y divide-slate-200">
                  {papers
                    .filter((p) => {
                      if (manageFilter === 'firestore' && p.source !== 'firestore') return false;
                      if (manageFilter === 'pyq' && p.category !== 'pyq') return false;
                      if (manageFilter === 'mock' && p.category !== 'mock') return false;
                      const q = manageSearch.trim().toLowerCase();
                      if (q) {
                        return (
                          p.title.toLowerCase().includes(q) ||
                          p.examName.toLowerCase().includes(q) ||
                          p.board.toLowerCase().includes(q)
                        );
                      }
                      return true;
                    })
                    .map((paper) => (
                    <div
                      key={paper.id}
                      className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                          <span className="rounded bg-blue-50 px-2 py-0.5 text-blue-700">
                            {paper.board}
                          </span>
                          <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700">
                            {paper.examName}
                          </span>
                          <span className="rounded bg-slate-100 px-2 py-0.5 uppercase text-slate-600">
                            {paper.category}
                          </span>
                          <span
                            className={`rounded px-2 py-0.5 ${
                              paper.source === 'firestore'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-amber-50 text-amber-800'
                            }`}
                          >
                            {paper.source === 'firestore' ? 'Firestore' : 'Built-in Sample'}
                          </span>
                        </div>
                        <div className="mt-1 truncate text-sm font-bold text-slate-900">
                          {paper.title}
                        </div>
                        <div className="mt-0.5 font-mono-score text-xs text-slate-500">
                          {paper.questions.length} Qs • {paper.durationMinutes} min • Option E:{' '}
                          {paper.hasOptionE ? 'ON' : 'OFF'}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onPreviewPaper(paper)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          <Play className="h-3.5 w-3.5" />
                          Take
                        </button>

                        <button
                          type="button"
                          onClick={() => setEditingPaper(paper)}
                          className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit Paper / Edit Questions
                        </button>

                        {paper.source === 'firestore' && (
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(paper)}
                            className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* Confirm Delete Modal */}
          {deleteTarget && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
              <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
                <h3 className="text-lg font-bold text-slate-900">Delete Paper?</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Are you sure you want to permanently delete{' '}
                  <strong className="text-slate-900">{deleteTarget.title}</strong> from Firestore?
                </p>
                <div className="mt-6 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(null)}
                    className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={deleting}
                    onClick={confirmDelete}
                    className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700 disabled:opacity-50"
                  >
                    {deleting ? 'Deleting...' : 'Confirm Delete'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </AdminAccess>
  );
};
