import { hasSelectedOptions } from './lib/answers';
import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { ConfirmDialog } from './components/ConfirmDialog';
import { DashboardView } from './components/DashboardView';
import { Header, type AppView } from './components/Header';
import { QuizView } from './components/QuizView';
import type { PendingTopicQuizContext } from './components/TheoryStudyView';
import { TopicPrepModal } from './components/TopicPrepModal';
import { CURATED_EXAM_PAPERS, resolveCuratedExamQuestions } from './data/curatedExams';
import { ALL_QUESTIONS, QUESTION_MAP } from './data/questions';
import { TOPIC_MAP } from './data/topics';
import { useProgressStore, type StartSessionInput } from './hooks/useProgressStore';
import {
  matchesBankFilter,
  selectQuestionsForMockExam,
  selectQuestionsForPractice,
} from './lib/quizEngine';
import type {
  CuratedExamPaper,
  DifficultyFilter,
  Question,
  QuestionBankFilter,
  QuestionStatusFilter,
  TopicId,
} from './types/quiz';

const ExamPapersView = lazy(() =>
  import('./components/ExamPapersView').then((m) => ({ default: m.ExamPapersView }))
);
const ExamSetupView = lazy(() =>
  import('./components/ExamSetupView').then((m) => ({ default: m.ExamSetupView }))
);
const StudyHubView = lazy(() =>
  import('./components/StudyHubView').then((m) => ({ default: m.StudyHubView }))
);
const ProgressView = lazy(() =>
  import('./components/ProgressView').then((m) => ({ default: m.ProgressView }))
);
const SummaryView = lazy(() =>
  import('./components/SummaryView').then((m) => ({ default: m.SummaryView }))
);
const ShortcutsModal = lazy(() =>
  import('./components/ShortcutsModal').then((m) => ({ default: m.ShortcutsModal }))
);
const TheoryStudyView = lazy(() =>
  import('./components/TheoryStudyView').then((m) => ({ default: m.TheoryStudyView }))
);

function ViewLoadingFallback() {
  return (
    <div
      className="mx-auto max-w-6xl space-y-4 px-4 py-8 sm:px-6"
      aria-busy="true"
      aria-label="Đang tải nội dung"
    >
      <div className="h-8 w-64 animate-pulse rounded-lg bg-[var(--bg-subtle)]" />
      <div className="h-4 w-96 max-w-full animate-pulse rounded bg-[var(--bg-subtle)]" />
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="h-36 animate-pulse rounded-xl bg-[var(--bg-subtle)]" />
        <div className="h-36 animate-pulse rounded-xl bg-[var(--bg-subtle)]" />
      </div>
    </div>
  );
}

export default function App() {
  const {
    store,
    storageWarning,
    startSession,
    selectOption,
    checkAnswer,
    setCurrentIndex,
    toggleFlag,
    revealHint,
    markTheoryStudied,
    toggleBookmark,
    tickExamTimer,
    finishActiveSession,
    restartActiveSession,
    discardActiveSession,
    updatePreferences,
    resetAllProgress,
    exportBackup,
    importBackup,
  } = useProgressStore();

  const [view, setView] = useState<AppView>('dashboard');
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [studyHubKeyword, setStudyHubKeyword] = useState('');
  const [theoryTopicId, setTheoryTopicId] = useState<TopicId>('MAD-MVP');
  const [prepTopicInput, setPrepTopicInput] = useState<{
    sessionInput: StartSessionInput;
    context: PendingTopicQuizContext;
  } | null>(null);
  const [guidedTheoryQuiz, setGuidedTheoryQuiz] = useState<{
    sessionInput: StartSessionInput;
    context: PendingTopicQuizContext;
  } | null>(null);
  const [pendingSession, setPendingSession] = useState<StartSessionInput | null>(null);
  const [showDiscardConfirm, setShowDiscardConfirm] = useState(false);

  const hasConfirmOpen =
    pendingSession !== null || showDiscardConfirm || prepTopicInput !== null;

  // Auto-transition to summary view when an active exam completes (e.g., timer hits 00:00)
  useEffect(() => {
    if (view === 'quiz' && store.activeSession?.completed) {
      setView('summary');
    }
  }, [view, store.activeSession?.completed]);

  // Redirect safely to dashboard if activeSession disappears while on quiz/summary
  useEffect(() => {
    if ((view === 'quiz' || view === 'summary') && !store.activeSession) {
      setView('dashboard');
    }
  }, [view, store.activeSession]);

  // Global '?' shortcut when outside quiz view and no confirm modal is open
  useEffect(() => {
    if (view === 'quiz' || hasConfirmOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === '?') {
        e.preventDefault();
        setShowShortcuts((prev) => !prev);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [view, hasConfirmOpen]);

  const launchOrConfirmSession = useCallback(
    (input: StartSessionInput) => {
      if (input.questions.length === 0) return;
      const hasUnfinished = Boolean(store.activeSession && !store.activeSession.completed);
      if (hasUnfinished) {
        setPendingSession(input);
        return;
      }
      startSession(input);
      setView('quiz');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [store.activeSession, startSession]
  );

  const handleConfirmOverwriteSession = useCallback(() => {
    if (!pendingSession) return;
    startSession(pendingSession);
    setPendingSession(null);
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pendingSession, startSession]);

  const buildTopicPracticePayload = useCallback(
    (
      topicId: TopicId,
      difficultyFilter: DifficultyFilter = 'all',
      statusFilter: QuestionStatusFilter = 'all',
      bankFilter: QuestionBankFilter = store.preferences.selectedBank
    ) => {
      const topic = TOPIC_MAP[topicId];
      const questions = selectQuestionsForPractice(ALL_QUESTIONS, {
        bankFilter,
        topicId,
        difficultyFilter,
        statusFilter,
        questionStats: store.questionStats,
        bookmarks: store.bookmarks,
      });
      if (questions.length === 0) return null;
      const bankLabel =
        bankFilter === 'ptit-curated'
          ? 'Bộ 1 PTIT'
          : bankFilter === 'official-sources'
            ? 'Bộ 2 Nguồn chính thống'
            : bankFilter === 'high-yield'
              ? 'Chọn lọc ra thi (30 câu/chủ đề)'
              : 'Tất cả 2 bộ';
      return {
        sessionInput: {
          mode: 'practice' as const,
          title: `${topic.id}: ${topic.title}`,
          subtitle: `${questions.length} câu · ${bankLabel}`,
          questions,
          bankFilter,
          topicId,
          difficultyFilter,
        },
        context: {
          topicId,
          questionCount: questions.length,
          bankLabel,
        },
      };
    },
    [store.questionStats, store.bookmarks, store.preferences.selectedBank]
  );

  const handleRequestTopicPractice = useCallback(
    (
      topicId: TopicId,
      difficultyFilter: DifficultyFilter = 'all',
      statusFilter: QuestionStatusFilter = 'all',
      bankFilter: QuestionBankFilter = store.preferences.selectedBank
    ) => {
      const payload = buildTopicPracticePayload(
        topicId,
        difficultyFilter,
        statusFilter,
        bankFilter
      );
      if (!payload) return;
      setPrepTopicInput(payload);
    },
    [buildTopicPracticePayload, store.preferences.selectedBank]
  );

  const handleStartTopicPracticeDirect = useCallback(
    (
      topicId: TopicId,
      difficultyFilter: DifficultyFilter = 'all',
      statusFilter: QuestionStatusFilter = 'all',
      bankFilter: QuestionBankFilter = store.preferences.selectedBank
    ) => {
      const payload = buildTopicPracticePayload(
        topicId,
        difficultyFilter,
        statusFilter,
        bankFilter
      );
      if (!payload) return;
      setGuidedTheoryQuiz(null);
      launchOrConfirmSession(payload.sessionInput);
    },
    [buildTopicPracticePayload, store.preferences.selectedBank, launchOrConfirmSession]
  );

  const handleOpenTheory = useCallback((topicId?: TopicId) => {
    if (topicId) setTheoryTopicId(topicId);
    setGuidedTheoryQuiz(null);
    setView('theory');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStartKeywordPractice = useCallback(
    (
      keyword: string,
      topicId?: TopicId,
      bankFilter: QuestionBankFilter = store.preferences.selectedBank
    ) => {
      const questions = selectQuestionsForPractice(ALL_QUESTIONS, {
        bankFilter,
        topicId,
        keyword,
        difficultyFilter: 'all',
        statusFilter: 'all',
        questionStats: store.questionStats,
        bookmarks: store.bookmarks,
      });
      if (questions.length === 0) return;
      launchOrConfirmSession({
        mode: 'keyword',
        title: `Từ khóa: ${keyword}`,
        subtitle: `${questions.length} câu hỏi trọng tâm${topicId ? ` · ${topicId}` : ''}`,
        questions,
        bankFilter,
        topicId,
        keyword,
      });
    },
    [store.questionStats, store.bookmarks, store.preferences.selectedBank, launchOrConfirmSession]
  );

  const handleStartWrongReview = useCallback(
    (bankFilter: QuestionBankFilter = store.preferences.selectedBank) => {
      const questions = ALL_QUESTIONS.filter(
        (q) => store.questionStats[q.id]?.inWrongBank && matchesBankFilter(q, bankFilter)
      );
      if (questions.length === 0) return;
      launchOrConfirmSession({
        mode: 'wrong-review',
        title: 'Ôn tập Ngân hàng câu sai',
        subtitle: `${questions.length} câu từng trả lời chưa đúng`,
        questions,
        bankFilter,
        shuffleQuestions: true,
        shuffleOptions: true,
      });
    },
    [store.questionStats, store.preferences.selectedBank, launchOrConfirmSession]
  );

  const handleStartBookmarkReview = useCallback(
    (bankFilter: QuestionBankFilter = store.preferences.selectedBank) => {
      const bookmarkSet = new Set(store.bookmarks);
      const questions = ALL_QUESTIONS.filter(
        (q) => bookmarkSet.has(q.id) && matchesBankFilter(q, bankFilter)
      );
      if (questions.length === 0) return;
      launchOrConfirmSession({
        mode: 'bookmarked',
        title: 'Ôn tập Câu hỏi đã đánh dấu',
        subtitle: `${questions.length} câu bạn đã lưu để xem lại`,
        questions,
        bankFilter,
      });
    },
    [store.bookmarks, store.preferences.selectedBank, launchOrConfirmSession]
  );

  const handleStartCuratedExam = useCallback(
    (paper: CuratedExamPaper, mode: 'exam' | 'practice', shuffleQuestions: boolean) => {
      const questions = resolveCuratedExamQuestions(paper, QUESTION_MAP);
      if (questions.length === 0) return;
      launchOrConfirmSession({
        mode,
        title: `${paper.code} · ${paper.title}`,
        subtitle:
          mode === 'exam'
            ? `${questions.length} câu · ${paper.durationMinutes} phút · Bộ đề tuyển chọn`
            : `${questions.length} câu · Luyện giải thích ngay · Bộ đề tuyển chọn`,
        questions,
        examPaperId: paper.id,
        shuffleQuestions,
        shuffleOptions: mode === 'exam' ? true : store.preferences.shuffleOptions,
        timeLimitSeconds: mode === 'exam' ? paper.durationMinutes * 60 : undefined,
      });
    },
    [launchOrConfirmSession, store.preferences.shuffleOptions]
  );

  const completedExamPapersCount = useMemo(() => {
    const validPaperIds = new Set(CURATED_EXAM_PAPERS.map((p) => p.id));
    const completed = new Set<string>();
    for (const entry of store.history) {
      if (entry.examPaperId && validPaperIds.has(entry.examPaperId)) {
        completed.add(entry.examPaperId);
      }
    }
    return completed.size;
  }, [store.history]);

  const handleStartExam = useCallback(
    (config: {
      title: string;
      questionCount: number;
      durationMinutes: number;
      topicIds: TopicId[];
      bankFilter: QuestionBankFilter;
    }) => {
      const topicSet = new Set(config.topicIds);
      const pool = ALL_QUESTIONS.filter(
        (q) => topicSet.has(q.topicId) && matchesBankFilter(q, config.bankFilter)
      );
      const picked = selectQuestionsForMockExam(pool, config.questionCount);
      if (picked.length === 0) return;
      launchOrConfirmSession({
        mode: 'exam',
        title: config.title,
        subtitle: `${config.topicIds.length} chủ đề · ${config.durationMinutes} phút`,
        questions: picked,
        bankFilter: config.bankFilter,
        shuffleQuestions: true,
        shuffleOptions: true,
        timeLimitSeconds: config.durationMinutes * 60,
      });
    },
    [launchOrConfirmSession]
  );

  const handleStartFilteredPractice = useCallback(
    (title: string, questions: Question[]) => {
      if (questions.length === 0) return;
      launchOrConfirmSession({
        mode: 'practice',
        title,
        subtitle: `${questions.length} câu từ mục Tra cứu kiến thức`,
        questions,
      });
    },
    [launchOrConfirmSession]
  );

  const handleRetryWrongInSummary = useCallback(() => {
    const s = store.activeSession;
    if (!s) return;
    const retryQuestions = s.items
      .filter((item) => {
        const a = s.attempts[item.questionId];
        if (!a) return false;
        return a.isCorrect === false || !hasSelectedOptions(a);
      })
      .map((item) => QUESTION_MAP[item.questionId])
      .filter((q): q is Question => Boolean(q));
    if (retryQuestions.length === 0) return;

    startSession({
      mode: 'wrong-review',
      title: `Làm lại câu chưa đúng · ${s.title}`,
      subtitle: `${retryQuestions.length} câu sai hoặc bỏ trống ở phiên trước`,
      questions: retryQuestions,
      topicId: s.topicId,
      shuffleQuestions: true,
      shuffleOptions: true,
    });
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [store.activeSession, startSession]);

  const handleNavigate = useCallback(
    (next: AppView) => {
      if (next === 'quiz' && !store.activeSession) {
        setView('dashboard');
        return;
      }
      if (next === 'study-hub') {
        setStudyHubKeyword('');
      }
      if (next !== 'theory') {
        setGuidedTheoryQuiz(null);
      }
      setView(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [store.activeSession]
  );

  const resolvedView: AppView =
    (view === 'quiz' || view === 'summary') && !store.activeSession ? 'dashboard' : view;

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--accent-solid)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Chuyển đến nội dung chính
      </a>

      <Header
        currentView={resolvedView}
        onNavigate={handleNavigate}
        activeSession={store.activeSession}
        theme={store.preferences.theme}
        onToggleTheme={() =>
          updatePreferences({
            theme: store.preferences.theme === 'dark' ? 'light' : 'dark',
          })
        }
        onOpenShortcuts={() => setShowShortcuts(true)}
        studiedTheoryCount={(store.studiedTheoryTopics ?? []).length}
        completedExamPapersCount={completedExamPapersCount}
        totalExamPapersCount={CURATED_EXAM_PAPERS.length}
      />

      {storageWarning && (
        <div
          role="alert"
          className="border-b border-[var(--warning-border)] bg-[var(--warning-soft)] px-4 py-2 text-center text-xs font-medium text-[var(--warning)]"
        >
          <span className="inline-flex items-center gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            {storageWarning}
          </span>
        </div>
      )}

      <main id="main-content" className="flex-1">
        {resolvedView === 'dashboard' && (
          <DashboardView
            store={store}
            onSelectBank={(selectedBank) => updatePreferences({ selectedBank })}
            onStartTopicPractice={handleRequestTopicPractice}
            onStartKeywordPractice={handleStartKeywordPractice}
            onStartWrongReview={handleStartWrongReview}
            onStartBookmarkReview={handleStartBookmarkReview}
            onResumeSession={() => setView('quiz')}
            onDiscardSession={() => setShowDiscardConfirm(true)}
            onOpenExamPapers={() => setView('exam-papers')}
            onOpenExamSetup={() => setView('exam-setup')}
            onOpenTheory={handleOpenTheory}
            onTogglePreference={(key) =>
              updatePreferences({ [key]: !store.preferences[key] })
            }
          />
        )}

        {resolvedView === 'quiz' && store.activeSession && (
          <QuizView
            session={store.activeSession}
            bookmarks={store.bookmarks}
            autoShowExplanation={store.preferences.autoShowExplanation}
            isModalOpen={showShortcuts || hasConfirmOpen}
            onSelectOption={selectOption}
            onCheckAnswer={checkAnswer}
            onJump={setCurrentIndex}
            onToggleFlag={toggleFlag}
            onRevealHint={revealHint}
            onToggleBookmark={toggleBookmark}
            onFinishSession={() => {
              finishActiveSession();
              setView('summary');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onRestartSession={(reshuffle) => restartActiveSession(reshuffle)}
            onExitAndSave={() => setView('dashboard')}
            onTickExamTimer={tickExamTimer}
            onOpenShortcuts={() => setShowShortcuts(true)}
            onFilterByKeyword={(kw) => {
              setStudyHubKeyword(kw);
              setView('study-hub');
            }}
            onOpenTopicTheory={handleOpenTheory}
          />
        )}

        <Suspense fallback={<ViewLoadingFallback />}>
          {resolvedView === 'theory' && (
            <TheoryStudyView
              key={guidedTheoryQuiz ? `guided-${guidedTheoryQuiz.context.topicId}` : theoryTopicId}
              initialTopicId={theoryTopicId}
              studiedTopics={store.studiedTheoryTopics ?? []}
              pendingQuiz={guidedTheoryQuiz?.context ?? null}
              onMarkStudied={markTheoryStudied}
              onStartTopicQuiz={(topicId) => handleStartTopicPracticeDirect(topicId, 'all', 'all')}
              onProceedPendingQuiz={() => {
                if (!guidedTheoryQuiz) return;
                const nextInput = guidedTheoryQuiz.sessionInput;
                setGuidedTheoryQuiz(null);
                launchOrConfirmSession(nextInput);
              }}
              onStartKeywordPractice={(kw, topicId) =>
                handleStartKeywordPractice(kw, topicId, store.preferences.selectedBank)
              }
              onBack={() => {
                setGuidedTheoryQuiz(null);
                setView('dashboard');
              }}
            />
          )}

          {resolvedView === 'summary' && store.activeSession && (
            <SummaryView
              key={store.activeSession.id}
              session={store.activeSession}
              onRetryWrong={handleRetryWrongInSummary}
              onRestartReshuffle={() => {
                restartActiveSession(true);
                setView('quiz');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onPracticeTopic={(topicId) => handleRequestTopicPractice(topicId, 'all', 'all')}
              onBackToExamPapers={
                store.activeSession.examPaperId ? () => setView('exam-papers') : undefined
              }
              onBackToDashboard={() => setView('dashboard')}
            />
          )}

          {resolvedView === 'exam-papers' && (
            <ExamPapersView
              store={store}
              onStartCuratedExam={handleStartCuratedExam}
              onResumeSession={() => setView('quiz')}
              onOpenCustomExam={() => setView('exam-setup')}
            />
          )}

          {resolvedView === 'exam-setup' && (
            <ExamSetupView
              defaultBank={store.preferences.selectedBank}
              onStartExam={handleStartExam}
              onOpenExamPapers={() => setView('exam-papers')}
            />
          )}

          {resolvedView === 'study-hub' && (
            <StudyHubView
              key={`${studyHubKeyword}-${store.preferences.selectedBank}`}
              initialKeyword={studyHubKeyword}
              defaultBank={store.preferences.selectedBank}
              bookmarks={store.bookmarks}
              onToggleBookmark={toggleBookmark}
              onStartFilteredPractice={handleStartFilteredPractice}
            />
          )}

          {resolvedView === 'progress' && (
            <ProgressView
              store={store}
              onPracticeTopic={(topicId) => handleRequestTopicPractice(topicId, 'all', 'all')}
              onUpdatePreferences={updatePreferences}
              onExportBackup={exportBackup}
              onImportBackup={importBackup}
              onResetAll={resetAllProgress}
            />
          )}

          {showShortcuts && (
            <ShortcutsModal open={showShortcuts} onClose={() => setShowShortcuts(false)} />
          )}
        </Suspense>
      </main>

      <footer className="mt-12 border-t border-[var(--border-default)] bg-[var(--bg-band)] py-5">
        <div className="mx-auto flex max-w-[1220px] flex-col items-center justify-between gap-2 px-4 text-xs text-[var(--text-muted)] sm:flex-row sm:px-6">
          <p>
            <strong className="font-semibold text-[var(--text-secondary)]">PTIT MAD Prep</strong> ·
            {` ${ALL_QUESTIONS.length} câu hỏi (2 bộ phân loại · 12 chủ đề · ${CURATED_EXAM_PAPERS.length} bộ đề thi)`} · Nguồn mở: Google
            Android Developers (CC BY 4.0), freeCodeCamp (BSD-3-Clause), OWASP MASVS & MDN
          </p>
          <p className="shrink-0">
            Nhấn <kbd className="kbd-cap mx-0.5">?</kbd> xem phím tắt bàn phím
          </p>
        </div>
      </footer>

      <TopicPrepModal
        open={prepTopicInput !== null}
        topicId={prepTopicInput?.context.topicId ?? null}
        questionCount={prepTopicInput?.context.questionCount ?? 0}
        bankLabel={prepTopicInput?.context.bankLabel ?? ''}
        alreadyStudied={Boolean(
          prepTopicInput &&
            (store.studiedTheoryTopics ?? []).includes(prepTopicInput.context.topicId)
        )}
        onReviewTheoryFirst={() => {
          if (!prepTopicInput) return;
          setTheoryTopicId(prepTopicInput.context.topicId);
          setGuidedTheoryQuiz(prepTopicInput);
          setPrepTopicInput(null);
          setView('theory');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onStartQuizNow={() => {
          if (!prepTopicInput) return;
          const nextInput = prepTopicInput.sessionInput;
          setPrepTopicInput(null);
          setGuidedTheoryQuiz(null);
          launchOrConfirmSession(nextInput);
        }}
        onClose={() => setPrepTopicInput(null)}
      />

      <ConfirmDialog
        open={pendingSession !== null}
        title="Bắt đầu phiên mới và thay thế checkpoint cũ?"
        description={`Bạn đang có một phiên làm bài chưa hoàn thành ("${store.activeSession?.title ?? ''}"). Nếu bắt đầu phiên mới, checkpoint phiên cũ sẽ được thay thế (thống kê các câu bạn đã kiểm tra vẫn được giữ nguyên).`}
        confirmLabel="Bắt đầu phiên mới"
        onConfirm={handleConfirmOverwriteSession}
        onCancel={() => setPendingSession(null)}
      />

      <ConfirmDialog
        open={showDiscardConfirm}
        title="Hủy checkpoint phiên đang dở?"
        description="Phiên làm bài chưa hoàn thành này sẽ bị xóa khỏi danh sách tiếp tục. Các câu hỏi bạn đã kiểm tra trước đó vẫn được lưu trong thống kê tổng."
        confirmLabel="Xóa checkpoint"
        variant="danger"
        onConfirm={() => {
          discardActiveSession();
          setShowDiscardConfirm(false);
        }}
        onCancel={() => setShowDiscardConfirm(false)}
      />
    </div>
  );
}
