import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Code2,
  FileCheck2,
  Layers,
  ListChecks,
  Play,
  Shuffle,
  SlidersHorizontal,
} from 'lucide-react';
import {
  computeCuratedExamStats,
  CURATED_EXAM_PAPERS,
  STANDARD_EXAM_IDS,
  type CuratedExamBlueprintStats,
} from '../data/curatedExams';
import { ALL_QUESTIONS } from '../data/questions';
import type {
  CuratedExamCategory,
  CuratedExamPaper,
  QuizSession,
  SessionHistoryEntry,
  UserProgressStore,
} from '../types/quiz';
import { TOPIC_VISUAL_META } from './ui/topicMeta';

interface ExamPapersViewProps {
  store: UserProgressStore;
  onStartCuratedExam: (paper: CuratedExamPaper, mode: 'exam' | 'practice', shuffleQuestions: boolean) => void;
  onResumeSession: () => void;
  onOpenCustomExam: () => void;
}

type CategoryFilter = 'all' | CuratedExamCategory;

interface PaperAttemptSummary {
  attempts: number;
  bestScore: number;
  lastCompletedAt: number;
}

export function ExamPapersView({
  store,
  onStartCuratedExam,
  onResumeSession,
  onOpenCustomExam,
}: ExamPapersViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [shuffleQuestions, setShuffleQuestions] = useState<boolean>(false);
  const [expandedPaperId, setExpandedPaperId] = useState<string | null>(null);

  const statsByPaper = useMemo(() => {
    const map: Record<string, CuratedExamBlueprintStats> = {};
    for (const paper of CURATED_EXAM_PAPERS) {
      map[paper.id] = computeCuratedExamStats(paper);
    }
    return map;
  }, []);

  const progressByPaper = useMemo(() => {
    const map: Record<string, PaperAttemptSummary> = {};
    for (const entry of store.history) {
      if (!entry.examPaperId) continue;
      const existing = map[entry.examPaperId];
      if (!existing) {
        map[entry.examPaperId] = {
          attempts: 1,
          bestScore: entry.scoreOutOf10,
          lastCompletedAt: entry.completedAt,
        };
      } else {
        existing.attempts += 1;
        existing.bestScore = Math.max(existing.bestScore, entry.scoreOutOf10);
        existing.lastCompletedAt = Math.max(existing.lastCompletedAt, entry.completedAt);
      }
    }
    return map;
  }, [store.history]);

  const overview = useMemo(() => {
    const completedIds = Object.keys(progressByPaper).filter((id) =>
      CURATED_EXAM_PAPERS.some((p) => p.id === id)
    );
    const bestScores = completedIds.map((id) => progressByPaper[id].bestScore);
    const avgBest =
      bestScores.length > 0
        ? Math.round((bestScores.reduce((a, b) => a + b, 0) / bestScores.length) * 10) / 10
        : null;
    const standardQuestionTotal = CURATED_EXAM_PAPERS.filter((p) =>
      (STANDARD_EXAM_IDS as readonly string[]).includes(p.id)
    ).reduce((sum, p) => sum + p.questionIds.length, 0);

    return {
      completedCount: completedIds.length,
      totalPapers: CURATED_EXAM_PAPERS.length,
      avgBest,
      standardQuestionTotal,
    };
  }, [progressByPaper]);

  const activeUnfinished =
    store.activeSession && !store.activeSession.completed ? store.activeSession : null;

  const standardPapers = useMemo(
    () => CURATED_EXAM_PAPERS.filter((p) => p.category === 'standard'),
    []
  );
  const focusedPapers = useMemo(
    () => CURATED_EXAM_PAPERS.filter((p) => p.category === 'focused'),
    []
  );

  return (
    <div>
      {/* Full-bleed Architectural Command Header Band */}
      <section
        aria-label="Tổng quan Bộ đề thi tuyển chọn"
        className="border-b border-[var(--border-default)] bg-[var(--bg-band)]"
      >
        <div className="mx-auto max-w-[1220px] px-4 py-6 sm:px-6 sm:py-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent)]">
                <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>NGÂN HÀNG ĐỀ THI TUYỂN CHỌN</span>
              </div>
              <h1 className="mt-1.5 text-2xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[1.85rem] sm:leading-tight">
                Bộ Đề thi Trọng tâm MAD PTIT
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {CURATED_EXAM_PAPERS.length} bộ đề thi chọn lọc những câu hỏi có khả năng ra thi cao
                nhất trực tiếp từ ngân hàng {ALL_QUESTIONS.length} câu hiện hành — kết hợp ảnh đề
                thực tế PTIT, câu lõi đề cương 12 chủ đề và chuẩn quốc tế Google/OWASP.
              </p>
            </div>

            {/* Clean Hairline Telemetry Strip */}
            <div className="grid shrink-0 grid-cols-3 divide-x divide-[var(--border-default)] border-t border-[var(--border-default)] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
              <div className="pr-4 sm:pr-6">
                <p className="text-xs font-medium text-[var(--text-muted)]">Đã làm</p>
                <p className="mt-1 font-mono text-2xl font-bold tracking-tight tabular-nums text-[var(--text-primary)]">
                  {overview.completedCount}
                  <span className="text-sm font-normal text-[var(--text-muted)]">
                    /{overview.totalPapers}
                  </span>
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">bộ đề tuyển chọn</p>
              </div>

              <div className="px-4 sm:px-6">
                <p className="text-xs font-medium text-[var(--text-muted)]">TB cao nhất</p>
                <p className="mt-1 font-mono text-2xl font-bold tracking-tight tabular-nums text-[var(--text-primary)]">
                  {overview.avgBest !== null ? overview.avgBest.toFixed(1) : '—'}
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">thang điểm 10</p>
              </div>

              <div className="pl-4 sm:pl-6">
                <p className="text-xs font-medium text-[var(--text-muted)]">4 Đề chuẩn</p>
                <p className="mt-1 font-mono text-2xl font-bold tracking-tight tabular-nums text-[var(--text-primary)]">
                  {overview.standardQuestionTotal}
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">câu độc lập (0 trùng)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1220px] px-4 py-6 sm:px-6">
        {/* Flat Filter & Shuffle Control Bar */}
        <section
          aria-label="Lọc danh sách bộ đề thi"
          className="flex flex-col gap-3 border-b border-[var(--border-default)] pb-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)]">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Nhóm đề
            </span>
            <div className="flex flex-wrap gap-1" role="group" aria-label="Phân loại bộ đề">
              {(
                [
                  { id: 'all', label: `Tất cả (${CURATED_EXAM_PAPERS.length})` },
                  { id: 'standard', label: `Đề chuẩn Cuối kỳ (${standardPapers.length})` },
                  { id: 'focused', label: `Đề chuyên sâu (${focusedPapers.length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={categoryFilter === tab.id}
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                    categoryFilter === tab.id
                      ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
              <input
                type="checkbox"
                checked={shuffleQuestions}
                onChange={(e) => setShuffleQuestions(e.target.checked)}
                className="h-3.5 w-3.5 rounded accent-[var(--accent)]"
              />
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Xáo trộn thứ tự câu</span>
            </label>

            <button
              type="button"
              onClick={onOpenCustomExam}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
            >
              <span>Tự tạo đề ngẫu nhiên</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Group 1: 4 Disjoint Standard PTIT Final Exams */}
        {(categoryFilter === 'all' || categoryFilter === 'standard') && (
          <section aria-labelledby="standard-exams-heading" className="mt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2
                  id="standard-exams-heading"
                  className="text-base font-bold tracking-tight text-[var(--text-primary)]"
                >
                  1. Bộ 4 Đề Chuẩn Cuối kỳ PTIT (Độc lập · Không trùng câu)
                </h2>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  Mỗi đề gồm 50 câu trong 40 phút, phủ đủ 12/12 chủ đề với ma trận độ khó chuẩn. 4
                  đề rút ra 200 câu hoàn toàn khác nhau để bạn kiểm tra năng lực qua 4 lượt thi độc
                  lập.
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[var(--border-default)] bg-[var(--border-default)] md:grid-cols-2">
              {standardPapers.map((paper) => (
                <ExamPaperCard
                  key={paper.id}
                  paper={paper}
                  stats={statsByPaper[paper.id]}
                  attemptSummary={progressByPaper[paper.id]}
                  activeSession={activeUnfinished}
                  expanded={expandedPaperId === paper.id}
                  onToggleExpand={() =>
                    setExpandedPaperId((prev) => (prev === paper.id ? null : paper.id))
                  }
                  onStartExam={() => onStartCuratedExam(paper, 'exam', shuffleQuestions)}
                  onStartPractice={() => onStartCuratedExam(paper, 'practice', shuffleQuestions)}
                  onResume={onResumeSession}
                />
              ))}
            </div>
          </section>
        )}

        {/* Group 2: 4 Focused High-Yield Exams */}
        {(categoryFilter === 'all' || categoryFilter === 'focused') && (
          <section aria-labelledby="focused-exams-heading" className="mt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2
                  id="focused-exams-heading"
                  className="text-base font-bold tracking-tight text-[var(--text-primary)]"
                >
                  2. Bộ 4 Đề Chuyên đề Thực chiến & Chống mất điểm
                </h2>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  Tập trung luyện sâu vào đúng các mảng hay xuất hiện và dễ mất điểm nhất trong đề
                  thi thực tế: kho ảnh đề PTIT, câu chọn nhiều đáp án, đọc code debug và câu phân
                  hóa 8–10 điểm.
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[var(--border-default)] bg-[var(--border-default)] md:grid-cols-2">
              {focusedPapers.map((paper) => (
                <ExamPaperCard
                  key={paper.id}
                  paper={paper}
                  stats={statsByPaper[paper.id]}
                  attemptSummary={progressByPaper[paper.id]}
                  activeSession={activeUnfinished}
                  expanded={expandedPaperId === paper.id}
                  onToggleExpand={() =>
                    setExpandedPaperId((prev) => (prev === paper.id ? null : paper.id))
                  }
                  onStartExam={() => onStartCuratedExam(paper, 'exam', shuffleQuestions)}
                  onStartPractice={() => onStartCuratedExam(paper, 'practice', shuffleQuestions)}
                  onResume={onResumeSession}
                />
              ))}
            </div>
          </section>
        )}

        {/* Recent Curated Exam Attempts Strip */}
        <RecentCuratedHistory history={store.history} />
      </div>
    </div>
  );
}

interface ExamPaperCardProps {
  paper: CuratedExamPaper;
  stats: CuratedExamBlueprintStats;
  attemptSummary?: PaperAttemptSummary;
  activeSession: QuizSession | null;
  expanded: boolean;
  onToggleExpand: () => void;
  onStartExam: () => void;
  onStartPractice: () => void;
  onResume: () => void;
}

function ExamPaperCard({
  paper,
  stats,
  attemptSummary,
  activeSession,
  expanded,
  onToggleExpand,
  onStartExam,
  onStartPractice,
  onResume,
}: ExamPaperCardProps) {
  const isResumable = activeSession?.examPaperId === paper.id;
  const easyPct = stats.total > 0 ? (stats.easyCount / stats.total) * 100 : 0;
  const mediumPct = stats.total > 0 ? (stats.mediumCount / stats.total) * 100 : 0;
  const hardPct = stats.total > 0 ? (stats.hardCount / stats.total) * 100 : 0;

  return (
    <article className="flex flex-col justify-between bg-[var(--bg-canvas)] p-5 transition-colors hover:bg-[var(--bg-band)]/70">
      <div>
        {/* Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-xs font-bold tracking-tight text-[var(--text-primary)]">
              {paper.code}
            </span>
            {paper.recommended ? (
              <span className="rounded bg-[var(--accent-solid)] px-2 py-0.5 text-[11px] font-semibold text-white">
                {paper.badge ?? 'Đề xuất'}
              </span>
            ) : (
              paper.badge && (
                <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent)]">
                  {paper.badge}
                </span>
              )
            )}
          </div>

          {isResumable ? (
            <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
              Đang làm dở
            </span>
          ) : attemptSummary ? (
            <span
              className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${
                attemptSummary.bestScore >= 7
                  ? 'bg-[var(--success-soft)] text-[var(--success)]'
                  : attemptSummary.bestScore >= 5
                    ? 'bg-[var(--warning-soft)] text-[var(--warning)]'
                    : 'bg-[var(--danger-soft)] text-[var(--danger)]'
              }`}
            >
              {attemptSummary.bestScore >= 7 && (
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              )}
              <span>
                Cao nhất {attemptSummary.bestScore.toFixed(1)}/10 · {attemptSummary.attempts} lần
              </span>
            </span>
          ) : (
            <span className="font-mono text-[11px] text-[var(--text-muted)]">Chưa làm</span>
          )}
        </div>

        {/* Title & Description */}
        <h3 className="mt-3 text-base font-bold leading-snug text-[var(--text-primary)]">
          {paper.title}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
          {paper.description}
        </p>

        {/* Key Blueprint Metrics */}
        <div className="mt-3.5 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 font-mono text-xs text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1 font-semibold text-[var(--text-primary)] tabular-nums">
            <Layers className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            {stats.total} câu · {stats.topicCounts.length}/12 chủ đề
          </span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Clock className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
            {paper.durationMinutes} phút
          </span>
          {stats.multiAnswerCount > 0 && (
            <span className="inline-flex items-center gap-1 tabular-nums text-[var(--info)]">
              <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
              {stats.multiAnswerCount} câu nhiều ĐA
            </span>
          )}
          {stats.codeCount > 0 && (
            <span className="inline-flex items-center gap-1 tabular-nums text-[var(--text-secondary)]">
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              {stats.codeCount} câu code
            </span>
          )}
        </div>

        {/* Difficulty Distribution Hairline */}
        <div className="mt-3">
          <div
            className="flex h-[4px] w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]"
            aria-label={`Phân bổ độ khó: ${stats.easyCount} Dễ, ${stats.mediumCount} Trung bình, ${stats.hardCount} Khó`}
          >
            {easyPct > 0 && (
              <div className="h-full bg-[var(--success)]" style={{ width: `${easyPct}%` }} />
            )}
            {mediumPct > 0 && (
              <div className="h-full bg-[var(--warning)]" style={{ width: `${mediumPct}%` }} />
            )}
            {hardPct > 0 && (
              <div className="h-full bg-[var(--danger)]" style={{ width: `${hardPct}%` }} />
            )}
          </div>
          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
            <span>
              {stats.easyCount} Dễ · {stats.mediumCount} TB · {stats.hardCount} Khó
            </span>
            <span>{stats.uniqueKeywordCount} từ khóa</span>
          </div>
        </div>

        {/* Collapsible Blueprint Matrix */}
        {expanded && (
          <div className="animate-panel-reveal mt-3.5 rounded-md border border-[var(--border-default)] bg-[var(--bg-band)] p-3.5 text-xs">
            <p className="font-semibold text-[var(--text-primary)]">Tiêu chí tuyển chọn đề</p>
            <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
              {paper.selectionCriteria}
            </p>

            <div className="mt-2.5 flex flex-wrap gap-2 font-mono text-[11px] text-[var(--text-secondary)]">
              <span className="rounded bg-[var(--bg-canvas)] px-2 py-0.5 border border-[var(--border-default)]">
                Ảnh đề PTIT: {stats.photoCount}
              </span>
              <span className="rounded bg-[var(--bg-canvas)] px-2 py-0.5 border border-[var(--border-default)]">
                Đề cương PTIT: {stats.ptitBaseCount}
              </span>
              <span className="rounded bg-[var(--bg-canvas)] px-2 py-0.5 border border-[var(--border-default)]">
                Nguồn chính thống: {stats.sourcedCount}
              </span>
            </div>

            <p className="mt-3 font-semibold text-[var(--text-primary)]">
              Phân bổ theo 12 chủ đề
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {stats.topicCounts.map((row) => {
                const visual = TOPIC_VISUAL_META[row.topicId];
                return (
                  <span
                    key={row.topicId}
                    title={row.title}
                    className="inline-flex items-center gap-1 rounded bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] border border-[var(--border-default)]"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: visual.colorVar }}
                      aria-hidden="true"
                    />
                    <span>{row.topicId.replace('MAD-', '')}</span>
                    <strong className="text-[var(--text-primary)]">{row.count}</strong>
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action Row */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-default)] pt-3.5">
        <button
          type="button"
          onClick={onToggleExpand}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        >
          {expanded ? (
            <>
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ẩn ma trận đề</span>
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Xem ma trận đề</span>
            </>
          )}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {isResumable ? (
            <>
              <button
                type="button"
                onClick={onResume}
                className="btn-accent inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Tiếp tục làm bài</span>
              </button>
              <button
                type="button"
                onClick={onStartExam}
                className="btn-secondary inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium"
              >
                <span>Thi lại mới</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={onStartPractice}
                className="btn-secondary inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold"
                title="Làm từng câu có gợi ý (H) và xem giải thích ngay sau mỗi câu"
              >
                <BookOpenCheck className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Luyện giải thích</span>
              </button>
              <button
                type="button"
                onClick={onStartExam}
                className="btn-primary inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Thi bấm giờ ({paper.durationMinutes}p)</span>
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

function RecentCuratedHistory({ history }: { history: readonly SessionHistoryEntry[] }) {
  const curatedEntries = useMemo(
    () => history.filter((entry) => Boolean(entry.examPaperId)).slice(0, 6),
    [history]
  );

  if (curatedEntries.length === 0) return null;

  return (
    <section
      aria-label="Lịch sử làm các bộ đề tuyển chọn"
      className="mt-8 overflow-hidden rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)]"
    >
      <div className="border-b border-[var(--border-default)] bg-[var(--bg-band)] px-5 py-3">
        <h2 className="text-sm font-bold text-[var(--text-primary)]">
          Kết quả làm Bộ đề tuyển chọn gần đây
        </h2>
      </div>
      <ul className="divide-y divide-[var(--border-default)]">
        {curatedEntries.map((entry) => (
          <li
            key={entry.id}
            className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-xs"
          >
            <div className="min-w-0">
              <p className="truncate font-semibold text-[var(--text-primary)]">{entry.title}</p>
              <p className="mt-0.5 text-[var(--text-muted)]">
                {entry.mode === 'exam' ? 'Thi bấm giờ' : 'Luyện giải thích'} ·{' '}
                {new Date(entry.completedAt).toLocaleString('vi-VN')}
              </p>
            </div>
            <div className="flex items-center gap-3 font-mono tabular-nums">
              <span className="text-[var(--text-secondary)]">
                {entry.correctCount}/{entry.totalQuestions} câu
              </span>
              <span
                className={`rounded px-2 py-0.5 font-bold ${
                  entry.scoreOutOf10 >= 7
                    ? 'bg-[var(--success-soft)] text-[var(--success)]'
                    : entry.scoreOutOf10 >= 5
                      ? 'bg-[var(--warning-soft)] text-[var(--warning)]'
                      : 'bg-[var(--danger-soft)] text-[var(--danger)]'
                }`}
              >
                {entry.scoreOutOf10.toFixed(1)}/10
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
