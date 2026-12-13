import { useCallback, useEffect, useRef, useState } from 'react';
import { ALL_QUESTIONS, QUESTION_MAP } from '../data/questions';
import {
  buildHistoryEntry,
  checkQuestionInSession,
  computeSessionMetrics,
  createQuizSession,
  revealHintInSession,
  selectOptionInSession,
  submitSession,
  toggleFlagInSession,
} from '../lib/quizEngine';
import { getLocalIsoDate } from '../lib/shuffle';
import {
  createEmptyStore,
  exportProgressJson,
  loadProgressStore,
  parseImportedProgressJson,
  saveProgressStore,
} from '../lib/storage';
import type {
  DifficultyFilter,
  Question,
  QuestionBankFilter,
  QuestionStat,
  QuizSession,
  StudyMode,
  TopicId,
  UserPreferences,
  UserProgressStore,
} from '../types/quiz';

const VALID_QUESTION_IDS = new Set(ALL_QUESTIONS.map((q) => q.id));

export interface StartSessionInput {
  mode: StudyMode;
  title: string;
  subtitle: string;
  questions: readonly Question[];
  bankFilter?: QuestionBankFilter;
  topicId?: TopicId;
  keyword?: string;
  examPaperId?: string;
  difficultyFilter?: DifficultyFilter;
  shuffleQuestions?: boolean;
  shuffleOptions?: boolean;
  timeLimitSeconds?: number;
}

function recordStatsBatch(
  prevStats: Record<string, QuestionStat>,
  results: Array<{ questionId: string; isCorrect: boolean }>,
  removeWrongWhenCorrect: boolean,
  now: number
): Record<string, QuestionStat> {
  if (results.length === 0) return prevStats;
  const next = { ...prevStats };
  for (const { questionId, isCorrect } of results) {
    const existing = next[questionId];
    const prevInWrong = existing?.inWrongBank ?? false;
    next[questionId] = {
      attempts: (existing?.attempts ?? 0) + 1,
      correct: (existing?.correct ?? 0) + (isCorrect ? 1 : 0),
      lastCorrect: isCorrect,
      lastSeenAt: now,
      inWrongBank: isCorrect ? (removeWrongWhenCorrect ? false : prevInWrong) : true,
    };
  }
  return next;
}

function appendStudyDay(studyDays: string[], now: number): string[] {
  const today = getLocalIsoDate(new Date(now));
  if (studyDays.includes(today)) return studyDays;
  return [...studyDays, today].sort();
}

export function useProgressStore() {
  const [store, setStore] = useState<UserProgressStore>(() =>
    loadProgressStore(VALID_QUESTION_IDS)
  );
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const storeRef = useRef(store);
  storeRef.current = store;
  const lastSavedAtRef = useRef(0);
  const isTimerOnlyUpdateRef = useRef(false);

  // Persist changes immediately for user actions, throttled every 5s for pure timer ticks
  useEffect(() => {
    const now = Date.now();
    const timerOnly = isTimerOnlyUpdateRef.current;
    isTimerOnlyUpdateRef.current = false;

    if (timerOnly && now - lastSavedAtRef.current < 5000) {
      return;
    }

    lastSavedAtRef.current = now;
    const saved = saveProgressStore(store);
    if (!saved) {
      setStorageWarning(
        'Không thể lưu checkpoint vào trình duyệt (có thể bộ nhớ localStorage bị khóa hoặc đầy).'
      );
    } else {
      setStorageWarning((prev) => (prev ? null : prev));
    }
  }, [store]);

  // Flush latest timer state when tab hides or page unloads
  useEffect(() => {
    function flushSave() {
      saveProgressStore(storeRef.current);
    }
    function onVisibilityChange() {
      if (document.visibilityState === 'hidden') {
        flushSave();
      }
    }
    window.addEventListener('pagehide', flushSave);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.removeEventListener('pagehide', flushSave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (store.preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [store.preferences.theme]);

  const startSession = useCallback((input: StartSessionInput): void => {
    if (input.questions.length === 0) return;
    setStore((prev) => {
      const session = createQuizSession({
        mode: input.mode,
        title: input.title,
        subtitle: input.subtitle,
        questions: input.questions,
        bankFilter: input.bankFilter,
        topicId: input.topicId,
        keyword: input.keyword,
        examPaperId: input.examPaperId,
        difficultyFilter: input.difficultyFilter,
        shuffleQuestions: input.shuffleQuestions ?? prev.preferences.shuffleQuestions,
        shuffleOptions: input.shuffleOptions ?? prev.preferences.shuffleOptions,
        timeLimitSeconds: input.timeLimitSeconds,
      });
      return {
        ...prev,
        activeSession: session,
      };
    });
  }, []);

  const selectOption = useCallback((questionId: string, displayIndex: number) => {
    setStore((prev) => {
      if (!prev.activeSession) return prev;
      const updated = selectOptionInSession(prev.activeSession, questionId, displayIndex);
      if (updated === prev.activeSession) return prev;
      return {
        ...prev,
        activeSession: updated,
      };
    });
  }, []);

  const checkAnswer = useCallback((questionId: string) => {
    setStore((prev) => {
      if (!prev.activeSession || prev.activeSession.mode === 'exam') return prev;
      const now = Date.now();
      const result = checkQuestionInSession(prev.activeSession, QUESTION_MAP, questionId, now);
      if (!result) return prev;

      const nextStats = recordStatsBatch(
        prev.questionStats,
        [{ questionId, isCorrect: result.isCorrect }],
        prev.preferences.removeWrongWhenCorrect,
        now
      );

      return {
        ...prev,
        activeSession: result.session,
        questionStats: nextStats,
        studyDays: appendStudyDay(prev.studyDays, now),
      };
    });
  }, []);

  const setCurrentIndex = useCallback((index: number) => {
    setStore((prev) => {
      if (!prev.activeSession) return prev;
      const bounded = Math.max(0, Math.min(index, prev.activeSession.items.length - 1));
      if (bounded === prev.activeSession.currentIndex) return prev;
      return {
        ...prev,
        activeSession: {
          ...prev.activeSession,
          currentIndex: bounded,
          updatedAt: Date.now(),
        },
      };
    });
  }, []);

  const toggleFlag = useCallback((questionId: string) => {
    setStore((prev) => {
      if (!prev.activeSession) return prev;
      return {
        ...prev,
        activeSession: toggleFlagInSession(prev.activeSession, questionId),
      };
    });
  }, []);

  const revealHint = useCallback((questionId: string) => {
    setStore((prev) => {
      if (!prev.activeSession) return prev;
      const updated = revealHintInSession(prev.activeSession, questionId);
      if (updated === prev.activeSession) return prev;
      return {
        ...prev,
        activeSession: updated,
      };
    });
  }, []);

  const markTheoryStudied = useCallback((topicId: TopicId, studied: boolean = true) => {
    setStore((prev) => {
      const current = prev.studiedTheoryTopics ?? [];
      const exists = current.includes(topicId);
      if (studied && exists) return prev;
      if (!studied && !exists) return prev;
      const nextTopics = studied
        ? [...current, topicId]
        : current.filter((id) => id !== topicId);
      return {
        ...prev,
        studiedTheoryTopics: nextTopics,
      };
    });
  }, []);

  const toggleBookmark = useCallback((questionId: string) => {
    setStore((prev) => {
      const exists = prev.bookmarks.includes(questionId);
      const bookmarks = exists
        ? prev.bookmarks.filter((id) => id !== questionId)
        : [questionId, ...prev.bookmarks];
      return {
        ...prev,
        bookmarks,
      };
    });
  }, []);

  const tickExamTimer = useCallback((elapsedSeconds: number = 1) => {
    const delta = Math.max(1, Math.floor(elapsedSeconds));
    setStore((prev) => {
      const s = prev.activeSession;
      if (!s || s.completed || s.mode !== 'exam' || typeof s.remainingSeconds !== 'number') {
        return prev;
      }
      if (s.remainingSeconds <= delta) {
        const now = Date.now();
        const zeroed: QuizSession = { ...s, remainingSeconds: 0 };
        const { session: finished, gradedIds } = submitSession(zeroed, QUESTION_MAP, now);
        const metrics = computeSessionMetrics(finished, QUESTION_MAP);
        const historyEntry = buildHistoryEntry(finished, metrics);
        return {
          ...prev,
          activeSession: finished,
          questionStats: recordStatsBatch(
            prev.questionStats,
            gradedIds,
            prev.preferences.removeWrongWhenCorrect,
            now
          ),
          studyDays: gradedIds.length > 0 ? appendStudyDay(prev.studyDays, now) : prev.studyDays,
          history: [historyEntry, ...prev.history].slice(0, 50),
        };
      }
      isTimerOnlyUpdateRef.current = true;
      return {
        ...prev,
        activeSession: {
          ...s,
          remainingSeconds: s.remainingSeconds - delta,
        },
      };
    });
  }, []);

  const finishActiveSession = useCallback(() => {
    setStore((prev) => {
      if (!prev.activeSession || prev.activeSession.completed) return prev;
      const now = Date.now();
      const { session: finished, gradedIds } = submitSession(prev.activeSession, QUESTION_MAP, now);
      const metrics = computeSessionMetrics(finished, QUESTION_MAP);
      const historyEntry = buildHistoryEntry(finished, metrics);

      return {
        ...prev,
        activeSession: finished,
        questionStats: recordStatsBatch(
          prev.questionStats,
          gradedIds,
          prev.preferences.removeWrongWhenCorrect,
          now
        ),
        studyDays: gradedIds.length > 0 ? appendStudyDay(prev.studyDays, now) : prev.studyDays,
        history: [historyEntry, ...prev.history].slice(0, 50),
      };
    });
  }, []);

  const restartActiveSession = useCallback((reshuffle: boolean) => {
    setStore((prev) => {
      const s = prev.activeSession;
      if (!s) return prev;
      const questions = s.items
        .map((item) => QUESTION_MAP[item.questionId])
        .filter((q): q is Question => Boolean(q));
      if (questions.length === 0) return prev;

      const restarted = createQuizSession({
        mode: s.mode,
        title: s.title,
        subtitle: s.subtitle,
        questions,
        bankFilter: s.bankFilter,
        topicId: s.topicId,
        keyword: s.keyword,
        examPaperId: s.examPaperId,
        difficultyFilter: s.difficultyFilter,
        shuffleQuestions: reshuffle ? true : s.shuffleQuestions,
        shuffleOptions: reshuffle ? true : s.shuffleOptions,
        timeLimitSeconds: s.timeLimitSeconds,
      });

      return {
        ...prev,
        activeSession: restarted,
      };
    });
  }, []);

  const discardActiveSession = useCallback(() => {
    setStore((prev) => ({
      ...prev,
      activeSession: null,
    }));
  }, []);

  const updatePreferences = useCallback((patch: Partial<UserPreferences>) => {
    setStore((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        ...patch,
      },
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    setStore((prev) => ({
      ...createEmptyStore(),
      preferences: prev.preferences,
    }));
  }, []);

  const exportBackup = useCallback(() => exportProgressJson(storeRef.current), []);

  const importBackup = useCallback(
    (rawJson: string): { ok: true } | { ok: false; error: string } => {
      const parsed = parseImportedProgressJson(rawJson, VALID_QUESTION_IDS);
      if (!parsed.ok) return parsed;
      setStore(parsed.store);
      return { ok: true };
    },
    []
  );

  return {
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
  };
}
