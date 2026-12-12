import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Clock,
  Flag,
  Home,
  Lightbulb,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { QUESTION_MAP } from '../data/questions';
import { computeSessionMetrics } from '../lib/quizEngine';
import { formatDurationVietnamese, getDisplayedCorrectIndex } from '../lib/shuffle';
import type { QuizSession, TopicId } from '../types/quiz';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

type ReviewFilter = 'all' | 'wrong' | 'correct' | 'flagged';

interface SummaryViewProps {
  session: QuizSession;
  onRetryWrong: () => void;
  onRestartReshuffle: () => void;
  onPracticeTopic: (topicId: TopicId) => void;
  onBackToDashboard: () => void;
}

export function SummaryView({
  session,
  onRetryWrong,
  onRestartReshuffle,
  onPracticeTopic,
  onBackToDashboard,
}: SummaryViewProps) {
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('wrong');
  const metrics = useMemo(() => computeSessionMetrics(session, QUESTION_MAP), [session]);

  const effectiveFilter: ReviewFilter =
    reviewFilter === 'wrong' && metrics.wrong === 0 ? 'all' : reviewFilter;

  const filteredItems = useMemo(() => {
    return session.items
      .map((item, idx) => ({
        index: idx,
        item,
        question: QUESTION_MAP[item.questionId],
        attempt: session.attempts[item.questionId],
      }))
      .filter((entry) => {
        if (!entry.question || !entry.attempt) return false;
        if (effectiveFilter === 'wrong') return entry.attempt.isCorrect === false;
        if (effectiveFilter === 'correct') return entry.attempt.isCorrect === true;
        if (effectiveFilter === 'flagged') return entry.attempt.flagged;
        return true;
      });
  }, [session, effectiveFilter]);

  const weakTopics = useMemo(
    () => metrics.topicBreakdown.filter((t) => t.accuracyPercent < 70),
    [metrics.topicBreakdown]
  );

  const gradeAssessment =
    metrics.scoreOutOf10 >= 8.5
      ? { label: 'Xuất sắc — Sẵn sàng vào phòng thi', color: 'text-[var(--success)]' }
      : metrics.scoreOutOf10 >= 7
        ? { label: 'Khá tốt — Ôn thêm các câu sai để tối ưu điểm', color: 'text-[var(--info)]' }
        : metrics.scoreOutOf10 >= 5
          ? { label: 'Đạt mức cơ bản — Cần củng cố lý thuyết các chủ đề yếu', color: 'text-[var(--warning)]' }
          : { label: 'Cần ôn tập sâu lại trước khi thi', color: 'text-[var(--danger)]' };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Result Header Card */}
      <section className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-sm)]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Tổng kết phiên · {session.mode === 'exam' ? 'Thi thử Tổng hợp' : 'Luyện tập'}
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              {session.title}
            </h1>
            <p className={`mt-1.5 text-sm font-semibold ${gradeAssessment.color}`}>
              {gradeAssessment.label}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {metrics.wrong > 0 && (
              <button
                type="button"
                onClick={onRetryWrong}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Làm lại {metrics.wrong} câu sai</span>
              </button>
            )}

            <button
              type="button"
              onClick={onRestartReshuffle}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Làm lại đề mới</span>
            </button>

            <button
              type="button"
              onClick={onBackToDashboard}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Về tổng quan</span>
            </button>
          </div>
        </div>

        {/* Score Breakdown Strip */}
        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[var(--border-default)] pt-5 sm:grid-cols-5">
          <div className="rounded-lg bg-[var(--bg-subtle)] p-3.5">
            <p className="text-xs text-[var(--text-muted)]">Điểm hệ 10 PTIT</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-[var(--text-primary)]">
              {metrics.scoreOutOf10.toFixed(1)}
              <span className="text-sm font-normal text-[var(--text-muted)]">/10</span>
            </p>
          </div>

          <div className="rounded-lg bg-[var(--bg-subtle)] p-3.5">
            <p className="text-xs text-[var(--text-muted)]">Độ chính xác</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-[var(--text-primary)]">
              {metrics.accuracyPercent}%
            </p>
          </div>

          <div className="rounded-lg bg-[var(--success-soft)] p-3.5">
            <p className="text-xs text-[var(--success)]">Trả lời đúng</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-[var(--success)]">
              {metrics.correct}
            </p>
          </div>

          <div className="rounded-lg bg-[var(--danger-soft)] p-3.5">
            <p className="text-xs text-[var(--danger)]">Sai / Chưa đúng</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-[var(--danger)]">
              {metrics.wrong}
            </p>
          </div>

          <div className="col-span-2 rounded-lg bg-[var(--bg-subtle)] p-3.5 sm:col-span-1">
            <p className="flex items-center gap-1 text-xs text-[var(--text-muted)]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Thời gian</span>
            </p>
            <p className="mt-1 text-lg font-bold tabular-nums text-[var(--text-primary)]">
              {formatDurationVietnamese(metrics.durationSeconds)}
            </p>
          </div>
        </div>
      </section>

      {/* Topic Breakdown */}
      <section className="mt-6 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-sm)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Phân tích kết quả theo chủ đề
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              {weakTopics.length > 0
                ? `Phát hiện ${weakTopics.length} chủ đề dưới 70% cần ưu tiên ôn lại.`
                : 'Tất cả chủ đề trong phiên đều đạt từ 70% trở lên.'}
            </p>
          </div>
        </div>

        <div className="mt-4 divide-y divide-[var(--border-default)]">
          {metrics.topicBreakdown.map((row) => {
            const isWeak = row.accuracyPercent < 70;
            return (
              <div
                key={row.topicId}
                className="flex flex-col gap-2.5 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--text-primary)]">
                      {row.topicId}
                    </span>
                    <span className="truncate text-sm font-medium text-[var(--text-primary)]">
                      {row.title}
                    </span>
                    {isWeak && (
                      <span className="inline-flex items-center gap-1 rounded bg-[var(--warning-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--warning)]">
                        <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                        <span>Cần ôn thêm</span>
                      </span>
                    )}
                  </div>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="h-2 max-w-xs flex-1 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                      <div
                        className={`h-full rounded-full ${
                          isWeak ? 'bg-[var(--danger)]' : 'bg-[var(--success)]'
                        }`}
                        style={{ width: `${row.accuracyPercent}%` }}
                      />
                    </div>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[var(--text-secondary)]">
                      {row.correct}/{row.total} ({row.accuracyPercent}%)
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onPracticeTopic(row.topicId)}
                  className="inline-flex shrink-0 items-center gap-1 self-start rounded-lg border border-[var(--border-default)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] sm:self-center"
                >
                  <span>Ôn chủ đề này</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Full Answer & Theory Review */}
      <section className="mt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            Xem lại chi tiết đáp án & lý thuyết
          </h2>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Lọc câu hỏi xem lại">
            {(
              [
                { id: 'all', label: `Tất cả (${metrics.total})` },
                { id: 'wrong', label: `Câu sai (${metrics.wrong})` },
                { id: 'correct', label: `Câu đúng (${metrics.correct})` },
                { id: 'flagged', label: `Đã gắn cờ (${metrics.flagged})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setReviewFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors ${
                  effectiveFilter === tab.id
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-default)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 space-y-4">
          {filteredItems.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[var(--border-default)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-muted)]">
              Không có câu hỏi nào thuộc bộ lọc này.
            </div>
          ) : (
            filteredItems.map(({ index, item, question, attempt }) => {
              const correctDisplayIdx = getDisplayedCorrectIndex(question, item.optionOrder);
              const isCorrect = attempt.isCorrect === true;

              return (
                <article
                  key={question.id}
                  className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-sm)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold tabular-nums text-[var(--text-muted)]">
                        Câu {index + 1}
                      </span>
                      <span className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--text-secondary)]">
                        {question.id}
                      </span>
                      {attempt.flagged && (
                        <span className="inline-flex items-center gap-1 rounded bg-[var(--warning-soft)] px-2 py-0.5 text-xs font-medium text-[var(--warning)]">
                          <Flag className="h-3 w-3 fill-current" aria-hidden="true" />
                          <span>Đã gắn cờ</span>
                        </span>
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
                        isCorrect
                          ? 'bg-[var(--success-soft)] text-[var(--success)]'
                          : 'bg-[var(--danger-soft)] text-[var(--danger)]'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Đúng</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {attempt.selectedDisplayIndex === null ? 'Bỏ trống' : 'Sai'}
                          </span>
                        </>
                      )}
                    </span>
                  </div>

                  <h3 className="mt-3 max-w-[75ch] text-base font-semibold leading-relaxed text-[var(--text-primary)]">
                    {question.question}
                  </h3>

                  {question.codeSnippet && (
                    <pre className="mt-3 overflow-x-auto rounded-lg border border-[var(--border-default)] bg-[var(--bg-code)] p-3.5 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                      <code>{question.codeSnippet}</code>
                    </pre>
                  )}

                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {item.optionOrder.map((origIdx, dispIdx) => {
                      const isRight = dispIdx === correctDisplayIdx;
                      const isChosen = attempt.selectedDisplayIndex === dispIdx;
                      let optClass =
                        'border-[var(--border-default)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]';
                      if (isRight) {
                        optClass =
                          'border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--text-primary)] font-medium';
                      } else if (isChosen && !isRight) {
                        optClass =
                          'border-[var(--danger-border)] bg-[var(--danger-soft)] text-[var(--text-primary)]';
                      }

                      return (
                        <li
                          key={origIdx}
                          className={`flex items-start gap-2.5 rounded-lg border p-3 text-sm ${optClass}`}
                        >
                          <span className="font-mono text-xs font-bold">
                            {OPTION_LETTERS[dispIdx]}.
                          </span>
                          <span className="flex-1 leading-snug">{question.options[origIdx]}</span>
                          {isRight && (
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]"
                              aria-label="Đáp án đúng"
                            />
                          )}
                          {isChosen && !isRight && (
                            <XCircle
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--danger)]"
                              aria-label="Bạn đã chọn sai"
                            />
                          )}
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-4 space-y-3 rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] p-4 text-sm">
                    <div>
                      <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        <BookOpenCheck className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                        <span>Giải thích</span>
                      </p>
                      <p className="mt-1 leading-relaxed text-[var(--text-primary)]">
                        {question.explanation}
                      </p>
                    </div>
                    <div className="border-t border-[var(--border-default)] pt-3">
                      <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--info)]">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Lý thuyết cần nhớ</span>
                      </p>
                      <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                        {question.theory}
                      </p>
                    </div>
                    <div className="border-t border-[var(--border-default)] pt-3">
                      <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--warning)]">
                        <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Mẹo phòng thi</span>
                      </p>
                      <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                        {question.examTip}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
