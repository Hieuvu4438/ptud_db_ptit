import { HIGH_YIELD_QUESTION_ID_SET } from '../data/highYieldSelection';
import { TOPICS } from '../data/topics';
import type {
  DifficultyFilter,
  Question,
  QuestionAttempt,
  QuestionBankFilter,
  QuestionStat,
  QuestionStatusFilter,
  QuizSession,
  SessionHistoryEntry,
  SessionQuestionItem,
  StudyMode,
  TopicId,
} from '../types/quiz';
import { getCorrectOptionIndices, getSelectedDisplayIndices, hasSelectedOptions, isOptionIndex } from './answers';
import { buildOptionOrder, shuffleArray } from './shuffle';

export const STUDY_MODE_LABELS: Record<StudyMode, string> = {
  practice: 'Luyện tập',
  exam: 'Thi thử Tổng hợp',
  'wrong-review': 'Ôn câu sai',
  bookmarked: 'Câu đã đánh dấu',
  keyword: 'Theo từ khóa',
};

export interface PracticeSelectionOptions {
  bankFilter?: QuestionBankFilter;
  topicId?: TopicId;
  difficultyFilter: DifficultyFilter;
  statusFilter: QuestionStatusFilter;
  keyword?: string;
  questionStats: Record<string, QuestionStat>;
  bookmarks: readonly string[];
}

export function matchesBankFilter(
  question: Question,
  bankFilter?: QuestionBankFilter
): boolean {
  if (!bankFilter || bankFilter === 'all') return true;
  if (bankFilter === 'high-yield') {
    return HIGH_YIELD_QUESTION_ID_SET.has(question.id);
  }
  return question.bankId === bankFilter;
}

export function selectQuestionsForPractice(
  allQuestions: readonly Question[],
  options: PracticeSelectionOptions
): Question[] {
  const bookmarkSet = new Set(options.bookmarks);
  return allQuestions.filter((q) => {
    if (!matchesBankFilter(q, options.bankFilter)) {
      return false;
    }
    if (options.topicId && q.topicId !== options.topicId) {
      return false;
    }
    if (options.difficultyFilter !== 'all' && q.difficulty !== options.difficultyFilter) {
      return false;
    }
    if (options.keyword && !q.keywords.includes(options.keyword)) {
      return false;
    }
    if (options.statusFilter === 'unseen') {
      return !options.questionStats[q.id];
    }
    if (options.statusFilter === 'wrong') {
      return Boolean(options.questionStats[q.id]?.inWrongBank);
    }
    if (options.statusFilter === 'bookmarked') {
      return bookmarkSet.has(q.id);
    }
    return true;
  });
}

/**
 * Stratified sampling across all 12 MAD topics so mock exams always represent the full PTIT syllabus.
 */
export function selectQuestionsForMockExam(
  allQuestions: readonly Question[],
  totalCount: number,
  rng: () => number = Math.random
): Question[] {
  const target = Math.min(totalCount, allQuestions.length);
  if (target <= 0) return [];

  const byTopic = new Map<TopicId, Question[]>();
  for (const topic of TOPICS) {
    byTopic.set(topic.id, []);
  }
  for (const q of allQuestions) {
    const bucket = byTopic.get(q.topicId);
    if (bucket) bucket.push(q);
  }

  const activeTopics = TOPICS.map((t) => t.id).filter((id) => (byTopic.get(id)?.length ?? 0) > 0);
  if (activeTopics.length === 0) return [];

  const basePerTopic = Math.floor(target / activeTopics.length);
  let remainder = target % activeTopics.length;
  const randomizedTopicOrder = shuffleArray(activeTopics, rng);

  const selected: Question[] = [];
  const leftovers: Question[] = [];

  for (const topicId of randomizedTopicOrder) {
    const pool = shuffleArray(byTopic.get(topicId) ?? [], rng);
    const take = basePerTopic + (remainder > 0 ? 1 : 0);
    if (remainder > 0) remainder -= 1;

    const actualTake = Math.min(take, pool.length);
    selected.push(...pool.slice(0, actualTake));
    leftovers.push(...pool.slice(actualTake));
  }

  if (selected.length < target && leftovers.length > 0) {
    const extra = shuffleArray(leftovers, rng).slice(0, target - selected.length);
    selected.push(...extra);
  }

  return shuffleArray(selected, rng);
}

export interface CreateSessionParams {
  mode: StudyMode;
  title: string;
  subtitle: string;
  questions: readonly Question[];
  bankFilter?: QuestionBankFilter;
  topicId?: TopicId;
  keyword?: string;
  examPaperId?: string;
  difficultyFilter?: DifficultyFilter;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  timeLimitSeconds?: number;
  rng?: () => number;
  now?: number;
}

export function createQuizSession(params: CreateSessionParams): QuizSession {
  const rng = params.rng ?? Math.random;
  const now = params.now ?? Date.now();
  const orderedQuestions = params.shuffleQuestions
    ? shuffleArray(params.questions, rng)
    : [...params.questions];

  const items: SessionQuestionItem[] = orderedQuestions.map((q) => ({
    questionId: q.id,
    optionOrder: buildOptionOrder(params.shuffleOptions, rng),
  }));

  const attempts: Record<string, QuestionAttempt> = {};
  for (const question of orderedQuestions) {
    attempts[question.id] = {
      selectedDisplayIndex: null,
      selectedDisplayIndices: question.correctIndices ? [] : undefined,
      checked: false,
      isCorrect: null,
      flagged: false,
      hintUsed: false,
    };
  }

  return {
    id: `sess_${now}_${Math.floor(rng() * 100000)}`,
    mode: params.mode,
    title: params.title,
    subtitle: params.subtitle,
    bankFilter: params.bankFilter,
    topicId: params.topicId,
    keyword: params.keyword,
    examPaperId: params.examPaperId,
    difficultyFilter: params.difficultyFilter ?? 'all',
    items,
    attempts,
    currentIndex: 0,
    startedAt: now,
    updatedAt: now,
    timeLimitSeconds: params.timeLimitSeconds,
    remainingSeconds: params.timeLimitSeconds,
    completed: false,
    shuffleQuestions: params.shuffleQuestions,
    shuffleOptions: params.shuffleOptions,
  };
}

export function selectOptionInSession(
  session: QuizSession,
  questionId: string,
  displayIndex: number,
  now: number = Date.now()
): QuizSession {
  if (session.completed || !isOptionIndex(displayIndex)) return session;
  const current = session.attempts[questionId];
  if (!current) return session;
  if (current.checked) return session;

  const selected = current.selectedDisplayIndices;
  const nextAttempt = selected
    ? {
        ...current,
        selectedDisplayIndices: selected.includes(displayIndex)
          ? selected.filter((index) => index !== displayIndex)
          : [...selected, displayIndex],
      }
    : { ...current, selectedDisplayIndex: displayIndex };

  return {
    ...session,
    updatedAt: now,
    attempts: {
      ...session.attempts,
      [questionId]: nextAttempt,
    },
  };
}

function isAnswerCorrect(
  question: Question,
  item: SessionQuestionItem,
  attempt: QuestionAttempt
): boolean {
  const selected = getSelectedDisplayIndices(attempt);
  const correct = getCorrectOptionIndices(question);
  return selected.length === correct.length &&
    selected.every((index) => correct.includes(item.optionOrder[index]));
}

export function checkQuestionInSession(
  session: QuizSession,
  questionMap: Record<string, Question>,
  questionId: string,
  now: number = Date.now()
): { session: QuizSession; isCorrect: boolean } | null {
  if (session.completed) return null;
  const attempt = session.attempts[questionId];
  const item = session.items.find((i) => i.questionId === questionId);
  const question = questionMap[questionId];

  if (!attempt || !item || !question) return null;
  if (!hasSelectedOptions(attempt) || attempt.checked) return null;

  const isCorrect = isAnswerCorrect(question, item, attempt);

  const updated: QuizSession = {
    ...session,
    updatedAt: now,
    attempts: {
      ...session.attempts,
      [questionId]: {
        ...attempt,
        checked: true,
        isCorrect,
        checkedAt: now,
      },
    },
  };

  return { session: updated, isCorrect };
}

export function toggleFlagInSession(
  session: QuizSession,
  questionId: string,
  now: number = Date.now()
): QuizSession {
  const attempt = session.attempts[questionId];
  if (!attempt) return session;
  return {
    ...session,
    updatedAt: now,
    attempts: {
      ...session.attempts,
      [questionId]: {
        ...attempt,
        flagged: !attempt.flagged,
      },
    },
  };
}

export function revealHintInSession(
  session: QuizSession,
  questionId: string,
  now: number = Date.now()
): QuizSession {
  if (session.mode === 'exam' || session.completed) return session;
  const attempt = session.attempts[questionId];
  if (!attempt || attempt.hintUsed) return session;
  return {
    ...session,
    updatedAt: now,
    attempts: {
      ...session.attempts,
      [questionId]: {
        ...attempt,
        hintUsed: true,
      },
    },
  };
}

export function submitSession(
  session: QuizSession,
  questionMap: Record<string, Question>,
  now: number = Date.now()
): { session: QuizSession; gradedIds: Array<{ questionId: string; isCorrect: boolean }> } {
  const nextAttempts: Record<string, QuestionAttempt> = { ...session.attempts };
  const gradedIds: Array<{ questionId: string; isCorrect: boolean }> = [];

  for (const item of session.items) {
    const q = questionMap[item.questionId];
    const attempt = nextAttempts[item.questionId];
    if (!q || !attempt) continue;

    if (!attempt.checked) {
      if (hasSelectedOptions(attempt)) {
        const isCorrect = isAnswerCorrect(q, item, attempt);
        nextAttempts[item.questionId] = {
          ...attempt,
          checked: true,
          isCorrect,
          checkedAt: now,
        };
        gradedIds.push({ questionId: item.questionId, isCorrect });
      } else if (session.mode === 'exam') {
        nextAttempts[item.questionId] = {
          ...attempt,
          checked: true,
          isCorrect: false,
          checkedAt: now,
        };
      }
    }
  }

  const completedSession: QuizSession = {
    ...session,
    attempts: nextAttempts,
    completed: true,
    completedAt: now,
    updatedAt: now,
  };

  return { session: completedSession, gradedIds };
}

export interface TopicBreakdownRow {
  topicId: TopicId;
  title: string;
  total: number;
  answered: number;
  correct: number;
  wrong: number;
  accuracyPercent: number;
}

export interface SessionMetrics {
  total: number;
  answered: number;
  checked: number;
  correct: number;
  wrong: number;
  unanswered: number;
  flagged: number;
  accuracyPercent: number;
  scoreOutOf10: number;
  durationSeconds: number;
  topicBreakdown: TopicBreakdownRow[];
}

export function computeSessionMetrics(
  session: QuizSession,
  questionMap: Record<string, Question>
): SessionMetrics {
  const total = session.items.length;
  let answered = 0;
  let checked = 0;
  let correct = 0;
  let wrong = 0;
  let flagged = 0;

  const topicStats = new Map<
    TopicId,
    { total: number; answered: number; correct: number; wrong: number }
  >();

  for (const item of session.items) {
    const q = questionMap[item.questionId];
    const attempt = session.attempts[item.questionId];
    if (!q || !attempt) continue;

    if (!topicStats.has(q.topicId)) {
      topicStats.set(q.topicId, { total: 0, answered: 0, correct: 0, wrong: 0 });
    }
    const row = topicStats.get(q.topicId)!;
    row.total += 1;

    if (attempt.flagged) flagged += 1;
    if (hasSelectedOptions(attempt)) {
      answered += 1;
      row.answered += 1;
    }
    if (attempt.checked) {
      checked += 1;
      if (attempt.isCorrect) {
        correct += 1;
        row.correct += 1;
      } else {
        wrong += 1;
        row.wrong += 1;
      }
    }
  }

  const unanswered = total - answered;
  const accuracyPercent = total > 0 ? Math.round((correct / total) * 100) : 0;
  const scoreOutOf10 = total > 0 ? Math.round((correct / total) * 100) / 10 : 0;

  let durationSeconds: number;
  if (
    session.mode === 'exam' &&
    typeof session.timeLimitSeconds === 'number' &&
    typeof session.remainingSeconds === 'number'
  ) {
    durationSeconds = Math.max(0, session.timeLimitSeconds - session.remainingSeconds);
  } else {
    const endTime = session.completedAt ?? session.updatedAt;
    durationSeconds = Math.max(0, Math.round((endTime - session.startedAt) / 1000));
  }

  const topicBreakdown: TopicBreakdownRow[] = TOPICS.filter((t) => topicStats.has(t.id)).map(
    (topic) => {
      const s = topicStats.get(topic.id)!;
      return {
        topicId: topic.id,
        title: topic.title,
        total: s.total,
        answered: s.answered,
        correct: s.correct,
        wrong: s.wrong,
        accuracyPercent: s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0,
      };
    }
  );

  return {
    total,
    answered,
    checked,
    correct,
    wrong,
    unanswered,
    flagged,
    accuracyPercent,
    scoreOutOf10,
    durationSeconds,
    topicBreakdown,
  };
}

export function buildHistoryEntry(
  session: QuizSession,
  metrics: SessionMetrics
): SessionHistoryEntry {
  return {
    id: session.id,
    mode: session.mode,
    title: session.title,
    topicId: session.topicId,
    examPaperId: session.examPaperId,
    totalQuestions: metrics.total,
    answeredCount: metrics.answered,
    correctCount: metrics.correct,
    accuracyPercent: metrics.accuracyPercent,
    scoreOutOf10: metrics.scoreOutOf10,
    durationSeconds: metrics.durationSeconds,
    completedAt: session.completedAt ?? Date.now(),
  };
}
