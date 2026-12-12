import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Flame,
  GraduationCap,
  Play,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import { QUESTION_BANK_MAP, QUESTION_BANKS } from '../data/banks';
import { ALL_QUESTIONS, QUESTIONS_BY_BANK, QUESTIONS_BY_TOPIC } from '../data/questions';
import { TOPICS } from '../data/topics';
import { hasSelectedOptions } from '../lib/answers';
import { computeStudyStreak, formatDurationVietnamese } from '../lib/shuffle';
import type {
  DifficultyFilter,
  QuestionBankFilter,
  QuestionStatusFilter,
  QuizSession,
  TopicId,
  UserProgressStore,
} from '../types/quiz';

interface DashboardViewProps {
  store: UserProgressStore;
  onSelectBank: (bank: QuestionBankFilter) => void;
  onStartTopicPractice: (
    topicId: TopicId,
    difficulty: DifficultyFilter,
    status: QuestionStatusFilter,
    bankFilter: QuestionBankFilter
  ) => void;
  onStartKeywordPractice: (keyword: string, topicId: TopicId, bankFilter: QuestionBankFilter) => void;
  onStartWrongReview: (bankFilter: QuestionBankFilter) => void;
  onStartBookmarkReview: (bankFilter: QuestionBankFilter) => void;
  onResumeSession: () => void;
  onDiscardSession: () => void;
  onOpenExamSetup: () => void;
  onOpenTheory: (topicId?: TopicId) => void;
  onTogglePreference: (key: 'shuffleQuestions' | 'shuffleOptions') => void;
}

const DIFFICULTY_OPTIONS: Array<{ value: DifficultyFilter; label: string }> = [
  { value: 'all', label: 'Mọi độ khó' },
  { value: 'easy', label: 'Dễ' },
  { value: 'medium', label: 'Trung bình' },
  { value: 'hard', label: 'Khó' },
];

const STATUS_OPTIONS: Array<{ value: QuestionStatusFilter; label: string }> = [
  { value: 'all', label: 'Tất cả câu' },
  { value: 'unseen', label: 'Chưa làm' },
  { value: 'wrong', label: 'Từng làm sai' },
  { value: 'bookmarked', label: 'Đã đánh dấu' },
];

export function DashboardView({
  store,
  onSelectBank,
  onStartTopicPractice,
  onStartKeywordPractice,
  onStartWrongReview,
  onStartBookmarkReview,
  onResumeSession,
  onDiscardSession,
  onOpenExamSetup,
  onOpenTheory,
  onTogglePreference,
}: DashboardViewProps) {
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('all');
  const [statusFilter, setStatusFilter] = useState<QuestionStatusFilter>('all');
  const [expandedGuideTopic, setExpandedGuideTopic] = useState<TopicId | null>(null);
  const bookmarkSet = useMemo(() => new Set(store.bookmarks), [store.bookmarks]);
  const studiedTheorySet = useMemo(
    () => new Set(store.studiedTheoryTopics ?? []),
    [store.studiedTheoryTopics]
  );
  const selectedBank = store.preferences.selectedBank;

  const scopedQuestions = useMemo(() => {
    if (selectedBank === 'all') return ALL_QUESTIONS;
    return QUESTIONS_BY_BANK[selectedBank] ?? [];
  }, [selectedBank]);

  const overview = useMemo(() => {
    const total = scopedQuestions.length;
    let seen = 0;
    let mastered = 0;
    let wrongCount = 0;
    let bookmarkCount = 0;
    let totalAttempts = 0;
    let totalCorrect = 0;

    for (const q of scopedQuestions) {
      if (bookmarkSet.has(q.id)) bookmarkCount += 1;
      const stat = store.questionStats[q.id];
      if (!stat) continue;
      seen += 1;
      totalAttempts += stat.attempts;
      totalCorrect += stat.correct;
      if (stat.lastCorrect && !stat.inWrongBank) mastered += 1;
      if (stat.inWrongBank) wrongCount += 1;
    }

    const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
    const streak = computeStudyStreak(store.studyDays);

    return {
      total,
      seen,
      mastered,
      wrongCount,
      bookmarkCount,
      accuracy,
      streak,
    };
  }, [scopedQuestions, store.questionStats, bookmarkSet, store.studyDays]);

  const activeSession = store.activeSession && !store.activeSession.completed ? store.activeSession : null;
  const activeProgress = useMemo(() => {
    if (!activeSession) return null;
    const total = activeSession.items.length;
    const answered = activeSession.items.filter(
      (item) => hasSelectedOptions(activeSession.attempts[item.questionId])
    ).length;
    const checked = activeSession.items.filter(
      (item) => activeSession.attempts[item.questionId]?.checked
    ).length;
    return {
      total,
      answered,
      checked,
      percent: total > 0 ? Math.round(((activeSession.mode === 'exam' ? answered : checked) / total) * 100) : 0,
    };
  }, [activeSession]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Page Header & Compact Readiness Strip */}
      <section className="flex flex-col gap-5 border-b border-[var(--border-default)] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Ôn thi Phát triển Ứng dụng Di động
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {ALL_QUESTIONS.length} câu hỏi trắc nghiệm bao phủ trọn vẹn 12 chủ đề chuẩn đề cương PTIT,
            phân tách rõ giữa Bộ biên soạn chuyên sâu và Bộ tham chiếu nguồn chính thống có link kiểm
            chứng.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenTheory()}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--info-border)] bg-[var(--info-soft)] px-3.5 py-2.5 text-sm font-semibold text-[var(--info)] transition-colors hover:bg-[var(--info)] hover:text-white"
          >
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>Ôn lý thuyết</span>
            <span className="rounded bg-[var(--bg-surface)]/80 px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-[var(--info)]">
              {studiedTheorySet.size}/12
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenExamSetup}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-solid)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-solid-hover)]"
          >
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span>Thi thử Tổng hợp</span>
          </button>

          <button
            type="button"
            onClick={() => onStartWrongReview(selectedBank)}
            disabled={overview.wrongCount === 0}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--danger-border)] hover:bg-[var(--danger-soft)] hover:text-[var(--danger)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Ôn câu sai</span>
            <span className="rounded-md bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-xs tabular-nums">
              {overview.wrongCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onStartBookmarkReview(selectedBank)}
            disabled={overview.bookmarkCount === 0}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--warning-border)] hover:bg-[var(--warning-soft)] hover:text-[var(--warning)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Bookmark className="h-4 w-4" aria-hidden="true" />
            <span>Đã đánh dấu</span>
            <span className="rounded-md bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-xs tabular-nums">
              {overview.bookmarkCount}
            </span>
          </button>
        </div>
      </section>

      {/* Question Bank Categorization Selector */}
      <section aria-label="Phân loại bộ câu hỏi" className="mt-5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {(
            [
              {
                id: 'all' as const,
                label: 'Tất cả 2 bộ câu hỏi',
                count: ALL_QUESTIONS.length,
                desc: 'Tổng hợp trọn bộ biên soạn PTIT và nguồn mở chính thống quốc tế.',
              },
              ...QUESTION_BANKS.map((b) => ({
                id: b.id,
                label: b.shortLabel,
                count: QUESTIONS_BY_BANK[b.id]?.length ?? 0,
                desc: b.description,
              })),
            ] as const
          ).map((tab) => {
            const active = selectedBank === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectBank(tab.id)}
                className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] ring-1 ring-[var(--accent)]'
                    : 'border-[var(--border-default)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[var(--text-primary)]">{tab.label}</span>
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-xs font-semibold tabular-nums ${
                      active
                        ? 'bg-[var(--accent-solid)] text-[var(--accent-contrast)]'
                        : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {tab.count} câu
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {tab.desc}
                </p>
              </button>
            );
          })}
        </div>

        {selectedBank !== 'all' && (
          <p className="mt-2 text-xs text-[var(--text-muted)]">
            Đang hiển thị:{' '}
            <strong className="text-[var(--text-secondary)]">
              {QUESTION_BANK_MAP[selectedBank].title}
            </strong>{' '}
            — {QUESTION_BANK_MAP[selectedBank].attribution}.
          </p>
        )}
      </section>

      {/* Active Checkpoint Resume Banner */}
      {activeSession && activeProgress && (
        <ActiveCheckpointBanner
          session={activeSession}
          answered={activeProgress.answered}
          checked={activeProgress.checked}
          total={activeProgress.total}
          percent={activeProgress.percent}
          onResume={onResumeSession}
          onDiscard={onDiscardSession}
        />
      )}

      {/* Compact Study Telemetry Row */}
      <section
        aria-label="Thống kê ôn tập nhanh"
        className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-3">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Đã nắm vững</span>
            <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />
          </div>
          <p className="mt-1.5 text-xl font-bold tabular-nums text-[var(--text-primary)]">
            {overview.mastered}
            <span className="text-sm font-normal text-[var(--text-muted)]">/{overview.total}</span>
          </p>
          <div
            role="progressbar"
            aria-label="Tiến độ nắm vững toàn bộ ngân hàng câu hỏi"
            aria-valuenow={overview.total > 0 ? Math.round((overview.mastered / overview.total) * 100) : 0}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]"
          >
            <div
              className="h-full rounded-full bg-[var(--success)] transition-all duration-300"
              style={{
                width: `${overview.total > 0 ? Math.round((overview.mastered / overview.total) * 100) : 0}%`,
              }}
            />
          </div>
        </div>

        <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-3">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Độ chính xác</span>
            <BookOpen className="h-3.5 w-3.5 text-[var(--info)]" aria-hidden="true" />
          </div>
          <p className="mt-1.5 text-xl font-bold tabular-nums text-[var(--text-primary)]">
            {overview.seen > 0 ? `${overview.accuracy}%` : '—'}
          </p>
          <p className="mt-1 text-xs tabular-nums text-[var(--text-muted)]">
            Đã tiếp cận {overview.seen}/{overview.total} câu
          </p>
        </div>

        <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-3">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Ngân hàng câu sai</span>
            <AlertCircle className="h-3.5 w-3.5 text-[var(--danger)]" aria-hidden="true" />
          </div>
          <p className="mt-1.5 text-xl font-bold tabular-nums text-[var(--text-primary)]">
            {overview.wrongCount}
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {overview.wrongCount > 0 ? 'Nên ôn lại trước khi thi' : 'Chưa có câu sai tồn đọng'}
          </p>
        </div>

        <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-3">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Chuỗi ngày học</span>
            <Flame className="h-3.5 w-3.5 text-[var(--warning)]" aria-hidden="true" />
          </div>
          <p className="mt-1.5 text-xl font-bold tabular-nums text-[var(--text-primary)]">
            {overview.streak}{' '}
            <span className="text-sm font-normal text-[var(--text-muted)]">ngày</span>
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {store.history.length} phiên đã hoàn thành
          </p>
        </div>
      </section>

      {/* Practice Filter Bar */}
      <section
        aria-label="Bộ lọc luyện tập theo chủ đề"
        className="mt-8 flex flex-col gap-3 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Bộ lọc đề
          </span>

          <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Lọc độ khó">
            {DIFFICULTY_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                aria-pressed={difficultyFilter === opt.value}
                onClick={() => setDifficultyFilter(opt.value)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  difficultyFilter === opt.value
                    ? 'bg-[var(--text-primary)] text-[var(--bg-surface)]'
                    : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <span className="hidden h-4 w-px bg-[var(--border-default)] sm:inline-block" aria-hidden="true" />

          <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Lọc trạng thái câu hỏi">
            {STATUS_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                aria-pressed={statusFilter === opt.value}
                onClick={() => setStatusFilter(opt.value)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  statusFilter === opt.value
                    ? 'bg-[var(--accent-solid)] text-[var(--accent-contrast)]'
                    : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-default)] pt-3 lg:border-t-0 lg:pt-0">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
            <input
              type="checkbox"
              checked={store.preferences.shuffleQuestions}
              onChange={() => onTogglePreference('shuffleQuestions')}
              className="h-4 w-4 rounded accent-[var(--accent)]"
            />
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Xáo trộn câu</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
            <input
              type="checkbox"
              checked={store.preferences.shuffleOptions}
              onChange={() => onTogglePreference('shuffleOptions')}
              className="h-4 w-4 rounded accent-[var(--accent)]"
            />
            <span>Xáo trộn đáp án A–D</span>
          </label>
        </div>
      </section>

      {/* 12 MAD Topics Curriculum List */}
      <section aria-labelledby="topics-heading" className="mt-6">
        <div className="flex items-baseline justify-between">
          <h2 id="topics-heading" className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
            12 Chủ đề ôn tập trọng tâm
          </h2>
          <p className="text-xs text-[var(--text-muted)]">
            Bấm từ khóa để luyện nhanh theo từng khái niệm
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {TOPICS.map((topic) => {
            const allTopicQuestions = QUESTIONS_BY_TOPIC[topic.id] ?? [];
            const topicQuestions =
              selectedBank === 'all'
                ? allTopicQuestions
                : allTopicQuestions.filter((q) => q.bankId === selectedBank);
            const matchingCount = topicQuestions.filter((q) => {
              if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false;
              if (statusFilter === 'unseen') return !store.questionStats[q.id];
              if (statusFilter === 'wrong') return Boolean(store.questionStats[q.id]?.inWrongBank);
              if (statusFilter === 'bookmarked') return bookmarkSet.has(q.id);
              return true;
            }).length;

            let topicMastered = 0;
            let topicWrong = 0;
            for (const q of topicQuestions) {
              const st = store.questionStats[q.id];
              if (st?.lastCorrect && !st.inWrongBank) topicMastered += 1;
              if (st?.inWrongBank) topicWrong += 1;
            }
            const masteryPct =
              topicQuestions.length > 0
                ? Math.round((topicMastered / topicQuestions.length) * 100)
                : 0;
            const isGuideOpen = expandedGuideTopic === topic.id;

            return (
              <article
                key={topic.id}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-sm)] transition-colors hover:border-[var(--border-strong)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--text-primary)]">
                        {topic.id}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                        {topicQuestions.length} câu
                      </span>
                      {topicWrong > 0 && (
                        <span className="rounded bg-[var(--danger-soft)] px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-[var(--danger)]">
                          {topicWrong} câu sai
                        </span>
                      )}
                      {studiedTheorySet.has(topic.id) && (
                        <span className="inline-flex items-center gap-1 rounded bg-[var(--success-soft)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--success)]">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          <span>Đã ôn LT</span>
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-semibold tabular-nums text-[var(--text-secondary)]">
                      {topicMastered}/{topicQuestions.length} vững ({masteryPct}%)
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-base font-bold leading-snug text-[var(--text-primary)]">
                    {topic.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {topic.subtitle}
                  </p>

                  {/* Thin progress bar */}
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                    <div
                      className="h-full rounded-full bg-[var(--success)] transition-all duration-300"
                      style={{ width: `${masteryPct}%` }}
                    />
                  </div>

                  {/* Clickable Syllabus Keywords */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {topic.keywords.map((kw) => (
                      <button
                        key={kw}
                        type="button"
                        onClick={() => onStartKeywordPractice(kw, topic.id, selectedBank)}
                        title={`Luyện các câu hỏi chứa từ khóa "${kw}"`}
                        className="rounded-md border border-[var(--border-default)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                      >
                        {kw}
                      </button>
                    ))}
                  </div>

                  {/* Inline Study Guide Disclosure */}
                  {isGuideOpen && (
                    <div className="animate-panel-reveal mt-3.5 rounded-lg border border-[var(--info-border)] bg-[var(--info-soft)] p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                      <p className="font-semibold text-[var(--info)]">Trọng tâm ôn thi {topic.id}</p>
                      <p className="mt-1 text-[var(--text-secondary)]">{topic.studyGuide}</p>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-default)] pt-3.5">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenTheory(topic.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--info)] hover:underline"
                    >
                      <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Ôn lý thuyết</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setExpandedGuideTopic(isGuideOpen ? null : topic.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      aria-expanded={isGuideOpen}
                    >
                      {isGuideOpen ? (
                        <>
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Thu gọn trọng tâm</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Trọng tâm thi</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={matchingCount === 0}
                    onClick={() =>
                      onStartTopicPractice(topic.id, difficultyFilter, statusFilter, selectedBank)
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--text-primary)] px-3.5 py-2 text-xs font-semibold text-[var(--bg-surface)] transition-colors hover:bg-[var(--accent-solid)] hover:text-[var(--accent-contrast)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <span>
                      {matchingCount > 0 ? `Luyện ngay (${matchingCount} câu)` : 'Không có câu khớp lọc'}
                    </span>
                    {matchingCount > 0 && <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

interface ActiveCheckpointBannerProps {
  session: QuizSession;
  answered: number;
  checked: number;
  total: number;
  percent: number;
  onResume: () => void;
  onDiscard: () => void;
}

function ActiveCheckpointBanner({
  session,
  answered,
  checked,
  total,
  percent,
  onResume,
  onDiscard,
}: ActiveCheckpointBannerProps) {
  const modeLabel =
    session.mode === 'exam'
      ? 'Thi thử'
      : session.mode === 'wrong-review'
        ? 'Ôn câu sai'
        : session.mode === 'bookmarked'
          ? 'Câu đã đánh dấu'
          : session.mode === 'keyword'
            ? 'Theo từ khóa'
            : 'Luyện tập';

  return (
    <section
      aria-label="Checkpoint phiên làm bài đang dở"
      className="mt-5 flex flex-col gap-4 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded bg-[var(--accent-solid)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-contrast)]">
            Checkpoint đã lưu · {modeLabel}
          </span>
          {session.mode === 'exam' && typeof session.remainingSeconds === 'number' && (
            <span className="font-mono text-xs font-semibold tabular-nums text-[var(--accent)]">
              Còn {formatDurationVietnamese(session.remainingSeconds)}
            </span>
          )}
        </div>
        <h2 className="mt-1.5 truncate text-sm font-bold text-[var(--text-primary)]">
          {session.title}
        </h2>
        <div className="mt-2 flex items-center gap-3">
          <div className="h-1.5 w-44 max-w-full overflow-hidden rounded-full bg-[var(--bg-surface)]">
            <div
              className="h-full rounded-full bg-[var(--accent)]"
              style={{ width: `${percent}%` }}
            />
          </div>
          <span className="text-xs tabular-nums text-[var(--text-secondary)]">
            {session.mode === 'exam'
              ? `Đã chọn ${answered}/${total} câu`
              : `Đã kiểm tra ${checked}/${total} câu`}{' '}
            · Đang ở câu {session.currentIndex + 1}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={onResume}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-solid)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-solid-hover)]"
        >
          <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          <span>Tiếp tục làm bài</span>
        </button>
        <button
          type="button"
          onClick={onDiscard}
          aria-label="Xóa checkpoint phiên đang dở"
          title="Hủy phiên đang dở"
          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--danger-border)] hover:text-[var(--danger)]"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Hủy phiên</span>
        </button>
      </div>
    </section>
  );
}
