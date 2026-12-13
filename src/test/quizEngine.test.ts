import { describe, expect, it } from 'vitest';
import { ALL_QUESTIONS, QUESTION_MAP } from '../data/questions';
import { TOPICS } from '../data/topics';
import {
  checkQuestionInSession,
  computeSessionMetrics,
  createQuizSession,
  revealHintInSession,
  selectOptionInSession,
  selectQuestionsForMockExam,
  selectQuestionsForPractice,
  submitSession,
  toggleFlagInSession,
} from '../lib/quizEngine';
import { computeStudyStreak, formatTimer, getDisplayedCorrectIndex } from '../lib/shuffle';
import {
  createEmptyStore,
  exportProgressJson,
  parseImportedProgressJson,
  sanitizeStore,
} from '../lib/storage';

describe('Quiz Engine & Persistence', () => {
  it('selects stratified mock exam questions covering all 12 topics', () => {
    const exam50 = selectQuestionsForMockExam(ALL_QUESTIONS, 50);
    expect(exam50).toHaveLength(50);

    const topicCounts = new Map<string, number>();
    for (const q of exam50) {
      topicCounts.set(q.topicId, (topicCounts.get(q.topicId) ?? 0) + 1);
    }

    for (const topic of TOPICS) {
      const count = topicCounts.get(topic.id) ?? 0;
      expect(count).toBeGreaterThanOrEqual(4);
      expect(count).toBeLessThanOrEqual(5);
    }
  });

  it('tracks shuffled option order accurately when checking practice answers', () => {
    const sample = ALL_QUESTIONS.slice(0, 5);
    const session = createQuizSession({
      mode: 'practice',
      title: 'Test Practice',
      subtitle: '5 câu',
      questions: sample,
      shuffleQuestions: false,
      shuffleOptions: true,
    });

    const firstItem = session.items[0];
    const firstQ = QUESTION_MAP[firstItem.questionId];
    const correctDisplayIdx = getDisplayedCorrectIndex(firstQ, firstItem.optionOrder);
    const wrongDisplayIdx = (correctDisplayIdx + 1) % 4;

    // Select correct displayed option and check
    const selected = selectOptionInSession(session, firstQ.id, correctDisplayIdx);
    const checked = checkQuestionInSession(selected, QUESTION_MAP, firstQ.id);
    expect(checked).not.toBeNull();
    expect(checked!.isCorrect).toBe(true);
    expect(checked!.session.attempts[firstQ.id].checked).toBe(true);

    // Locked after check in practice mode
    const triedChange = selectOptionInSession(checked!.session, firstQ.id, wrongDisplayIdx);
    expect(triedChange.attempts[firstQ.id].selectedDisplayIndex).toBe(correctDisplayIdx);
  });

  it('grades exactly the selected set after shuffling and restoring a mixed session', () => {
    const question = QUESTION_MAP['MAD-PHOTO-5264'];
    const session = createQuizSession({
      mode: 'exam',
      title: 'Mock Exam',
      subtitle: 'Chọn nhiều phương án',
      questions: [question, ALL_QUESTIONS[0]],
      shuffleQuestions: false,
      shuffleOptions: true,
      rng: () => 0,
    });

    const order = session.items[0].optionOrder;
    const [first, second] = question.correctIndices!.map((index) => order.indexOf(index));
    expect(order).not.toEqual([0, 1, 2, 3]);
    const distractor = order.findIndex((index) => !question.correctIndices!.some((key) => key === index));
    const subset = selectOptionInSession(session, question.id, first);
    expect(submitSession(subset, QUESTION_MAP).gradedIds[0]?.isCorrect).toBe(false);
    const exact = selectOptionInSession(subset, question.id, second);
    const extra = selectOptionInSession(exact, question.id, distractor);
    expect(submitSession(extra, QUESTION_MAP).gradedIds[0]?.isCorrect).toBe(false);
    const toggled = selectOptionInSession(extra, question.id, distractor);
    const restored = sanitizeStore({ ...createEmptyStore(), activeSession: toggled }).activeSession!;
    expect(restored.attempts[question.id].selectedDisplayIndices).toEqual([first, second]);
    expect(restored.attempts[ALL_QUESTIONS[0].id].selectedDisplayIndex).toBeNull();
    const result = submitSession(restored, QUESTION_MAP);
    expect(result.gradedIds).toEqual([{ questionId: question.id, isCorrect: true }]);
    expect(computeSessionMetrics(result.session, QUESTION_MAP)).toMatchObject({
      answered: 1,
      correct: 1,
      unanswered: 1,
    });
  });

  it('allows changing answers in exam mode until submit and grades blanks as wrong', () => {
    const sample = ALL_QUESTIONS.slice(0, 4);
    let session = createQuizSession({
      mode: 'exam',
      title: 'Mock Exam',
      subtitle: '4 câu',
      questions: sample,
      shuffleQuestions: false,
      shuffleOptions: false,
      timeLimitSeconds: 600,
    });

    const q0 = sample[0];
    const q1 = sample[1];

    // Pick wrong first, then change to right before submit
    session = selectOptionInSession(session, q0.id, (q0.correctIndex + 1) % 4);
    session = selectOptionInSession(session, q0.id, q0.correctIndex);
    // Pick wrong on q1
    session = selectOptionInSession(session, q1.id, (q1.correctIndex + 1) % 4);
    // Flag q2, leave q2 and q3 blank
    session = toggleFlagInSession(session, sample[2].id);

    const { session: finished } = submitSession(session, QUESTION_MAP);
    expect(finished.completed).toBe(true);

    const metrics = computeSessionMetrics(finished, QUESTION_MAP);
    expect(metrics.total).toBe(4);
    expect(metrics.answered).toBe(2);
    expect(metrics.correct).toBe(1);
    expect(metrics.wrong).toBe(3);
    expect(metrics.flagged).toBe(1);
    expect(metrics.scoreOutOf10).toBe(2.5);
  });

  it('computes study streak accurately across consecutive days', () => {
    const today = new Date(2026, 11, 12); // 2026-12-12
    expect(computeStudyStreak(['2026-12-10', '2026-12-11', '2026-12-12'], today)).toBe(3);
    expect(computeStudyStreak(['2026-12-10', '2026-12-11'], today)).toBe(2);
    expect(computeStudyStreak(['2026-12-08', '2026-12-09'], today)).toBe(0);
    expect(formatTimer(65)).toBe('01:05');
  });

  it('sanitizes corrupted data and round-trips JSON backups cleanly', () => {
    const validIds = new Set(ALL_QUESTIONS.map((q) => q.id));
    expect(sanitizeStore(null, validIds).version).toBe(1);
    expect(sanitizeStore({ bookmarks: ['INVALID-ID', ALL_QUESTIONS[0].id] }, validIds).bookmarks).toEqual([
      ALL_QUESTIONS[0].id,
    ]);

    const store = createEmptyStore();
    store.bookmarks = [ALL_QUESTIONS[0].id];
    const json = exportProgressJson(store);
    const imported = parseImportedProgressJson(json, validIds);
    expect(imported.ok).toBe(true);
    if (imported.ok) {
      expect(imported.store.bookmarks).toEqual([ALL_QUESTIONS[0].id]);
    }

    const bad = parseImportedProgressJson('{not-json', validIds);
    expect(bad.ok).toBe(false);
  });

  it('defends against hostile/corrupted JSON import payloads (missing scoreOutOf10, bad optionOrder, NaN, proto keys)', () => {
    const validIds = new Set(ALL_QUESTIONS.map((q) => q.id));
    const qId = ALL_QUESTIONS[0].id;
    const hostilePayload = JSON.stringify({
      version: 1,
      activeSession: {
        id: 'sess_bad',
        mode: 'practice',
        title: 'Bad Session',
        items: [
          { questionId: qId, optionOrder: [0, 0, 0, 0] }, // invalid duplicate optionOrder
          { questionId: qId, optionOrder: [0.5, 1, 2, 3] }, // invalid float
          { questionId: qId, optionOrder: [3, 2, 1, 0] }, // valid
          { questionId: qId, optionOrder: [0, 1, 2, 3] }, // duplicate questionId -> ignored
        ],
        attempts: {
          [qId]: { selectedDisplayIndex: 1.5, checked: true, isCorrect: null, flagged: true },
        },
        remainingSeconds: -50,
      },
      questionStats: {
        constructor: { attempts: 99, correct: 99 },
        [qId]: { attempts: 3, correct: 999, lastCorrect: true, lastSeenAt: -10, inWrongBank: false },
      },
      history: [
        { id: 'h1', title: 'Missing score', totalQuestions: 10, completedAt: Date.now() },
        { id: 'h1', title: 'Duplicate id', totalQuestions: 10, completedAt: Date.now() },
      ],
    });

    const parsed = parseImportedProgressJson(hostilePayload, validIds);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;

    const s = parsed.store;
    expect(s.activeSession?.items).toHaveLength(1);
    expect(s.activeSession?.items[0].optionOrder).toEqual([3, 2, 1, 0]);
    expect(s.activeSession?.attempts[qId].selectedDisplayIndex).toBeNull();
    expect(s.activeSession?.attempts[qId].checked).toBe(false);
    expect(s.questionStats[qId].correct).toBe(3); // clamped <= attempts
    expect(Object.prototype.hasOwnProperty.call(s.questionStats, 'constructor')).toBe(false);
    expect(s.history).toHaveLength(1);
    expect(s.history[0].scoreOutOf10).toBe(0);
    expect(formatTimer(Number.NaN)).toBe('00:00');
  });

  it('tracks hint usage in practice sessions, blocks hints in exam mode, and sanitizes studiedTheoryTopics', () => {
    const sample = ALL_QUESTIONS.slice(0, 2);
    const practice = createQuizSession({
      mode: 'practice',
      title: 'Practice Hint',
      subtitle: '2 câu',
      questions: sample,
      shuffleQuestions: false,
      shuffleOptions: false,
    });
    const withHint = revealHintInSession(practice, sample[0].id);
    expect(withHint.attempts[sample[0].id].hintUsed).toBe(true);

    const exam = createQuizSession({
      mode: 'exam',
      title: 'Strict Exam',
      subtitle: '2 câu',
      questions: sample,
      shuffleQuestions: false,
      shuffleOptions: false,
      timeLimitSeconds: 600,
    });
    const blockedExam = revealHintInSession(exam, sample[0].id);
    expect(blockedExam.attempts[sample[0].id].hintUsed).toBe(false);

    const sanitized = sanitizeStore({
      studiedTheoryTopics: ['MAD-MVP', 'INVALID-TOPIC', 'MAD-MVP', 'MAD-SEC'],
      history: [
        {
          id: 'h_exam_1',
          mode: 'exam',
          title: 'ĐỀ 01',
          examPaperId: 'exam-ptit-01',
          totalQuestions: 50,
          answeredCount: 50,
          correctCount: 42,
          accuracyPercent: 84,
          scoreOutOf10: 8.4,
          durationSeconds: 1200,
          completedAt: Date.now(),
        },
        {
          id: 'h_exam_bad',
          mode: 'exam',
          title: 'Hostile',
          examPaperId: 'constructor',
          totalQuestions: 10,
          answeredCount: 10,
          correctCount: 5,
          accuracyPercent: 50,
          scoreOutOf10: 5,
          durationSeconds: 100,
          completedAt: Date.now(),
        },
      ],
    });
    expect(sanitized.studiedTheoryTopics).toEqual(['MAD-MVP', 'MAD-SEC']);
    expect(sanitized.history[0].examPaperId).toBe('exam-ptit-01');
    expect(sanitized.history[1].examPaperId).toBeUndefined();

    const highYieldFlow = selectQuestionsForPractice(ALL_QUESTIONS, {
      bankFilter: 'high-yield',
      topicId: 'MAD-FLOW',
      difficultyFilter: 'all',
      statusFilter: 'all',
      questionStats: {},
      bookmarks: [],
    });
    expect(highYieldFlow).toHaveLength(30);
    expect(
      sanitizeStore({ preferences: { selectedBank: 'high-yield' } }).preferences.selectedBank
    ).toBe('high-yield');
  });
});
