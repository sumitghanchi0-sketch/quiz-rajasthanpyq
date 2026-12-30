import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  getDocs,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  type Firestore,
} from 'firebase/firestore';
import type { ExamPaper } from '../types/exam';
import { SAMPLE_PAPERS } from '../data/samplePapers';

// Preserves Firebase configuration via PUBLIC_ env vars with existing project fallback
const firebaseConfig = {
  apiKey: import.meta.env.PUBLIC_FIREBASE_API_KEY || 'AIzaSyB-hEbmgZlNDovsqmeJA-nYv1WF5Bhr14o',
  authDomain:
    import.meta.env.PUBLIC_FIREBASE_AUTH_DOMAIN || 'rpsc-rssb-old-paper.firebaseapp.com',
  projectId: import.meta.env.PUBLIC_FIREBASE_PROJECT_ID || 'rpsc-rssb-old-paper',
  storageBucket:
    import.meta.env.PUBLIC_FIREBASE_STORAGE_BUCKET || 'rpsc-rssb-old-paper.firebasestorage.app',
  messagingSenderId: import.meta.env.PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '795936480495',
  appId:
    import.meta.env.PUBLIC_FIREBASE_APP_ID || '1:795936480495:web:f34448a1407a59e5f48f1a',
};

const TESTS_COLLECTION = 'tests';
const SAMPLE_EDITS_STORAGE_KEY = 'quiz_raj_sample_paper_edits_v1';
const CUSTOM_EXAMS_STORAGE_KEY = 'quiz_raj_custom_exams_v1';

let dbInstance: Firestore | null = null;

function isFirebaseConfigured(): boolean {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
}

function getDb(): Firestore | null {
  if (!isFirebaseConfigured()) return null;
  if (dbInstance) return dbInstance;
  const app: FirebaseApp =
    getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
  dbInstance = getFirestore(app);
  return dbInstance;
}

export function getSamplePapersWithLocalEdits(): ExamPaper[] {
  try {
    const raw = localStorage.getItem(SAMPLE_EDITS_STORAGE_KEY);
    if (!raw) return SAMPLE_PAPERS;
    const overrides = JSON.parse(raw) as Record<string, ExamPaper>;
    return SAMPLE_PAPERS.map((paper) =>
      overrides[paper.id] ? { ...overrides[paper.id], source: 'sample' } : paper
    );
  } catch {
    return SAMPLE_PAPERS;
  }
}

export function saveSamplePaperLocalEdit(paper: ExamPaper): void {
  try {
    const raw = localStorage.getItem(SAMPLE_EDITS_STORAGE_KEY);
    const overrides: Record<string, ExamPaper> = raw ? JSON.parse(raw) : {};
    overrides[paper.id] = {
      ...paper,
      source: 'sample',
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(SAMPLE_EDITS_STORAGE_KEY, JSON.stringify(overrides));
  } catch {
    // Ignore storage quota errors
  }
}

export function getStoredCustomExams(): { RSSB: string[]; RPSC: string[] } {
  try {
    const raw = localStorage.getItem(CUSTOM_EXAMS_STORAGE_KEY);
    if (!raw) return { RSSB: [], RPSC: [] };
    const parsed = JSON.parse(raw) as { RSSB?: string[]; RPSC?: string[] };
    return {
      RSSB: Array.isArray(parsed.RSSB) ? parsed.RSSB : [],
      RPSC: Array.isArray(parsed.RPSC) ? parsed.RPSC : [],
    };
  } catch {
    return { RSSB: [], RPSC: [] };
  }
}

export function saveCustomExamName(board: 'RSSB' | 'RPSC', examName: string): void {
  const clean = examName.trim();
  if (!clean) return;
  try {
    const current = getStoredCustomExams();
    if (!current[board].includes(clean)) {
      current[board].push(clean);
      localStorage.setItem(CUSTOM_EXAMS_STORAGE_KEY, JSON.stringify(current));
    }
  } catch {
    // Ignore storage errors
  }
}

function stripUndefined<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefined(item)) as unknown as T;
  }
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = stripUndefined(v);
      }
    }
    return out as T;
  }
  return value;
}

function normalizeFirestorePaper(
  id: string,
  raw: Record<string, unknown>
): ExamPaper {
  const title = String(raw.title ?? 'Untitled Paper');
  const board = raw.board === 'RPSC' ? 'RPSC' : 'RSSB';

  const rawCategory = raw.category ?? raw.contentType;
  const inferredCategory =
    rawCategory === 'pyq' || rawCategory === 'mock'
      ? rawCategory
      : /20\d{2}|shift|sift|pyq|official/i.test(title)
        ? 'pyq'
        : 'mock';

  const rawExamName = raw.examName ? String(raw.examName).trim() : '';
  const inferredExamName =
    rawExamName ||
    (/cet.*(10\+2|12th|senior)/i.test(title)
      ? 'CET Senior Secondary (12th)'
      : /cet.*grad/i.test(title)
        ? 'CET Graduation Level'
        : board === 'RPSC'
          ? 'RAS Pre'
          : 'Patwari');

  const rawQuestions = Array.isArray(raw.questions) ? raw.questions : [];
  let detectedOptionEFromQuestions = false;

  const questions = rawQuestions.map((item, idx) => {
    const q = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
    const rawOpts = Array.isArray(q.options) ? q.options.map((o) => String(o ?? '')) : [];
    if (rawOpts.length >= 5) detectedOptionEFromQuestions = true;
    const options = rawOpts.slice(0, 4);
    while (options.length < 4) options.push('');

    const correctIndex = typeof q.correctIndex === 'number' ? q.correctIndex : 0;
    const isDeleted = Boolean(q.isDeleted) || correctIndex === -1;

    return {
      id: String(q.id ?? (q.questionNumber ? `q-${q.questionNumber}` : `q-${idx + 1}`)),
      questionText: String(q.questionText ?? q.text ?? ''),
      options,
      correctIndex: isDeleted ? -1 : correctIndex,
      isDeleted,
      subject: q.subject ? String(q.subject) : undefined,
      explanation: q.explanation ? String(q.explanation) : undefined,
      matchTable:
        q.matchTable && typeof q.matchTable === 'object'
          ? (q.matchTable as ExamPaper['questions'][number]['matchTable'])
          : undefined,
    };
  });

  const rawMarking = (
    raw.marking && typeof raw.marking === 'object' ? raw.marking : {}
  ) as Record<string, unknown>;

  return {
    id,
    title,
    category: inferredCategory,
    board,
    examName: inferredExamName,
    year:
      typeof raw.year === 'number'
        ? raw.year
        : typeof raw.examYear === 'number'
          ? raw.examYear
          : undefined,
    shiftOrDate: raw.shiftOrDate
      ? String(raw.shiftOrDate)
      : raw.paperShift
        ? String(raw.paperShift)
        : undefined,
    durationMinutes: Number(raw.durationMinutes ?? raw.timeMinutes ?? 180),
    hasOptionE: Boolean(
      raw.hasOptionE ?? raw.enableOptionE ?? detectedOptionEFromQuestions
    ),
    marking: {
      positiveMarks: Number(rawMarking.positiveMarks ?? raw.marksPerCorrect ?? 2),
      negativeMarkingEnabled: Boolean(
        rawMarking.negativeMarkingEnabled ?? raw.negativeMarkingEnabled ?? true
      ),
      negativeMarks: Number(rawMarking.negativeMarks ?? raw.negativeMarks ?? 0.66),
      deletedBonusEnabled: Boolean(rawMarking.deletedBonusEnabled ?? true),
    },
    questions,
    source: 'firestore',
    createdAt: raw.createdAt ? String(raw.createdAt) : undefined,
    updatedAt: raw.updatedAt ? String(raw.updatedAt) : undefined,
  };
}

export async function fetchFirestoreTests(): Promise<{
  papers: ExamPaper[];
  fromFirestore: boolean;
  error?: string;
}> {
  const db = getDb();
  if (!db) {
    return {
      papers: getSamplePapersWithLocalEdits(),
      fromFirestore: false,
    };
  }

  try {
    const snapshot = await getDocs(collection(db, TESTS_COLLECTION));
    const firestorePapers: ExamPaper[] = snapshot.docs.map((d) =>
      normalizeFirestorePaper(d.id, d.data() as Record<string, unknown>)
    );

    if (firestorePapers.length === 0) {
      return {
        papers: getSamplePapersWithLocalEdits(),
        fromFirestore: true,
      };
    }

    // Merge Firestore tests with sample papers (Firestore takes priority by id)
    const firestoreIds = new Set(firestorePapers.map((p) => p.id));
    const sampleFallback = getSamplePapersWithLocalEdits().filter(
      (p) => !firestoreIds.has(p.id)
    );
    return {
      papers: [...firestorePapers, ...sampleFallback],
      fromFirestore: true,
    };
  } catch (err) {
    return {
      papers: getSamplePapersWithLocalEdits(),
      fromFirestore: false,
      error: err instanceof Error ? err.message : 'Unable to reach Firestore',
    };
  }
}

export async function publishTestToFirestore(paper: ExamPaper): Promise<ExamPaper> {
  const now = new Date().toISOString();
  const payload = stripUndefined<ExamPaper>({
    ...paper,
    id: paper.id || `test-${Date.now()}`,
    source: 'firestore',
    createdAt: paper.createdAt || now,
    updatedAt: now,
  });

  const db = getDb();
  if (!db) {
    throw new Error(
      'Firebase Firestore is not configured in environment variables (PUBLIC_FIREBASE_API_KEY / PUBLIC_FIREBASE_PROJECT_ID).'
    );
  }

  await setDoc(doc(db, TESTS_COLLECTION, payload.id), payload);
  return payload;
}

export async function updateTestInFirestore(paper: ExamPaper): Promise<ExamPaper> {
  if (paper.source === 'sample') {
    saveSamplePaperLocalEdit(paper);
    return { ...paper, source: 'sample', updatedAt: new Date().toISOString() };
  }

  const db = getDb();
  if (!db) {
    throw new Error('Firebase Firestore is not configured.');
  }

  const updated = stripUndefined<ExamPaper>({
    ...paper,
    updatedAt: new Date().toISOString(),
  });
  await updateDoc(doc(db, TESTS_COLLECTION, paper.id), { ...updated });
  return updated;
}

export async function deleteTestFromFirestore(paperId: string): Promise<void> {
  const db = getDb();
  if (!db) {
    throw new Error('Firebase Firestore is not configured.');
  }
  await deleteDoc(doc(db, TESTS_COLLECTION, paperId));
}
