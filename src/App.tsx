import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { Loader2 } from 'lucide-react';
import type { ExamPaper, Question, QuestionResponse } from './types/exam';
import { fetchFirestoreTests } from './services/firebase';
import { evaluateExam } from './utils/scoring';
import {
  loadAttemptHistory,
  loadBookmarks,
  saveAttemptRecord,
  toggleBookmarkQuestion,
  type AttemptRecord,
  type BookmarkedQuestion,
} from './services/studentProgress';
import {
  signOutStudent,
  subscribeStudentAuth,
  type StudentUser,
} from './services/studentAuth';
import { TopNav, type AppRoute } from './components/TopNav';
import { StudentHome } from './components/StudentHome';
import { PreTestInstructions } from './components/PreTestInstructions';
import { MockTestRunner } from './components/MockTestRunner';
import { StudentAuthModal } from './components/StudentAuthModal';

// Code-split secondary routes for faster initial student load
const PyqExplorer = lazy(() =>
  import('./components/PyqExplorer').then((m) => ({ default: m.PyqExplorer }))
);
const ResultScreen = lazy(() =>
  import('./components/ResultScreen').then((m) => ({ default: m.ResultScreen }))
);
const AdminPanel = lazy(() =>
  import('./components/AdminPanel').then((m) => ({ default: m.AdminPanel }))
);
const StudentHistoryView = lazy(() =>
  import('./components/StudentHistoryView').then((m) => ({ default: m.StudentHistoryView }))
);

type ExamStage = 'browse' | 'instructions' | 'running' | 'result';

function getInitialRoute(): AppRoute {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash || '';
  if (
    path.startsWith('/admin') ||
    hash.includes('invite_token=') ||
    hash.includes('recovery_token=')
  ) {
    return 'admin';
  }
  if (path.startsWith('/pyq')) {
    return 'pyq';
  }
  if (path.startsWith('/progress')) {
    return 'progress';
  }
  return 'home';
}

const LazyFallback = () => (
  <div className="flex items-center justify-center py-20">
    <Loader2 className="h-7 w-7 animate-spin text-blue-700" />
  </div>
);

export function App() {
  const [route, setRoute] = useState<AppRoute>(getInitialRoute);
  const [stage, setStage] = useState<ExamStage>('browse');
  const [papers, setPapers] = useState<ExamPaper[]>([]);
  const [fromFirestore, setFromFirestore] = useState(false);
  const [loading, setLoading] = useState(true);

  const [selectedPaper, setSelectedPaper] = useState<ExamPaper | null>(null);
  const [submittedResponses, setSubmittedResponses] = useState<Record<string, QuestionResponse>>(
    {}
  );
  const [timeTakenSeconds, setTimeTakenSeconds] = useState(0);

  const [studentUser, setStudentUser] = useState<StudentUser | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [attempts, setAttempts] = useState<AttemptRecord[]>(() => loadAttemptHistory(null));
  const [bookmarks, setBookmarks] = useState<BookmarkedQuestion[]>(() => loadBookmarks(null));

  useEffect(() => {
    const unsub = subscribeStudentAuth((user) => {
      setStudentUser(user);
      setAttempts(loadAttemptHistory(user?.uid));
      setBookmarks(loadBookmarks(user?.uid));
    });
    return () => unsub();
  }, []);

  const loadPapers = useCallback(async () => {
    setLoading(true);
    const res = await fetchFirestoreTests();
    setPapers(res.papers);
    setFromFirestore(res.fromFirestore);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadPapers();
  }, [loadPapers]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(getInitialRoute());
      setStage('browse');
      setSelectedPaper(null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextRoute: AppRoute) => {
    setStage('browse');
    setSelectedPaper(null);

    if (nextRoute === 'marking') {
      setRoute('home');
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', '/');
      }
      window.setTimeout(() => {
        document.getElementById('marking-scheme')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }

    setRoute(nextRoute);
    const targetPath = nextRoute === 'home' ? '/' : `/${nextRoute}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPaper = (paper: ExamPaper) => {
    setSelectedPaper(paper);
    setStage('instructions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartPractice = () => {
    const firstMock = papers.find((p) => p.category === 'mock') ?? papers[0];
    if (firstMock) {
      handleSelectPaper(firstMock);
    } else {
      navigate('home');
    }
  };

  const bookmarkedQuestionIdsForSelected = useMemo(() => {
    if (!selectedPaper) return new Set<string>();
    return new Set(
      bookmarks.filter((b) => b.paperId === selectedPaper.id).map((b) => b.question.id)
    );
  }, [bookmarks, selectedPaper]);

  const handleToggleBookmark = (question: Question) => {
    if (!selectedPaper) return;
    const res = toggleBookmarkQuestion(selectedPaper, question, studentUser?.uid);
    setBookmarks(res.bookmarks);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <TopNav
        currentRoute={route}
        onNavigate={navigate}
        onStartPractice={handleStartPractice}
        isRunnerActive={stage === 'running'}
        studentUser={studentUser}
        onOpenStudentLogin={() => setAuthModalOpen(true)}
        onSignOutStudent={() => signOutStudent()}
      />

      <main>
        {stage === 'instructions' && selectedPaper && (
          <PreTestInstructions
            paper={selectedPaper}
            onStart={() => setStage('running')}
            onBack={() => {
              setSelectedPaper(null);
              setStage('browse');
            }}
          />
        )}

        {stage === 'running' && selectedPaper && (
          <MockTestRunner
            paper={selectedPaper}
            bookmarkedQuestionIds={bookmarkedQuestionIdsForSelected}
            onToggleBookmark={handleToggleBookmark}
            onSubmit={(responses, taken) => {
              setSubmittedResponses(responses);
              setTimeTakenSeconds(taken);
              const evaluated = evaluateExam(selectedPaper, responses, taken);
              const updatedAttempts = saveAttemptRecord(
                selectedPaper,
                evaluated,
                studentUser?.uid
              );
              setAttempts(updatedAttempts);
              setStage('result');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onExit={() => {
              setSelectedPaper(null);
              setStage('browse');
            }}
          />
        )}

        {stage === 'result' && selectedPaper && (
          <Suspense fallback={<LazyFallback />}>
            <ResultScreen
              paper={selectedPaper}
              responses={submittedResponses}
              timeTakenSeconds={timeTakenSeconds}
              bookmarkedQuestionIds={bookmarkedQuestionIdsForSelected}
              onToggleBookmark={handleToggleBookmark}
              onRetake={() => setStage('instructions')}
              onBackHome={() => {
                setSelectedPaper(null);
                setStage('browse');
              }}
            />
          </Suspense>
        )}

        {stage === 'browse' && route === 'home' && (
          <StudentHome
            papers={papers}
            fromFirestore={fromFirestore}
            loading={loading}
            onRefresh={loadPapers}
            onSelectPaper={handleSelectPaper}
            onOpenPyqExplorer={() => navigate('pyq')}
          />
        )}

        {stage === 'browse' && route === 'pyq' && (
          <Suspense fallback={<LazyFallback />}>
            <PyqExplorer papers={papers} onSelectPaper={handleSelectPaper} />
          </Suspense>
        )}

        {stage === 'browse' && route === 'progress' && (
          <Suspense fallback={<LazyFallback />}>
            <StudentHistoryView
              attempts={attempts}
              bookmarks={bookmarks}
              onRemoveBookmark={(bm) => {
                const res = toggleBookmarkQuestion(
                  {
                    id: bm.paperId,
                    title: bm.paperTitle,
                    board: bm.board as 'RSSB' | 'RPSC',
                    examName: bm.examName,
                    category: 'pyq',
                    durationMinutes: 60,
                    hasOptionE: false,
                    marking: {
                      positiveMarks: 2,
                      negativeMarkingEnabled: true,
                      negativeMarks: 0.66,
                      deletedBonusEnabled: true,
                    },
                    questions: [],
                  },
                  bm.question,
                  studentUser?.uid
                );
                setBookmarks(res.bookmarks);
              }}
              studentEmail={studentUser?.email}
              onOpenLogin={() => setAuthModalOpen(true)}
            />
          </Suspense>
        )}

        {stage === 'browse' && route === 'admin' && (
          <Suspense fallback={<LazyFallback />}>
            <AdminPanel
              papers={papers}
              onRefreshPapers={loadPapers}
              onPreviewPaper={handleSelectPaper}
            />
          </Suspense>
        )}
      </main>

      <StudentAuthModal open={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </div>
  );
}

export default App;
