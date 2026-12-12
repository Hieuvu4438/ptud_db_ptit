import { useCallback, useEffect, useMemo, useState } from 'react';
import { ALL_QUESTIONS, QUESTION_MAP } from '../data/questions';
import {
  buildHistoryEntry,
  checkQuestionInSession,
  computeSessionMetrics,
  createQuizSession,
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
  QuestionStat,
  QuizSession,
  StudyMode,
  TopicId,
  UserPreferences,
  UserProgressStore,
} from '../types/quiz';

export interface StartSessionInput {
  mode: StudyMode;
  title: string;
  subtitle: string;
  questions: readonly Question[];
  topicId?: TopicId;
  keyword?: string;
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
  const validIds = useMemo(() => new Set(ALL_QUESTIONS.map((q) => q.id)), []);
  const [store, setStore] = useState<UserProgressStore>(() => loadProgressStore(validIds));
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  useEffect(() => {
    const saved = saveProgressStore(store);
    if (!saved) {
      setStorageWarning('Không thể lưu checkpoint vào trình duyệt (có thể bộ nhớ localStorage bị khóa hoặc đầy).');
    } else if (storageWarning) {
      setStorageWarning(null);
    }
  }, [store, storageWarning]);

  useEffect(() => {
    const root = document.documentElement;
    if (store.preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [store.preferences.theme]);

  const startSession = useCallback((input: StartSessionInput): QuizSession | null => {
    if (input.questions.length === 0) return null;
    let created: QuizSession | null = null;
    setStore((prev) => {
      const session = createQuizSession({
        mode: input.mode,
        title: input.title,
        subtitle: input.subtitle,
        questions: input.questions,
        topicId: input.topicId,
        keyword: input.keyword,
        difficultyFilter: input.difficultyFilter,
        shuffleQuestions: input.shuffleQuestions ?? prev.preferences.shuffleQuestions,
        shuffleOptions: input.shuffleOptions ?? prev.preferences.shuffleOptions,
        timeLimitSeconds: input.timeLimitSeconds,
      });
      created = session;
      return {
        ...prev,
        activeSession: session,
      };
    });
    return created;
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

  const removeFromWrongBank = useCallback((questionId: string) => {
    setStore((prev) => {
      const existing = prev.questionStats[questionId];
      if (!existing || !existing.inWrongBank) return prev;
      return {
        ...prev,
        questionStats: {
          ...prev.questionStats,
          [questionId]: {
            ...existing,
            inWrongBank: false,
          },
        },
      };
    });
  }, []);

  const tickExamTimer = useCallback(() => {
    setStore((prev) => {
      const s = prev.activeSession;
      if (!s || s.completed || s.mode !== 'exam' || typeof s.remainingSeconds !== 'number') {
        return prev;
      }
      if (s.remainingSeconds <= 1) {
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
      return {
        ...prev,
        activeSession: {
          ...s,
          remainingSeconds: s.remainingSeconds - 1,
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
        topicId: s.topicId,
        keyword: s.keyword,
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

  const exportBackup = useCallback(() => exportProgressJson(store), [store]);

  const importBackup = useCallback(
    (rawJson: string): { ok: true } | { ok: false; error: string } => {
      const parsed = parseImportedProgressJson(rawJson, validIds);
      if (!parsed.ok) return parsed;
      setStore(parsed.store);
      return { ok: true };
    },
    [validIds]
  );

  return {
    store,
    storageWarning,
    startSession,
    selectOption,
    checkAnswer,
    setCurrentIndex,
    toggleFlag,
    toggleBookmark,
    removeFromWrongBank,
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
