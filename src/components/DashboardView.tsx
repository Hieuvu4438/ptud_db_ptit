import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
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
  Target,
  Trash2,
} from 'lucide-react';
import { QUESTION_BANK_MAP, QUESTION_BANKS } from '../data/banks';
import { ALL_QUESTIONS, QUESTIONS_BY_BANK, QUESTIONS_BY_TOPIC } from '../data/questions';
import { TOPICS } from '../data/topics';
import { hasSelectedOptions } from '../lib/answers';
import { computeStudyStreak, formatDurationVietnamese, getLocalIsoDate } from '../lib/shuffle';
import type {
  DifficultyFilter,
  QuestionBankFilter,
  QuestionStatusFilter,
  QuizSession,
  TopicId,
  UserProgressStore,
} from '../types/quiz';
import { MasteryRing } from './ui/MasteryRing';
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
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Active Checkpoint Spotlight — Action First */}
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

      {/* Asymmetric Bento Command Center */}
      <section
        aria-label="Tổng quan ôn tập và hành động nhanh"
        className="grid grid-cols-1 gap-4 xl:grid-cols-12"
      >
        {/* Left: Primary Learning Command Surface */}
        <div className="tactile-surface flex flex-col justify-between rounded-2xl p-5 sm:p-6 xl:col-span-7">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-[1.75rem]">
              Ôn thi Phát triển Ứng dụng Di động
            </h1>
            <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-[var(--text-secondary)]">
              {ALL_QUESTIONS.length} câu hỏi trắc nghiệm bao phủ trọn vẹn 12 chủ đề chuẩn đề cương
              PTIT, kết hợp sơ đồ lý thuyết trực quan và nguồn mở chính thống kiểm chứng.
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenExamSetup}
              className="tactile-btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold"
            >
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              <span>Thi thử Tổng hợp</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenTheory()}
              className="tactile-btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-semibold"
            >
              <GraduationCap className="h-4 w-4 text-[var(--info)]" aria-hidden="true" />
              <span>Ôn lý thuyết</span>
              <span className="rounded-md bg-[var(--info-soft)] px-1.5 py-0.5 font-mono text-[11px] font-bold tabular-nums text-[var(--info)]">
                {studiedTheorySet.size}/12
              </span>
            </button>

            <button
              type="button"
              onClick={() => onStartWrongReview(selectedBank)}
              disabled={overview.wrongCount === 0}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-default)] bg-[var(--bg-canvas)] px-2.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--danger-border)] hover:bg-[var(--danger-soft)] hover:text-[var(--danger)] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ôn câu sai</span>
              <span className="rounded-md bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[11px] font-bold tabular-nums">
                {overview.wrongCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onStartBookmarkReview(selectedBank)}
              disabled={overview.bookmarkCount === 0}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-default)] bg-[var(--bg-canvas)] px-2.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--warning-border)] hover:bg-[var(--warning-soft)] hover:text-[var(--warning)] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Đã đánh dấu</span>
              <span className="rounded-md bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[11px] font-bold tabular-nums">
                {overview.bookmarkCount}
              </span>
            </button>
          </div>
        </div>

        {/* Right: Mastery Ring & 7-Day Rhythm Panel */}
        <div className="tactile-surface flex flex-col justify-between rounded-2xl p-5 sm:p-6 xl:col-span-5">
          <div className="flex items-center gap-4 sm:gap-5">
            <MasteryRing
              percent={overview.masteryPercent}
              size={96}
              strokeWidth={9}
              label="Tiến độ nắm vững toàn bộ ngân hàng câu hỏi"
            >
              <span className="font-mono text-xl font-extrabold tabular-nums text-[var(--text-primary)]">
                {overview.masteryPercent}%
              </span>
              <span className="text-[10px] font-semibold text-[var(--text-muted)]">vững</span>
            </MasteryRing>

            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium text-[var(--text-muted)]">Đã nắm vững</span>
                <span className="font-mono text-sm font-bold tabular-nums text-[var(--text-primary)]">
                  {overview.mastered}
                  <span className="font-normal text-[var(--text-muted)]">/{overview.total}</span>
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)]">
                  <Target className="h-3.5 w-3.5 text-[var(--info)]" aria-hidden="true" />
                  Độ chính xác
                </span>
                <span className="font-mono text-sm font-bold tabular-nums text-[var(--text-primary)]">
                  {overview.seen > 0 ? `${overview.accuracy}%` : '—'}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)]">
                  <AlertCircle className="h-3.5 w-3.5 text-[var(--danger)]" aria-hidden="true" />
                  Câu sai tồn đọng
                </span>
                <span className="font-mono text-sm font-bold tabular-nums text-[var(--danger)]">
                  {overview.wrongCount}
                </span>
              </div>
            </div>
          </div>

          {/* 7-Day Study Habit Rhythm */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-default)] pt-3.5">
            <div className="flex items-center gap-1.5">
              <Flame className="h-4 w-4 text-[var(--warning)]" aria-hidden="true" />
              <span className="text-xs font-bold tabular-nums text-[var(--text-primary)]">
                {overview.streak} ngày
              </span>
              <span className="text-xs text-[var(--text-muted)]">
                · {store.history.length} phiên
              </span>
            </div>

            <div className="flex items-center gap-1.5" aria-label="Nhịp học 7 ngày gần nhất">
              {recentDays.map((day) => (
                <div key={day.key} className="flex flex-col items-center gap-1">
                  <span
                    title={`${day.key}: ${day.active ? 'Đã ôn tập' : 'Chưa ôn tập'}`}
                    className={`h-2.5 w-2.5 rounded-full transition-colors ${
                      day.active
                        ? 'bg-[var(--accent-solid)]'
                        : day.isToday
                          ? 'border border-[var(--border-strong)] bg-[var(--bg-subtle)]'
                          : 'bg-[var(--bg-subtle)]'
                    }`}
                  />
                  <span className="font-mono text-[9px] font-medium text-[var(--text-muted)]">
                    {day.short}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Segmented Question Bank Selector */}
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
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] ring-1 ring-[var(--accent)] shadow-[var(--shadow-sm)]'
                    : 'tactile-card-interactive'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[var(--text-primary)]">{tab.label}</span>
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-xs font-bold tabular-nums ${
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

      {/* Practice Filter & Shuffle Toolbar */}
      <section
        aria-label="Bộ lọc luyện tập theo chủ đề"
        className="tactile-surface mt-5 flex flex-col gap-3 rounded-xl px-4 py-3.5 lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-secondary)]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            Lọc đề:
          </span>

          <div
            className="flex flex-wrap items-center gap-1"
            role="group"
            aria-label="Lọc độ khó"
          >
            {DIFFICULTY_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                aria-pressed={difficultyFilter === opt.value}
                onClick={() => setDifficultyFilter(opt.value)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                  difficultyFilter === opt.value
                    ? 'bg-[var(--text-primary)] text-[var(--bg-surface)]'
                    : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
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
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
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

        <div className="flex flex-wrap items-center gap-4 border-t border-[var(--border-default)] pt-3 lg:border-t-0 lg:pt-0">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[var(--text-secondary)]">
            <input
              type="checkbox"
              checked={store.preferences.shuffleQuestions}
              onChange={() => onTogglePreference('shuffleQuestions')}
              className="h-4 w-4 rounded accent-[var(--accent)]"
            />
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Xáo trộn câu</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[var(--text-secondary)]">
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

      {/* 12 MAD Topics Curriculum Roadmap */}
      <section aria-labelledby="topics-heading" className="mt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="topics-heading"
            className="text-lg font-extrabold tracking-tight text-[var(--text-primary)] sm:text-xl"
          >
            12 Chủ đề ôn tập trọng tâm
          </h2>
          <p className="text-xs font-medium text-[var(--text-muted)]">
            Bấm từng từ khóa để luyện nhanh theo đúng khái niệm đề cương
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {TOPICS.map((topic) => {
            const visual = TOPIC_VISUAL_META[topic.id];
            const TopicIcon = visual.icon;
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
                className="tactile-card-interactive flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  {/* Card Top Row: Pillar Icon + Topic Code + Mini Mastery Ring */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span
                        className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                        style={{
                          backgroundColor: visual.softVar,
                          borderColor: visual.borderVar,
                          color: visual.colorVar,
                        }}
                      >
                        <TopicIcon className="h-5 w-5" aria-hidden="true" />
                      </span>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
                            {topic.id}
                          </span>
                          <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                            · {topicQuestions.length} câu
                          </span>
                          {topicWrong > 0 && (
                            <span className="rounded-md bg-[var(--danger-soft)] px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-[var(--danger)]">
                              {topicWrong} câu sai
                            </span>
                          )}
                          {studiedTheorySet.has(topic.id) && (
                            <span className="inline-flex items-center gap-1 rounded-md bg-[var(--success-soft)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--success)]">
                              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                              <span>Đã ôn LT</span>
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1 text-[15px] font-bold leading-snug text-[var(--text-primary)]">
                          {topic.title}
                        </h3>
                      </div>
                    </div>

                    <MasteryRing
                      percent={masteryPct}
                      size={40}
                      strokeWidth={4}
                      colorVar={masteryPct >= 100 ? 'var(--success)' : visual.colorVar}
                      label={`Độ vững ${topic.id}: ${masteryPct}%`}
                    >
                      <span className="font-mono text-[10px] font-bold tabular-nums text-[var(--text-primary)]">
                        {masteryPct}%
                      </span>
                    </MasteryRing>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {topic.subtitle}
                  </p>

                  {/* Linear Momentum Strip */}
                  <div className="mt-3 flex items-center gap-2.5">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${masteryPct}%`,
                          backgroundColor: masteryPct >= 100 ? 'var(--success)' : visual.colorVar,
                        }}
                      />
                    </div>
                    <span className="shrink-0 font-mono text-[11px] font-semibold tabular-nums text-[var(--text-muted)]">
                      {topicMastered}/{topicQuestions.length} vững
                    </span>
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
                    <div className="animate-panel-reveal mt-3.5 rounded-xl border border-[var(--info-border)] bg-[var(--info-soft)] p-3.5 text-xs leading-relaxed text-[var(--text-primary)]">
                      <p className="font-bold text-[var(--info)]">Trọng tâm ôn thi {topic.id}</p>
                      <p className="mt-1 text-[var(--text-secondary)]">{topic.studyGuide}</p>
                    </div>
                  )}
                </div>

                {/* Card Footer Actions */}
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
                    className="tactile-btn-ink inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold disabled:cursor-not-allowed disabled:opacity-40"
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
      className="mb-5 flex flex-col gap-4 rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 shadow-[var(--shadow-sm)] sm:flex-row sm:items-center sm:justify-between sm:px-5"
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-[var(--accent-solid)] px-2 py-0.5 text-[11px] font-bold text-[var(--accent-contrast)]">
            Checkpoint đã lưu · {modeLabel}
          </span>
          {session.mode === 'exam' && typeof session.remainingSeconds === 'number' && (
            <span className="font-mono text-xs font-bold tabular-nums text-[var(--accent)]">
              Còn {formatDurationVietnamese(session.remainingSeconds)}
            </span>
          )}
        </div>
        <h2 className="mt-1.5 truncate text-base font-bold text-[var(--text-primary)]">
          {session.title}
        </h2>
        <div className="mt-2 flex items-center gap-3">
          <div className="h-2 w-48 max-w-full overflow-hidden rounded-full bg-[var(--bg-surface)]">
            <div
              className="h-full rounded-full bg-[var(--accent-solid)] transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
          <span className="text-xs font-medium tabular-nums text-[var(--text-secondary)]">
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
          className="tactile-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold"
        >
          <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          <span>Tiếp tục làm bài</span>
        </button>
        <button
          type="button"
          onClick={onDiscard}
          aria-label="Xóa checkpoint phiên đang dở"
          title="Hủy phiên đang dở"
          className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2.5 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--danger-border)] hover:text-[var(--danger)]"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Hủy phiên</span>
        </button>
      </div>
    </section>
  );
}
