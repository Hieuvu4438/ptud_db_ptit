import { QUESTION_MAP } from '../data/questions';
import { TOPIC_MAP } from '../data/topics';
import { isOptionIndex } from './answers';
import type {
  QuestionBankFilter,
  QuizSession,
  SessionHistoryEntry,
  StudyMode,
  TopicId,
  UserPreferences,
  UserProgressStore,
} from '../types/quiz';

export const STORAGE_KEY = 'ptit-mad-prep-store-v1';

const VALID_STUDY_MODES = new Set<StudyMode>([
  'practice',
  'exam',
  'wrong-review',
  'bookmarked',
  'keyword',
]);

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const MAX_STRING_LEN = 200;

export function detectInitialTheme(): 'light' | 'dark' {
  return 'light';
}

export function createDefaultPreferences(): UserPreferences {
  return {
    theme: detectInitialTheme(),
    selectedBank: 'all',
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
    studiedTheoryTopics: [],
    preferences: createDefaultPreferences(),
  };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function clampString(value: unknown, fallback: string, maxLen: number = MAX_STRING_LEN): string {
  if (typeof value !== 'string') return fallback;
  return value.trim().slice(0, maxLen);
}

function toFiniteNonNegInt(value: unknown, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.max(0, Math.floor(value));
}

function toFiniteClamped(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

function isValidOptionOrder(raw: unknown): raw is readonly [number, number, number, number] {
  if (!Array.isArray(raw) || raw.length !== 4) return false;
  const seen = new Set<number>();
  for (const n of raw) {
    if (typeof n !== 'number' || !Number.isInteger(n) || n < 0 || n > 3) return false;
    seen.add(n);
  }
  return seen.size === 4;
}

function isValidTopicId(value: unknown): value is TopicId {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(TOPIC_MAP, value);
}

function isValidStudyMode(value: unknown): value is StudyMode {
  return typeof value === 'string' && VALID_STUDY_MODES.has(value as StudyMode);
}

function isValidBankFilter(value: unknown): value is QuestionBankFilter {
  return (
    value === 'all' ||
    value === 'ptit-curated' ||
    value === 'official-sources' ||
    value === 'high-yield'
  );
}

function sanitizeSession(
  raw: unknown,
  validQuestionIds?: Set<string>
): QuizSession | null {
  if (!isObject(raw)) return null;
  if (typeof raw.id !== 'string' || !isValidStudyMode(raw.mode) || !Array.isArray(raw.items)) {
    return null;
  }

  const seenQuestionIds = new Set<string>();
  const items: QuizSession['items'] = [];
  for (const item of raw.items) {
    if (!isObject(item) || typeof item.questionId !== 'string') continue;
    if (FORBIDDEN_KEYS.has(item.questionId)) continue;
    if (validQuestionIds && !validQuestionIds.has(item.questionId)) continue;
    if (seenQuestionIds.has(item.questionId)) continue;
    if (!isValidOptionOrder(item.optionOrder)) continue;
    seenQuestionIds.add(item.questionId);
    items.push({
      questionId: item.questionId,
      optionOrder: [
        item.optionOrder[0],
        item.optionOrder[1],
        item.optionOrder[2],
        item.optionOrder[3],
      ],
    });
  }

  if (items.length === 0) return null;

  const rawAttempts = isObject(raw.attempts) ? raw.attempts : {};
  const attempts: QuizSession['attempts'] = {};
  for (const item of items) {
    const a = Object.prototype.hasOwnProperty.call(rawAttempts, item.questionId)
      ? rawAttempts[item.questionId]
      : undefined;
    const multiple = Boolean(QUESTION_MAP[item.questionId]?.correctIndices);
    if (isObject(a)) {
      const selectedDisplayIndex = !multiple && isOptionIndex(a.selectedDisplayIndex)
        ? a.selectedDisplayIndex
        : null;
      const savedSelections = Array.isArray(a.selectedDisplayIndices)
        ? a.selectedDisplayIndices.filter(isOptionIndex)
        : [];
      const selectedDisplayIndices = multiple ? [...new Set(savedSelections)] : undefined;
      const rawChecked = Boolean(a.checked);
      const rawIsCorrect = typeof a.isCorrect === 'boolean' ? a.isCorrect : null;
      const checked = rawChecked && rawIsCorrect !== null;
      const isCorrect = checked ? rawIsCorrect : null;

      attempts[item.questionId] = {
        selectedDisplayIndex,
        selectedDisplayIndices,
        checked,
        isCorrect,
        flagged: Boolean(a.flagged),
        hintUsed: Boolean(a.hintUsed),
        checkedAt:
          checked && typeof a.checkedAt === 'number' && Number.isFinite(a.checkedAt) && a.checkedAt > 0
            ? a.checkedAt
            : undefined,
      };
    } else {
      attempts[item.questionId] = {
        selectedDisplayIndex: null,
        selectedDisplayIndices: multiple ? [] : undefined,
        checked: false,
        isCorrect: null,
        flagged: false,
        hintUsed: false,
      };
    }
  }

  const rawIndex =
    typeof raw.currentIndex === 'number' && Number.isFinite(raw.currentIndex) ? raw.currentIndex : 0;
  const currentIndex = Math.min(Math.max(0, Math.floor(rawIndex)), items.length - 1);

  const now = Date.now();
  const startedAt =
    typeof raw.startedAt === 'number' && Number.isFinite(raw.startedAt) && raw.startedAt > 0
      ? raw.startedAt
      : now;
  const updatedAt =
    typeof raw.updatedAt === 'number' && Number.isFinite(raw.updatedAt) && raw.updatedAt >= startedAt
      ? raw.updatedAt
      : startedAt;

  const timeLimitSeconds =
    typeof raw.timeLimitSeconds === 'number' &&
    Number.isFinite(raw.timeLimitSeconds) &&
    raw.timeLimitSeconds > 0
      ? Math.floor(raw.timeLimitSeconds)
      : undefined;

  const remainingSeconds =
    timeLimitSeconds !== undefined &&
    typeof raw.remainingSeconds === 'number' &&
    Number.isFinite(raw.remainingSeconds)
      ? Math.min(timeLimitSeconds, Math.max(0, Math.floor(raw.remainingSeconds)))
      : timeLimitSeconds;

  const completed = Boolean(raw.completed);
  const completedAt =
    completed &&
    typeof raw.completedAt === 'number' &&
    Number.isFinite(raw.completedAt) &&
    raw.completedAt > 0
      ? raw.completedAt
      : completed
        ? updatedAt
        : undefined;

  return {
    id: clampString(raw.id, `sess_${now}`, 80),
    mode: raw.mode,
    title: clampString(raw.title, 'Phiên ôn tập'),
    subtitle: clampString(raw.subtitle, ''),
    bankFilter: isValidBankFilter(raw.bankFilter) ? raw.bankFilter : undefined,
    topicId: isValidTopicId(raw.topicId) ? raw.topicId : undefined,
    keyword: typeof raw.keyword === 'string' ? clampString(raw.keyword, '', 80) || undefined : undefined,
    examPaperId:
      typeof raw.examPaperId === 'string' && !FORBIDDEN_KEYS.has(raw.examPaperId)
        ? clampString(raw.examPaperId, '', 80) || undefined
        : undefined,
    difficultyFilter:
      raw.difficultyFilter === 'easy' ||
      raw.difficultyFilter === 'medium' ||
      raw.difficultyFilter === 'hard'
        ? raw.difficultyFilter
        : 'all',
    items,
    attempts,
    currentIndex,
    startedAt,
    updatedAt,
    timeLimitSeconds,
    remainingSeconds,
    completed,
    completedAt,
    shuffleQuestions: Boolean(raw.shuffleQuestions),
    shuffleOptions: typeof raw.shuffleOptions === 'boolean' ? raw.shuffleOptions : true,
  };
}

function sanitizeHistoryEntry(raw: unknown): SessionHistoryEntry | null {
  if (!isObject(raw)) return null;
  if (typeof raw.id !== 'string' || !raw.id.trim()) return null;
  if (typeof raw.title !== 'string' || !raw.title.trim()) return null;
  if (typeof raw.completedAt !== 'number' || !Number.isFinite(raw.completedAt) || raw.completedAt <= 0) {
    return null;
  }

  const totalQuestions = toFiniteNonNegInt(raw.totalQuestions, 0);
  if (totalQuestions <= 0) return null;

  const answeredCount = Math.min(totalQuestions, toFiniteNonNegInt(raw.answeredCount, 0));
  const correctCount = Math.min(totalQuestions, toFiniteNonNegInt(raw.correctCount, 0));
  const computedAccuracy = Math.round((correctCount / totalQuestions) * 100);
  const computedScore = Math.round((correctCount / totalQuestions) * 100) / 10;

  return {
    id: clampString(raw.id, `hist_${raw.completedAt}`, 80),
    mode: isValidStudyMode(raw.mode) ? raw.mode : 'practice',
    title: clampString(raw.title, 'Phiên ôn tập'),
    topicId: isValidTopicId(raw.topicId) ? raw.topicId : undefined,
    examPaperId:
      typeof raw.examPaperId === 'string' && !FORBIDDEN_KEYS.has(raw.examPaperId)
        ? clampString(raw.examPaperId, '', 80) || undefined
        : undefined,
    totalQuestions,
    answeredCount,
    correctCount,
    accuracyPercent: Math.round(toFiniteClamped(raw.accuracyPercent, 0, 100, computedAccuracy)),
    scoreOutOf10:
      Math.round(toFiniteClamped(raw.scoreOutOf10, 0, 10, computedScore) * 10) / 10,
    durationSeconds: toFiniteNonNegInt(raw.durationSeconds, 0),
    completedAt: raw.completedAt,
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
      if (FORBIDDEN_KEYS.has(qId)) continue;
      if (validQuestionIds && !validQuestionIds.has(qId)) continue;
      if (!isObject(stat)) continue;
      const attempts = toFiniteNonNegInt(stat.attempts, 0);
      const correct = Math.min(attempts, toFiniteNonNegInt(stat.correct, 0));
      const lastSeenAt =
        typeof stat.lastSeenAt === 'number' && Number.isFinite(stat.lastSeenAt) && stat.lastSeenAt > 0
          ? stat.lastSeenAt
          : Date.now();
      questionStats[qId] = {
        attempts,
        correct,
        lastCorrect: Boolean(stat.lastCorrect),
        lastSeenAt,
        inWrongBank: Boolean(stat.inWrongBank),
      };
    }
  }

  const bookmarks = Array.isArray(raw.bookmarks)
    ? Array.from(
        new Set(
          raw.bookmarks.filter(
            (id): id is string =>
              typeof id === 'string' &&
              !FORBIDDEN_KEYS.has(id) &&
              (!validQuestionIds || validQuestionIds.has(id))
          )
        )
      )
    : [];

  const history: SessionHistoryEntry[] = [];
  if (Array.isArray(raw.history)) {
    const seenHistoryIds = new Set<string>();
    for (const entry of raw.history) {
      const sanitized = sanitizeHistoryEntry(entry);
      if (!sanitized || seenHistoryIds.has(sanitized.id)) continue;
      seenHistoryIds.add(sanitized.id);
      history.push(sanitized);
      if (history.length >= 50) break;
    }
  }

  const studyDays = Array.isArray(raw.studyDays)
    ? Array.from(
        new Set(
          raw.studyDays.filter(
            (d): d is string => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)
          )
        )
      ).sort()
    : [];

  const studiedTheoryTopics = Array.isArray(raw.studiedTheoryTopics)
    ? Array.from(new Set(raw.studiedTheoryTopics.filter(isValidTopicId)))
    : [];

  const defaultPrefs = createDefaultPreferences();
  const rawPrefs = isObject(raw.preferences) ? raw.preferences : {};
  const preferences: UserPreferences = {
    theme:
      rawPrefs.theme === 'dark' || rawPrefs.theme === 'light'
        ? rawPrefs.theme
        : defaultPrefs.theme,
    selectedBank: isValidBankFilter(rawPrefs.selectedBank)
      ? rawPrefs.selectedBank
      : defaultPrefs.selectedBank,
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
    studiedTheoryTopics,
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
