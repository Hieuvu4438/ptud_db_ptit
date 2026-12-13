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
import {
  getCorrectOptionIndices,
  getSelectedDisplayIndices,
  hasSelectedOptions,
} from '../lib/answers';
import { computeSessionMetrics, STUDY_MODE_LABELS } from '../lib/quizEngine';
import { formatDurationVietnamese } from '../lib/shuffle';
import type { QuizSession, TopicId } from '../types/quiz';
import { BankBadge, SourceCitationBox } from './SourceCitationBox';
import { MasteryRing } from './ui/MasteryRing';
import { TOPIC_VISUAL_META } from './ui/topicMeta';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

type ReviewFilter = 'all' | 'wrong' | 'unanswered' | 'correct' | 'flagged';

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
  const metrics = useMemo(() => computeSessionMetrics(session, QUESTION_MAP), [session]);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>(() =>
    metrics.wrong > 0 ? 'wrong' : 'all'
  );

  const unansweredOrWrongCount = metrics.wrong + (session.mode === 'exam' ? 0 : metrics.unanswered);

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
        if (reviewFilter === 'wrong') return entry.attempt.isCorrect === false;
        if (reviewFilter === 'unanswered') return !hasSelectedOptions(entry.attempt);
        if (reviewFilter === 'correct') return entry.attempt.isCorrect === true;
        if (reviewFilter === 'flagged') return entry.attempt.flagged;
        return true;
      });
  }, [session, reviewFilter]);

  const weakTopics = useMemo(
    () => metrics.topicBreakdown.filter((t) => t.accuracyPercent < 70),
    [metrics.topicBreakdown]
  );

  const gradeAssessment =
    metrics.scoreOutOf10 >= 8.5
      ? {
          label: 'Xuất sắc — Sẵn sàng vào phòng thi',
          color: 'text-[var(--success)]',
          ringColor: 'var(--success)',
        }
      : metrics.scoreOutOf10 >= 7
        ? {
            label: 'Khá tốt — Ôn thêm các câu sai để tối ưu điểm',
            color: 'text-[var(--info)]',
            ringColor: 'var(--info)',
          }
        : metrics.scoreOutOf10 >= 5
          ? {
              label: 'Đạt mức cơ bản — Cần củng cố lý thuyết các chủ đề yếu',
              color: 'text-[var(--warning)]',
              ringColor: 'var(--warning)',
            }
          : {
              label: 'Cần ôn tập sâu lại trước khi thi',
              color: 'text-[var(--danger)]',
              ringColor: 'var(--danger)',
            };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Result Hero Card with Score Mastery Ring */}
      <section className="tactile-surface rounded-2xl p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <MasteryRing
              percent={metrics.accuracyPercent}
              size={110}
              strokeWidth={10}
              colorVar={gradeAssessment.ringColor}
              label={`Điểm hệ 10 PTIT: ${metrics.scoreOutOf10.toFixed(1)} trên 10`}
            >
              <span className="font-mono text-2xl font-extrabold tabular-nums text-[var(--text-primary)]">
                {metrics.scoreOutOf10.toFixed(1)}
              </span>
              <span className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
                /10 điểm
              </span>
            </MasteryRing>

            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
                {session.title}
              </h1>
              <p className="mt-1 text-xs font-semibold text-[var(--text-muted)]">
                Tổng kết phiên · {STUDY_MODE_LABELS[session.mode]}
              </p>
              <p className={`mt-2 text-sm font-bold ${gradeAssessment.color}`}>
                {gradeAssessment.label}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {unansweredOrWrongCount > 0 && (
              <button
                type="button"
                onClick={onRetryWrong}
                className="tactile-btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>
                  {metrics.wrong > 0 && session.mode !== 'exam' && metrics.unanswered > 0
                    ? `Làm lại ${unansweredOrWrongCount} câu sai / bỏ trống`
                    : metrics.wrong > 0
                      ? `Làm lại ${metrics.wrong} câu sai`
                      : `Làm nốt ${metrics.unanswered} câu bỏ trống`}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onRestartReshuffle}
              className="tactile-btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Làm lại đề mới</span>
            </button>

            <button
              type="button"
              onClick={onBackToDashboard}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-default)] bg-[var(--bg-subtle)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Về tổng quan</span>
            </button>
          </div>
        </div>

        {/* Score Breakdown Strip */}
        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[var(--border-default)] pt-5 sm:grid-cols-6">
          <div className="rounded-xl bg-[var(--bg-subtle)] p-3.5">
            <p className="text-xs font-medium text-[var(--text-muted)]">Điểm hệ 10 PTIT</p>
            <p className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-[var(--text-primary)]">
              {metrics.scoreOutOf10.toFixed(1)}
              <span className="text-sm font-normal text-[var(--text-muted)]">/10</span>
            </p>
          </div>

          <div className="rounded-xl bg-[var(--bg-subtle)] p-3.5">
            <p className="text-xs font-medium text-[var(--text-muted)]">Độ chính xác</p>
            <p className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-[var(--text-primary)]">
              {metrics.accuracyPercent}%
            </p>
          </div>

          <div className="rounded-xl bg-[var(--success-soft)] p-3.5">
            <p className="text-xs font-semibold text-[var(--success)]">Trả lời đúng</p>
            <p className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-[var(--success)]">
              {metrics.correct}
            </p>
          </div>

          <div className="rounded-xl bg-[var(--danger-soft)] p-3.5">
            <p className="text-xs font-semibold text-[var(--danger)]">Trả lời sai</p>
            <p className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-[var(--danger)]">
              {metrics.wrong}
            </p>
          </div>

          <div className="rounded-xl bg-[var(--warning-soft)] p-3.5">
            <p className="text-xs font-semibold text-[var(--warning)]">Bỏ trống</p>
            <p className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-[var(--warning)]">
              {metrics.unanswered}
            </p>
          </div>

          <div className="rounded-xl bg-[var(--bg-subtle)] p-3.5">
            <p className="flex items-center gap-1 text-xs font-medium text-[var(--text-muted)]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Thời gian</span>
            </p>
            <p className="mt-1 font-mono text-lg font-extrabold tabular-nums text-[var(--text-primary)]">
              {formatDurationVietnamese(metrics.durationSeconds)}
            </p>
          </div>
        </div>
      </section>

      {/* Topic Breakdown */}
      <section className="tactile-surface mt-6 rounded-2xl p-6">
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
            const visual = TOPIC_VISUAL_META[row.topicId];
            const TopicIcon = visual.icon;
            return (
              <div
                key={row.topicId}
                className="flex flex-col gap-2.5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-xs font-bold"
                      style={{
                        backgroundColor: visual.softVar,
                        borderColor: visual.borderVar,
                        color: visual.colorVar,
                      }}
                    >
                      <TopicIcon className="h-3 w-3" aria-hidden="true" />
                      <span>{row.topicId}</span>
                    </span>
                    <span className="truncate text-sm font-semibold text-[var(--text-primary)]">
                      {row.title}
                    </span>
                    {isWeak && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-[var(--warning-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--warning)]">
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
                    <span className="font-mono text-xs font-bold tabular-nums text-[var(--text-secondary)]">
                      {row.correct}/{row.total} ({row.accuracyPercent}%)
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onPracticeTopic(row.topicId)}
                  className="tactile-btn-secondary inline-flex shrink-0 items-center gap-1 self-start rounded-xl px-3 py-1.5 text-xs font-bold sm:self-center"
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
      <section className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            Xem lại chi tiết đáp án & lý thuyết
          </h2>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Lọc câu hỏi xem lại">
            {(
              [
                { id: 'all', label: `Tất cả (${metrics.total})` },
                { id: 'wrong', label: `Câu sai (${metrics.wrong})` },
                { id: 'unanswered', label: `Bỏ trống (${metrics.unanswered})` },
                { id: 'correct', label: `Câu đúng (${metrics.correct})` },
                { id: 'flagged', label: `Đã gắn cờ (${metrics.flagged})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={reviewFilter === tab.id}
                onClick={() => setReviewFilter(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold tabular-nums transition-colors ${
                  reviewFilter === tab.id
                    ? 'bg-[var(--accent-solid)] text-[var(--accent-contrast)]'
                    : 'border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 space-y-4">
          {filteredItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--border-default)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-muted)]">
              Không có câu hỏi nào thuộc bộ lọc này.
            </div>
          ) : (
            filteredItems.map(({ index, item, question, attempt }) => {
              const correctOptions = getCorrectOptionIndices(question);
              const selectedOptions = getSelectedDisplayIndices(attempt);
              const isCorrect = attempt.isCorrect === true;

              return (
                <article key={question.id} className="tactile-surface rounded-2xl p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold tabular-nums text-[var(--text-muted)]">
                        Câu {index + 1}
                      </span>
                      <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--text-secondary)]">
                        {question.id}
                      </span>
                      <BankBadge bankId={question.bankId} />
                      {question.correctIndices && (
                        <span className="rounded-md border border-[var(--info-border)] bg-[var(--info-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--info)]">
                          Chọn nhiều đáp án
                        </span>
                      )}
                      {attempt.flagged && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-[var(--warning-soft)] px-2 py-0.5 text-xs font-semibold text-[var(--warning)]">
                          <Flag className="h-3 w-3 fill-current" aria-hidden="true" />
                          <span>Đã gắn cờ</span>
                        </span>
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold ${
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
                          <span>{!hasSelectedOptions(attempt) ? 'Bỏ trống' : 'Sai'}</span>
                        </>
                      )}
                    </span>
                  </div>

                  <h3 className="mt-3 max-w-[70ch] text-base font-bold leading-relaxed text-[var(--text-primary)]">
                    {question.question}
                  </h3>

                  {question.codeSnippet && (
                    <pre className="mt-3 overflow-x-auto rounded-xl border border-[var(--border-code)] bg-[var(--bg-code)] p-4 font-mono text-xs leading-relaxed text-[var(--text-code)]">
                      <code>{question.codeSnippet}</code>
                    </pre>
                  )}

                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {item.optionOrder.map((origIdx, dispIdx) => {
                      const isRight = correctOptions.includes(origIdx);
                      const isChosen = selectedOptions.some((idx) => idx === dispIdx);
                      let optClass =
                        'border-[var(--border-default)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]';
                      if (isRight) {
                        optClass =
                          'border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--text-primary)] font-semibold';
                      } else if (isChosen && !isRight) {
                        optClass =
                          'border-[var(--danger-border)] bg-[var(--danger-soft)] text-[var(--text-primary)]';
                      }

                      return (
                        <li
                          key={origIdx}
                          className={`flex items-start gap-2.5 rounded-xl border p-3 text-sm ${optClass}`}
                        >
                          <span className="font-mono text-xs font-bold">
                            {OPTION_LETTERS[dispIdx]}.
                          </span>
                          <span className="flex-1 leading-snug">{question.options[origIdx]}</span>
                          {isRight &&
                            question.correctIndices &&
                            hasSelectedOptions(attempt) &&
                            !isChosen && (
                              <span className="shrink-0 text-xs font-bold text-[var(--success)]">
                                Bỏ sót
                              </span>
                            )}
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

                  <div className="mt-4 divide-y divide-[var(--border-default)] overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--bg-canvas)] text-sm">
                    <div className="p-4">
                      <p className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent)]">
                        <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Giải thích</span>
                      </p>
                      <p className="mt-1 leading-relaxed text-[var(--text-primary)]">
                        {question.explanation}
                      </p>
                    </div>
                    <div className="bg-[var(--info-soft)]/50 p-4">
                      <p className="flex items-center gap-1.5 text-xs font-bold text-[var(--info)]">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Lý thuyết cần nhớ</span>
                      </p>
                      <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                        {question.theory}
                      </p>
                    </div>
                    <div className="bg-[var(--warning-soft)]/50 p-4">
                      <p className="flex items-center gap-1.5 text-xs font-bold text-[var(--warning)]">
                        <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Mẹo phòng thi</span>
                      </p>
                      <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                        {question.examTip}
                      </p>
                    </div>
                    {question.source && (
                      <div className="p-4">
                        <SourceCitationBox source={question.source} />
                      </div>
                    )}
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
