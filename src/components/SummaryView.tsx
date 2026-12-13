import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Clock,
  FileCheck2,
  Flag,
  Home,
  Lightbulb,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { isHighYieldQuestion } from '../data/highYieldSelection';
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
import { TOPIC_VISUAL_META } from './ui/topicMeta';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

type ReviewFilter = 'all' | 'wrong' | 'unanswered' | 'correct' | 'flagged';

interface SummaryViewProps {
  session: QuizSession;
  onRetryWrong: () => void;
  onRestartReshuffle: () => void;
  onPracticeTopic: (topicId: TopicId) => void;
  onBackToExamPapers?: () => void;
  onBackToDashboard: () => void;
}

export function SummaryView({
  session,
  onRetryWrong,
  onRestartReshuffle,
  onPracticeTopic,
  onBackToExamPapers,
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
      ? { label: 'Xuất sắc — Sẵn sàng vào phòng thi', color: 'text-[var(--success)]' }
      : metrics.scoreOutOf10 >= 7
        ? { label: 'Khá tốt — Ôn thêm các câu sai để tối ưu điểm', color: 'text-[var(--info)]' }
        : metrics.scoreOutOf10 >= 5
          ? {
              label: 'Đạt mức cơ bản — Cần củng cố lý thuyết các chủ đề yếu',
              color: 'text-[var(--warning)]',
            }
          : { label: 'Cần ôn tập sâu lại trước khi thi', color: 'text-[var(--danger)]' };

  return (
    <div>
      {/* Editorial Result Band */}
      <section className="border-b border-[var(--border-default)] bg-[var(--bg-band)]">
        <div className="mx-auto max-w-[1220px] px-4 py-6 sm:px-6 sm:py-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-2xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
                {session.title}
              </h1>
              <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                Tổng kết phiên · {STUDY_MODE_LABELS[session.mode]}
              </p>
              <p className={`mt-2 text-sm font-semibold ${gradeAssessment.color}`}>
                {gradeAssessment.label}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {unansweredOrWrongCount > 0 && (
                <button
                  type="button"
                  onClick={onRetryWrong}
                  className="btn-accent inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold"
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
                className="btn-secondary inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Làm lại đề mới</span>
              </button>

              {onBackToExamPapers && (
                <button
                  type="button"
                  onClick={onBackToExamPapers}
                  className="btn-secondary inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium"
                >
                  <FileCheck2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>Về Bộ đề thi</span>
                </button>
              )}

              <button
                type="button"
                onClick={onBackToDashboard}
                className="btn-secondary inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium"
              >
                <Home className="h-4 w-4" aria-hidden="true" />
                <span>Về tổng quan</span>
              </button>
            </div>
          </div>

          {/* Hairline-Divided Score Breakdown */}
          <div className="mt-6 grid grid-cols-2 divide-y divide-[var(--border-default)] overflow-hidden rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] sm:grid-cols-6 sm:divide-x sm:divide-y-0">
            <div className="p-4">
              <p className="text-xs text-[var(--text-muted)]">Điểm hệ 10 PTIT</p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[var(--text-primary)]">
                {metrics.scoreOutOf10.toFixed(1)}
                <span className="text-sm font-normal text-[var(--text-muted)]">/10</span>
              </p>
            </div>

            <div className="p-4">
              <p className="text-xs text-[var(--text-muted)]">Độ chính xác</p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[var(--text-primary)]">
                {metrics.accuracyPercent}%
              </p>
            </div>

            <div className="p-4">
              <p className="text-xs text-[var(--success)]">Trả lời đúng</p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[var(--success)]">
                {metrics.correct}
              </p>
            </div>

            <div className="p-4">
              <p className="text-xs text-[var(--danger)]">Trả lời sai</p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[var(--danger)]">
                {metrics.wrong}
              </p>
            </div>

            <div className="p-4">
              <p className="text-xs text-[var(--warning)]">Bỏ trống</p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[var(--warning)]">
                {metrics.unanswered}
              </p>
            </div>

            <div className="p-4">
              <p className="flex items-center gap-1 text-xs text-[var(--text-muted)]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Thời gian</span>
              </p>
              <p className="mt-1 font-mono text-lg font-bold tabular-nums text-[var(--text-primary)]">
                {formatDurationVietnamese(metrics.durationSeconds)}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1220px] px-4 py-6 sm:px-6">
        {/* Topic Breakdown */}
        <section>
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            Phân tích kết quả theo chủ đề
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
            {weakTopics.length > 0
              ? `Phát hiện ${weakTopics.length} chủ đề dưới 70% cần ưu tiên ôn lại.`
              : 'Tất cả chủ đề trong phiên đều đạt từ 70% trở lên.'}
          </p>

          <div className="mt-3 divide-y divide-[var(--border-default)] rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)]">
            {metrics.topicBreakdown.map((row) => {
              const isWeak = row.accuracyPercent < 70;
              const visual = TOPIC_VISUAL_META[row.topicId];
              return (
                <div
                  key={row.topicId}
                  className="flex flex-col gap-2.5 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: visual.colorVar }}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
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
                      <div className="h-1.5 max-w-xs flex-1 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                        <div
                          className={`h-full ${isWeak ? 'bg-[var(--danger)]' : 'bg-[var(--success)]'}`}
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
                    className="btn-secondary inline-flex shrink-0 items-center gap-1 self-start rounded-md px-3 py-1.5 text-xs font-semibold sm:self-center"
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

            <div className="flex flex-wrap gap-1" role="group" aria-label="Lọc câu hỏi xem lại">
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
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors ${
                    reviewFilter === tab.id
                      ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                      : 'border border-[var(--border-default)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 divide-y divide-[var(--border-default)] rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)]">
            {filteredItems.length === 0 ? (
              <div className="p-8 text-center text-sm text-[var(--text-muted)]">
                Không có câu hỏi nào thuộc bộ lọc này.
              </div>
            ) : (
              filteredItems.map(({ index, item, question, attempt }) => {
                const correctOptions = getCorrectOptionIndices(question);
                const selectedOptions = getSelectedDisplayIndices(attempt);
                const isCorrect = attempt.isCorrect === true;

                return (
                  <article key={question.id} className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold tabular-nums text-[var(--text-muted)]">
                          Câu {index + 1}
                        </span>
                        <span className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--text-secondary)]">
                          {question.id}
                        </span>
                        <BankBadge bankId={question.bankId} />
                        {isHighYieldQuestion(question.id) && (
                          <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent)]">
                            Trọng tâm thi
                          </span>
                        )}
                        {question.correctIndices && (
                          <span className="rounded bg-[var(--info-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--info)]">
                            Chọn nhiều đáp án
                          </span>
                        )}
                        {attempt.flagged && (
                          <span className="inline-flex items-center gap-1 rounded bg-[var(--warning-soft)] px-2 py-0.5 text-xs font-medium text-[var(--warning)]">
                            <Flag className="h-3 w-3 fill-current" aria-hidden="true" />
                            <span>Đã gắn cờ</span>
                          </span>
                        )}
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-semibold ${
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

                    <h3 className="mt-3 max-w-[72ch] text-base font-bold leading-relaxed text-[var(--text-primary)]">
                      {question.question}
                    </h3>

                    {question.codeSnippet && (
                      <pre className="mt-3 overflow-x-auto rounded-lg border border-[var(--border-code)] bg-[var(--bg-code)] p-3.5 font-mono text-xs leading-relaxed text-[var(--text-code)]">
                        <code>{question.codeSnippet}</code>
                      </pre>
                    )}

                    <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {item.optionOrder.map((origIdx, dispIdx) => {
                        const isRight = correctOptions.includes(origIdx);
                        const isChosen = selectedOptions.some((idx) => idx === dispIdx);
                        let optClass =
                          'border-[var(--border-default)] bg-[var(--bg-band)] text-[var(--text-secondary)]';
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
                            className={`flex items-start gap-2.5 rounded-md border p-3 text-sm ${optClass}`}
                          >
                            <span className="font-mono text-xs font-bold">
                              {OPTION_LETTERS[dispIdx]}.
                            </span>
                            <span className="flex-1 leading-snug">{question.options[origIdx]}</span>
                            {isRight &&
                              question.correctIndices &&
                              hasSelectedOptions(attempt) &&
                              !isChosen && (
                                <span className="shrink-0 text-xs font-semibold text-[var(--success)]">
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

                    <div className="mt-4 divide-y divide-[var(--border-default)] overflow-hidden rounded-lg border border-[var(--border-default)] bg-[var(--bg-band)] text-sm">
                      <div className="p-3.5">
                        <p className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-primary)]">
                          <BookOpenCheck className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                          <span>Giải thích</span>
                        </p>
                        <p className="mt-1 leading-relaxed text-[var(--text-primary)]">
                          {question.explanation}
                        </p>
                      </div>
                      <div className="p-3.5">
                        <p className="flex items-center gap-1.5 text-xs font-bold text-[var(--info)]">
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Lý thuyết cần nhớ</span>
                        </p>
                        <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                          {question.theory}
                        </p>
                      </div>
                      <div className="p-3.5">
                        <p className="flex items-center gap-1.5 text-xs font-bold text-[var(--warning)]">
                          <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Mẹo phòng thi</span>
                        </p>
                        <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                          {question.examTip}
                        </p>
                      </div>
                      {question.source && (
                        <div className="p-3.5">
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
    </div>
  );
}
