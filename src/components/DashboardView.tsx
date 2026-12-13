import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  FileCheck2,
  GraduationCap,
  Play,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import { CURATED_EXAM_PAPERS } from '../data/curatedExams';
import { QUESTION_BANK_MAP, QUESTION_BANKS } from '../data/banks';
import { HIGH_YIELD_PER_TOPIC, HIGH_YIELD_QUESTIONS } from '../data/highYieldSelection';
import { ALL_QUESTIONS, QUESTIONS_BY_BANK, QUESTIONS_BY_TOPIC } from '../data/questions';
import { TOPICS } from '../data/topics';
import { hasSelectedOptions } from '../lib/answers';
import { matchesBankFilter } from '../lib/quizEngine';
import { computeStudyStreak, formatDurationVietnamese, getLocalIsoDate } from '../lib/shuffle';
import type {
  DifficultyFilter,
  QuestionBankFilter,
  QuestionStatusFilter,
  QuizSession,
  TopicId,
  UserProgressStore,
} from '../types/quiz';
import { TOPIC_VISUAL_META } from './ui/topicMeta';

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
  onOpenExamPapers: () => void;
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

const COLLAPSED_KEYWORD_COUNT = 5;

function getLast7Days(studyDays: readonly string[]) {
  const set = new Set(studyDays);
  const days: Array<{ key: string; short: string; active: boolean; isToday: boolean }> = [];
  const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const now = new Date();
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const key = getLocalIsoDate(d);
    days.push({
      key,
      short: dayNames[d.getDay()],
      active: set.has(key),
      isToday: i === 0,
    });
  }
  return days;
}

export function DashboardView({
  store,
  onSelectBank,
  onStartTopicPractice,
  onStartKeywordPractice,
  onStartWrongReview,
  onStartBookmarkReview,
  onResumeSession,
  onDiscardSession,
  onOpenExamPapers,
  onOpenExamSetup,
  onOpenTheory,
  onTogglePreference,
}: DashboardViewProps) {
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('all');
  const [statusFilter, setStatusFilter] = useState<QuestionStatusFilter>('all');
  const [expandedGuideTopic, setExpandedGuideTopic] = useState<TopicId | null>(null);
  const [expandedKeywords, setExpandedKeywords] = useState<Record<string, boolean>>({});

  const bookmarkSet = useMemo(() => new Set(store.bookmarks), [store.bookmarks]);
  const studiedTheorySet = useMemo(
    () => new Set(store.studiedTheoryTopics ?? []),
    [store.studiedTheoryTopics]
  );
  const selectedBank = store.preferences.selectedBank;

  const scopedQuestions = useMemo(() => {
    if (selectedBank === 'all') return ALL_QUESTIONS;
    if (selectedBank === 'high-yield') return HIGH_YIELD_QUESTIONS;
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
    const masteryPercent = total > 0 ? Math.round((mastered / total) * 100) : 0;
    const streak = computeStudyStreak(store.studyDays);

    return {
      total,
      seen,
      mastered,
      masteryPercent,
      wrongCount,
      bookmarkCount,
      accuracy,
      streak,
    };
  }, [scopedQuestions, store.questionStats, bookmarkSet, store.studyDays]);

  const recentDays = useMemo(() => getLast7Days(store.studyDays), [store.studyDays]);

  const activeSession =
    store.activeSession && !store.activeSession.completed ? store.activeSession : null;
  const activeProgress = useMemo(() => {
    if (!activeSession) return null;
    const total = activeSession.items.length;
    const answered = activeSession.items.filter((item) =>
      hasSelectedOptions(activeSession.attempts[item.questionId])
    ).length;
    const checked = activeSession.items.filter(
      (item) => activeSession.attempts[item.questionId]?.checked
    ).length;
    return {
      total,
      answered,
      checked,
      percent:
        total > 0
          ? Math.round(((activeSession.mode === 'exam' ? answered : checked) / total) * 100)
          : 0,
    };
  }, [activeSession]);

  return (
    <div>
      {/* Full-bleed Architectural Command Header Band */}
      <section
        aria-label="Tổng quan ôn tập và hành động nhanh"
        className="border-b border-[var(--border-default)] bg-[var(--bg-band)]"
      >
        <div className="mx-auto max-w-[1220px] px-4 py-6 sm:px-6 sm:py-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            {/* Title + Unified Single-Row Action Bar */}
            <div className="min-w-0 max-w-2xl">
              <h1 className="text-2xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[2rem] sm:leading-tight">
                Ôn thi Phát triển Ứng dụng Di động
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {ALL_QUESTIONS.length} câu hỏi chuẩn hóa trên 12 chủ đề đề cương PTIT, kết hợp sơ đồ
                lý thuyết trực quan và nguồn mở kiểm chứng.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onOpenExamPapers}
                  className="btn-primary inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold"
                >
                  <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                  <span>Bộ đề thi</span>
                  <span className="font-mono text-xs tabular-nums opacity-80">
                    {CURATED_EXAM_PAPERS.length} đề
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onOpenExamSetup}
                  className="btn-secondary inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-semibold"
                >
                  <ClipboardCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>Thi thử Tổng hợp</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenTheory()}
                  className="btn-secondary inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-semibold"
                >
                  <GraduationCap className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>Ôn lý thuyết</span>
                  <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                    {studiedTheorySet.size}/12
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onStartWrongReview(selectedBank)}
                  disabled={overview.wrongCount === 0}
                  className="btn-secondary inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[var(--danger)]" aria-hidden="true" />
                  <span>Ôn câu sai</span>
                  <span className="font-mono tabular-nums text-[var(--text-muted)]">
                    {overview.wrongCount}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onStartBookmarkReview(selectedBank)}
                  disabled={overview.bookmarkCount === 0}
                  className="btn-secondary inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Bookmark className="h-3.5 w-3.5 text-[var(--warning)]" aria-hidden="true" />
                  <span>Đã đánh dấu</span>
                  <span className="font-mono tabular-nums text-[var(--text-muted)]">
                    {overview.bookmarkCount}
                  </span>
                </button>
              </div>
            </div>

            {/* Clean Hairline Telemetry Strip (Zero Duplicate Rings) */}
            <div className="grid shrink-0 grid-cols-3 divide-x divide-[var(--border-default)] border-t border-[var(--border-default)] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
              <div className="pr-4 sm:pr-6">
                <p className="text-xs font-medium text-[var(--text-muted)]">Nắm vững</p>
                <p className="mt-1 font-mono text-2xl font-bold tracking-tight tabular-nums text-[var(--text-primary)]">
                  {overview.masteryPercent}%
                </p>
                <p className="mt-0.5 font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                  {overview.mastered}/{overview.total} câu
                </p>
              </div>

              <div className="px-4 sm:px-6">
                <p className="text-xs font-medium text-[var(--text-muted)]">Chính xác</p>
                <p className="mt-1 font-mono text-2xl font-bold tracking-tight tabular-nums text-[var(--text-primary)]">
                  {overview.seen > 0 ? `${overview.accuracy}%` : '—'}
                </p>
                <p className="mt-0.5 font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                  {overview.seen} đã tiếp cận
                </p>
              </div>

              <div className="pl-4 sm:pl-6">
                <p className="text-xs font-medium text-[var(--text-muted)]">Chuỗi học</p>
                <p className="mt-1 font-mono text-2xl font-bold tracking-tight tabular-nums text-[var(--text-primary)]">
                  {overview.streak}
                  <span className="ml-1 font-sans text-xs font-medium text-[var(--text-muted)]">
                    ngày
                  </span>
                </p>
                <div className="mt-1.5 flex items-center gap-1" aria-label="Nhịp học 7 ngày gần nhất">
                  {recentDays.map((day) => (
                    <span
                      key={day.key}
                      title={`${day.key}: ${day.active ? 'Đã ôn tập' : 'Chưa ôn tập'}`}
                      className={`h-1.5 w-3 rounded-[2px] ${
                        day.active
                          ? 'bg-[var(--accent-solid)]'
                          : day.isToday
                            ? 'bg-[var(--border-strong)]'
                            : 'bg-[var(--border-default)]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="mx-auto max-w-[1220px] px-4 py-6 sm:px-6">
        {/* Active Checkpoint Resume Strip */}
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

        {/* Seamless 4-Segment Bank & High-Yield Switcher */}
        <section aria-label="Phân loại bộ câu hỏi">
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[var(--border-default)] bg-[var(--border-default)] md:grid-cols-2 xl:grid-cols-4">
            {(
              [
                {
                  id: 'all' as const,
                  label: 'Tất cả 2 bộ câu hỏi',
                  countLabel: `${ALL_QUESTIONS.length} câu`,
                  desc: 'Tổng hợp trọn bộ biên soạn PTIT và nguồn mở chính thống quốc tế.',
                  highlight: false,
                },
                ...QUESTION_BANKS.map((b) => ({
                  id: b.id,
                  label: b.shortLabel,
                  countLabel: `${QUESTIONS_BY_BANK[b.id]?.length ?? 0} câu`,
                  desc: b.description,
                  highlight: false,
                })),
                {
                  id: 'high-yield' as const,
                  label: 'Chọn lọc ra thi',
                  countLabel: `${HIGH_YIELD_PER_TOPIC} câu/chủ đề`,
                  desc: `Tuyển chọn ${HIGH_YIELD_PER_TOPIC} câu xác suất thi cao nhất cho từng chủ đề (${HIGH_YIELD_QUESTIONS.length} câu · phủ 100% từ khóa).`,
                  highlight: true,
                },
              ] as const
            ).map((tab) => {
              const active = selectedBank === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectBank(tab.id)}
                  className={`relative flex flex-col justify-between p-4 text-left transition-colors ${
                    active
                      ? 'bg-[var(--accent-soft)]'
                      : 'bg-[var(--bg-canvas)] hover:bg-[var(--bg-band)]'
                  }`}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 right-0 left-0 h-[2px] bg-[var(--accent-solid)]"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5">
                      <span
                        className={`text-sm font-bold ${
                          active ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'
                        }`}
                      >
                        {tab.label}
                      </span>
                      {tab.highlight && (
                        <span className="rounded bg-[var(--accent-solid)] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                          Trọng tâm
                        </span>
                      )}
                    </span>
                    <span
                      className={`shrink-0 font-mono text-xs font-semibold tabular-nums ${
                        active ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {tab.countLabel}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {tab.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {selectedBank !== 'all' && (
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              Đang hiển thị:{' '}
              {selectedBank === 'high-yield' ? (
                <>
                  <strong className="text-[var(--text-secondary)]">
                    Chọn lọc câu hỏi trọng tâm ra thi ({HIGH_YIELD_PER_TOPIC} câu/chủ đề ·{' '}
                    {HIGH_YIELD_QUESTIONS.length} câu)
                  </strong>{' '}
                  — Ưu tiên ảnh đề thực tế PTIT, câu chọn nhiều đáp án, đọc code và câu chuẩn phủ
                  đủ 100% từ khóa cho từng chủ đề.
                </>
              ) : (
                <>
                  <strong className="text-[var(--text-secondary)]">
                    {QUESTION_BANK_MAP[selectedBank].title}
                  </strong>{' '}
                  — {QUESTION_BANK_MAP[selectedBank].attribution}.
                </>
              )}
            </p>
          )}
        </section>

        {/* Flat Filter & Shuffle Control Bar */}
        <section
          aria-label="Bộ lọc luyện tập theo chủ đề"
          className="mt-5 flex flex-col gap-3 border-y border-[var(--border-default)] py-3.5 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)]">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Lọc đề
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
                      ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <span
              className="hidden h-4 w-px bg-[var(--border-default)] sm:inline-block"
              aria-hidden="true"
            />

            <div
              className="flex flex-wrap items-center gap-1"
              role="group"
              aria-label="Lọc trạng thái câu hỏi"
            >
              {STATUS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={statusFilter === opt.value}
                  onClick={() => setStatusFilter(opt.value)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    statusFilter === opt.value
                      ? 'bg-[var(--accent-solid)] text-[var(--accent-contrast)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
              <input
                type="checkbox"
                checked={store.preferences.shuffleQuestions}
                onChange={() => onTogglePreference('shuffleQuestions')}
                className="h-3.5 w-3.5 rounded accent-[var(--accent)]"
              />
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Xáo trộn câu</span>
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
              <input
                type="checkbox"
                checked={store.preferences.shuffleOptions}
                onChange={() => onTogglePreference('shuffleOptions')}
                className="h-3.5 w-3.5 rounded accent-[var(--accent)]"
              />
              <span>Xáo trộn đáp án A–D</span>
            </label>
          </div>
        </section>

        {/* 12 MAD Topics — Swiss Architectural Hairline Grid */}
        <section aria-labelledby="topics-heading" className="mt-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="topics-heading"
              className="text-lg font-bold tracking-tight text-[var(--text-primary)]"
            >
              12 Chủ đề ôn tập trọng tâm
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Chọn từ khóa để luyện nhanh theo khái niệm hoặc mở toàn bộ chuyên đề
            </p>
          </div>

          <div className="mt-4 grid grid-cols-1 overflow-hidden rounded-lg border border-[var(--border-default)] bg-[var(--border-default)] gap-px md:grid-cols-2">
            {TOPICS.map((topic) => {
              const visual = TOPIC_VISUAL_META[topic.id];
              const allTopicQuestions = QUESTIONS_BY_TOPIC[topic.id] ?? [];
              const topicQuestions = allTopicQuestions.filter((q) =>
                matchesBankFilter(q, selectedBank)
              );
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
              const isKwExpanded = Boolean(expandedKeywords[topic.id]);
              const visibleKeywords = isKwExpanded
                ? topic.keywords
                : topic.keywords.slice(0, COLLAPSED_KEYWORD_COUNT);
              const hiddenKwCount = topic.keywords.length - COLLAPSED_KEYWORD_COUNT;

              return (
                <article
                  key={topic.id}
                  className="flex flex-col justify-between bg-[var(--bg-canvas)] p-5 transition-colors hover:bg-[var(--bg-band)]/70"
                >
                  <div>
                    {/* Architectural Meta Row */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold tabular-nums text-[var(--text-muted)]">
                          {String(topic.order).padStart(2, '0')}
                        </span>
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: visual.colorVar }}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
                          {topic.id}
                        </span>
                        {topicWrong > 0 && (
                          <span className="rounded bg-[var(--danger-soft)] px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-[var(--danger)]">
                            {topicWrong} câu sai
                          </span>
                        )}
                        {studiedTheorySet.has(topic.id) && (
                          <span className="inline-flex items-center gap-1 rounded bg-[var(--success-soft)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--success)]">
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            <span>Đã ôn LT</span>
                          </span>
                        )}
                      </div>

                      <span className="shrink-0 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                        {topicMastered}/{topicQuestions.length} vững ({masteryPct}%)
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="mt-2.5 text-base font-bold leading-snug text-[var(--text-primary)]">
                      {topic.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {topic.subtitle}
                    </p>

                    {/* Single Crisp 2px Progress Hairline */}
                    <div
                      role="progressbar"
                      aria-label={`Tiến độ ${topic.id}`}
                      aria-valuenow={masteryPct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]"
                    >
                      <div
                        className="h-full transition-all duration-300"
                        style={{
                          width: `${masteryPct}%`,
                          backgroundColor: masteryPct >= 100 ? 'var(--success)' : visual.colorVar,
                        }}
                      />
                    </div>

                    {/* De-cluttered Keyword Strip */}
                    <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                      {visibleKeywords.map((kw) => (
                        <button
                          key={kw}
                          type="button"
                          onClick={() => onStartKeywordPractice(kw, topic.id, selectedBank)}
                          title={`Luyện các câu hỏi chứa từ khóa "${kw}"`}
                          className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                        >
                          {kw}
                        </button>
                      ))}
                      {hiddenKwCount > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedKeywords((prev) => ({
                              ...prev,
                              [topic.id]: !prev[topic.id],
                            }))
                          }
                          className="rounded px-1.5 py-0.5 font-mono text-[11px] font-medium text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                        >
                          {isKwExpanded ? 'Thu gọn' : `+${hiddenKwCount}`}
                        </button>
                      )}
                    </div>

                    {/* Inline Study Guide Disclosure */}
                    {isGuideOpen && (
                      <div className="animate-panel-reveal mt-3.5 rounded-md border border-[var(--info-border)] bg-[var(--info-soft)] p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                        <p className="font-semibold text-[var(--info)]">
                          Trọng tâm ôn thi {topic.id}
                        </p>
                        <p className="mt-1 text-[var(--text-secondary)]">{topic.studyGuide}</p>
                      </div>
                    )}
                  </div>

                  {/* Clean Bottom Action Row */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3">
                    <div className="flex flex-wrap items-center gap-3.5">
                      <button
                        type="button"
                        onClick={() => onOpenTheory(topic.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
                      >
                        <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Ôn lý thuyết</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setExpandedGuideTopic(isGuideOpen ? null : topic.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        aria-expanded={isGuideOpen}
                      >
                        {isGuideOpen ? (
                          <>
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Thu gọn</span>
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
                      className="btn-primary inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <span>
                        {matchingCount > 0
                          ? `Luyện ngay (${matchingCount} câu)`
                          : 'Không có câu khớp lọc'}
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
      className="mb-5 flex flex-col gap-3 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded bg-[var(--accent-solid)] px-2 py-0.5 text-[11px] font-semibold text-white">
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
          <div className="h-1.5 w-44 max-w-full overflow-hidden rounded-full bg-[var(--bg-canvas)]">
            <div
              className="h-full bg-[var(--accent-solid)] transition-all duration-300"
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
          className="btn-accent inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold"
        >
          <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          <span>Tiếp tục làm bài</span>
        </button>
        <button
          type="button"
          onClick={onDiscard}
          aria-label="Xóa checkpoint phiên đang dở"
          title="Hủy phiên đang dở"
          className="btn-secondary inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--danger)]"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Hủy phiên</span>
        </button>
      </div>
    </section>
  );
}
