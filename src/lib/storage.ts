import type {
  QuizSession,
  SessionHistoryEntry,
  UserPreferences,
  UserProgressStore,
} from '../types/quiz';

export const STORAGE_KEY = 'ptit-mad-prep-store-v1';

export function detectInitialTheme(): 'light' | 'dark' {
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

export function createDefaultPreferences(): UserPreferences {
  return {
    theme: detectInitialTheme(),
    shuffleQuestions: false,
    shuffleOptions: true,
    autoShowExplanation: true,
    removeWrongWhenCorrect: true,
  };
}

export function createEmptyStore(): UserProgressStore {
  return {
    version: 1,
    activeSession: null,
    questionStats: {},
    bookmarks: [],
    history: [],
    studyDays: [],
    preferences: createDefaultPreferences(),
  };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sanitizeSession(
  raw: unknown,
  validQuestionIds?: Set<string>
): QuizSession | null {
  if (!isObject(raw)) return null;
  if (typeof raw.id !== 'string' || typeof raw.mode !== 'string' || !Array.isArray(raw.items)) {
    return null;
  }

  const items = raw.items.filter((item): item is QuizSession['items'][number] => {
    if (!isObject(item) || typeof item.questionId !== 'string') return false;
    if (validQuestionIds && !validQuestionIds.has(item.questionId)) return false;
    if (!Array.isArray(item.optionOrder) || item.optionOrder.length !== 4) return false;
    return item.optionOrder.every((n) => typeof n === 'number' && n >= 0 && n <= 3);
  });

  if (items.length === 0) return null;

  const rawAttempts = isObject(raw.attempts) ? raw.attempts : {};
  const attempts: QuizSession['attempts'] = {};
  for (const item of items) {
    const a = rawAttempts[item.questionId];
    if (isObject(a)) {
      attempts[item.questionId] = {
        selectedDisplayIndex:
          typeof a.selectedDisplayIndex === 'number' &&
          a.selectedDisplayIndex >= 0 &&
          a.selectedDisplayIndex <= 3
            ? a.selectedDisplayIndex
            : null,
        checked: Boolean(a.checked),
        isCorrect: typeof a.isCorrect === 'boolean' ? a.isCorrect : null,
        flagged: Boolean(a.flagged),
        checkedAt: typeof a.checkedAt === 'number' ? a.checkedAt : undefined,
      };
    } else {
      attempts[item.questionId] = {
        selectedDisplayIndex: null,
        checked: false,
        isCorrect: null,
        flagged: false,
      };
    }
  }

  const rawIndex = typeof raw.currentIndex === 'number' ? raw.currentIndex : 0;
  const currentIndex = Math.min(Math.max(0, Math.floor(rawIndex)), items.length - 1);

  return {
    id: raw.id,
    mode: raw.mode as QuizSession['mode'],
    title: typeof raw.title === 'string' ? raw.title : 'Phiên ôn tập',
    subtitle: typeof raw.subtitle === 'string' ? raw.subtitle : '',
    topicId: typeof raw.topicId === 'string' ? (raw.topicId as QuizSession['topicId']) : undefined,
    keyword: typeof raw.keyword === 'string' ? raw.keyword : undefined,
    difficultyFilter:
      raw.difficultyFilter === 'easy' ||
      raw.difficultyFilter === 'medium' ||
      raw.difficultyFilter === 'hard'
        ? raw.difficultyFilter
        : 'all',
    items,
    attempts,
    currentIndex,
    startedAt: typeof raw.startedAt === 'number' ? raw.startedAt : Date.now(),
    updatedAt: typeof raw.updatedAt === 'number' ? raw.updatedAt : Date.now(),
    timeLimitSeconds: typeof raw.timeLimitSeconds === 'number' ? raw.timeLimitSeconds : undefined,
    remainingSeconds: typeof raw.remainingSeconds === 'number' ? raw.remainingSeconds : undefined,
    completed: Boolean(raw.completed),
    completedAt: typeof raw.completedAt === 'number' ? raw.completedAt : undefined,
    shuffleQuestions: Boolean(raw.shuffleQuestions),
    shuffleOptions: typeof raw.shuffleOptions === 'boolean' ? raw.shuffleOptions : true,
  };
}

export function sanitizeStore(
  raw: unknown,
  validQuestionIds?: Set<string>
): UserProgressStore {
  const fallback = createEmptyStore();
  if (!isObject(raw)) return fallback;

  const questionStats: UserProgressStore['questionStats'] = {};
  if (isObject(raw.questionStats)) {
    for (const [qId, stat] of Object.entries(raw.questionStats)) {
      if (validQuestionIds && !validQuestionIds.has(qId)) continue;
      if (!isObject(stat)) continue;
      questionStats[qId] = {
        attempts: typeof stat.attempts === 'number' && stat.attempts >= 0 ? stat.attempts : 0,
        correct: typeof stat.correct === 'number' && stat.correct >= 0 ? stat.correct : 0,
        lastCorrect: Boolean(stat.lastCorrect),
        lastSeenAt: typeof stat.lastSeenAt === 'number' ? stat.lastSeenAt : Date.now(),
        inWrongBank: Boolean(stat.inWrongBank),
      };
    }
  }

  const bookmarks = Array.isArray(raw.bookmarks)
    ? Array.from(
        new Set(
          raw.bookmarks.filter(
            (id): id is string =>
              typeof id === 'string' && (!validQuestionIds || validQuestionIds.has(id))
          )
        )
      )
    : [];

  const history: SessionHistoryEntry[] = Array.isArray(raw.history)
    ? raw.history
        .filter((entry): entry is SessionHistoryEntry => {
          return (
            isObject(entry) &&
            typeof entry.id === 'string' &&
            typeof entry.title === 'string' &&
            typeof entry.totalQuestions === 'number' &&
            typeof entry.completedAt === 'number'
          );
        })
        .slice(0, 50)
    : [];

  const studyDays = Array.isArray(raw.studyDays)
    ? Array.from(
        new Set(
          raw.studyDays.filter(
            (d): d is string => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)
          )
        )
      ).sort()
    : [];

  const defaultPrefs = createDefaultPreferences();
  const rawPrefs = isObject(raw.preferences) ? raw.preferences : {};
  const preferences: UserPreferences = {
    theme: rawPrefs.theme === 'dark' || rawPrefs.theme === 'light' ? rawPrefs.theme : defaultPrefs.theme,
    shuffleQuestions:
      typeof rawPrefs.shuffleQuestions === 'boolean'
        ? rawPrefs.shuffleQuestions
        : defaultPrefs.shuffleQuestions,
    shuffleOptions:
      typeof rawPrefs.shuffleOptions === 'boolean'
        ? rawPrefs.shuffleOptions
        : defaultPrefs.shuffleOptions,
    autoShowExplanation:
      typeof rawPrefs.autoShowExplanation === 'boolean'
        ? rawPrefs.autoShowExplanation
        : defaultPrefs.autoShowExplanation,
    removeWrongWhenCorrect:
      typeof rawPrefs.removeWrongWhenCorrect === 'boolean'
        ? rawPrefs.removeWrongWhenCorrect
        : defaultPrefs.removeWrongWhenCorrect,
  };

  return {
    version: 1,
    activeSession: sanitizeSession(raw.activeSession, validQuestionIds),
    questionStats,
    bookmarks,
    history,
    studyDays,
    preferences,
  };
}

export function loadProgressStore(validQuestionIds?: Set<string>): UserProgressStore {
  if (typeof window === 'undefined') return createEmptyStore();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyStore();
    const parsed: unknown = JSON.parse(raw);
    return sanitizeStore(parsed, validQuestionIds);
  } catch {
    return createEmptyStore();
  }
}

export function saveProgressStore(store: UserProgressStore): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    return true;
  } catch {
    return false;
  }
}

export function exportProgressJson(store: UserProgressStore): string {
  return JSON.stringify(store, null, 2);
}

export function parseImportedProgressJson(
  raw: string,
  validQuestionIds?: Set<string>
): { ok: true; store: UserProgressStore } | { ok: false; error: string } {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isObject(parsed) || parsed.version !== 1) {
      return {
        ok: false,
        error: 'Tệp sao lưu không đúng định dạng PTIT MAD Prep (thiếu version: 1).',
      };
    }
    return {
      ok: true,
      store: sanitizeStore(parsed, validQuestionIds),
    };
  } catch {
    return {
      ok: false,
      error: 'Không thể đọc tệp JSON. Vui lòng kiểm tra lại tệp sao lưu.',
    };
  }
}
