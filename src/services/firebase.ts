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
    const firestorePapers: ExamPaper[] = snapshot.docs.map((d) => {
      const data = d.data() as Omit<ExamPaper, 'id'>;
      return {
        ...data,
        id: d.id,
        source: 'firestore',
      };
    });

    if (firestorePapers.length === 0) {
      return {
        papers: getSamplePapersWithLocalEdits(),
        fromFirestore: true,
      };
    }

    // Merge Firestore tests with sample papers (Firestore first)
    const sampleFallback = getSamplePapersWithLocalEdits();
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
  const payload: ExamPaper = {
    ...paper,
    id: paper.id || `test-${Date.now()}`,
    source: 'firestore',
    createdAt: paper.createdAt || now,
    updatedAt: now,
  };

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

  const updated: ExamPaper = {
    ...paper,
    updatedAt: new Date().toISOString(),
  };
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
