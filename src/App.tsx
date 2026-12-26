import { useCallback, useEffect, useState } from 'react';
import type { ExamPaper, QuestionResponse } from './types/exam';
import { fetchFirestoreTests } from './services/firebase';
import { TopNav, type AppRoute } from './components/TopNav';
import { StudentHome } from './components/StudentHome';
import { PyqExplorer } from './components/PyqExplorer';
import { PreTestInstructions } from './components/PreTestInstructions';
import { MockTestRunner } from './components/MockTestRunner';
import { ResultScreen } from './components/ResultScreen';
import { AdminPanel } from './components/AdminPanel';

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
  return 'home';
}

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

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <TopNav
        currentRoute={route}
        onNavigate={navigate}
        onStartPractice={handleStartPractice}
        isRunnerActive={stage === 'running'}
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
            onSubmit={(responses, taken) => {
              setSubmittedResponses(responses);
              setTimeTakenSeconds(taken);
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
          <ResultScreen
            paper={selectedPaper}
            responses={submittedResponses}
            timeTakenSeconds={timeTakenSeconds}
            onRetake={() => setStage('instructions')}
            onBackHome={() => {
              setSelectedPaper(null);
              setStage('browse');
            }}
          />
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
          <PyqExplorer papers={papers} onSelectPaper={handleSelectPaper} />
        )}

        {stage === 'browse' && route === 'admin' && (
          <AdminPanel
            papers={papers}
            onRefreshPapers={loadPapers}
            onPreviewPaper={handleSelectPaper}
          />
        )}
      </main>
    </div>
  );
}

export default App;
