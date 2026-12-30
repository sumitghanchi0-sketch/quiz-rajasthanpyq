import type { ExamEvaluationResult, ExamPaper, Question } from '../types/exam';

export interface AttemptRecord {
  id: string;
  paperId: string;
  paperTitle: string;
  board: string;
  examName: string;
  category: 'mock' | 'pyq';
  totalScore: number;
  maxMarks: number;
  accuracyPercent: number;
  correctCount: number;
  wrongCount: number;
  optionECount: number;
  skippedCount: number;
  timeTakenSeconds: number;
  completedAt: string;
}

export interface BookmarkedQuestion {
  key: string; // `${paperId}::${question.id}`
  paperId: string;
  paperTitle: string;
  board: string;
  examName: string;
  question: Question;
  savedAt: string;
}

function getStorageKey(base: string, uid?: string | null): string {
  return uid ? `${base}_${uid}` : `${base}_guest`;
}

const ATTEMPTS_BASE = 'quiz_raj_attempts_v1';
const BOOKMARKS_BASE = 'quiz_raj_bookmarks_v1';

export function loadAttemptHistory(uid?: string | null): AttemptRecord[] {
  try {
    const raw = localStorage.getItem(getStorageKey(ATTEMPTS_BASE, uid));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAttemptRecord(
  paper: ExamPaper,
  result: ExamEvaluationResult,
  uid?: string | null
): AttemptRecord[] {
  const record: AttemptRecord = {
    id: `att-${Date.now()}`,
    paperId: paper.id,
    paperTitle: paper.title,
    board: paper.board,
    examName: paper.examName,
    category: paper.category,
    totalScore: result.totalScore,
    maxMarks: result.maxMarks,
    accuracyPercent: result.accuracyPercent,
    correctCount: result.correctCount,
    wrongCount: result.wrongCount,
    optionECount: result.optionECount,
    skippedCount: result.skippedCount,
    timeTakenSeconds: result.timeTakenSeconds,
    completedAt: new Date().toISOString(),
  };
  const existing = loadAttemptHistory(uid);
  const next = [record, ...existing].slice(0, 100);
  try {
    localStorage.setItem(getStorageKey(ATTEMPTS_BASE, uid), JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
  return next;
}

export function loadBookmarks(uid?: string | null): BookmarkedQuestion[] {
  try {
    const raw = localStorage.getItem(getStorageKey(BOOKMARKS_BASE, uid));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function toggleBookmarkQuestion(
  paper: ExamPaper,
  question: Question,
  uid?: string | null
): { bookmarks: BookmarkedQuestion[]; isBookmarked: boolean } {
  const key = `${paper.id}::${question.id}`;
  const existing = loadBookmarks(uid);
  const exists = existing.some((b) => b.key === key);

  let next: BookmarkedQuestion[];
  if (exists) {
    next = existing.filter((b) => b.key !== key);
  } else {
    next = [
      {
        key,
        paperId: paper.id,
        paperTitle: paper.title,
        board: paper.board,
        examName: paper.examName,
        question,
        savedAt: new Date().toISOString(),
      },
      ...existing,
    ].slice(0, 200);
  }

  try {
    localStorage.setItem(getStorageKey(BOOKMARKS_BASE, uid), JSON.stringify(next));
  } catch {
    // ignore
  }

  return { bookmarks: next, isBookmarked: !exists };
}
