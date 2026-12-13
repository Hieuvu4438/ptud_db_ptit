import { useMemo, useState } from 'react';
import { Flag, X } from 'lucide-react';
import { hasSelectedOptions } from '../lib/answers';
import type { QuizSession } from '../types/quiz';

type NavFilter = 'all' | 'unanswered' | 'wrong' | 'flagged';

interface QuestionNavigatorProps {
  session: QuizSession;
  onJump: (index: number) => void;
  onCloseMobile?: () => void;
}

export function QuestionNavigator({
  session,
  onJump,
  onCloseMobile,
}: QuestionNavigatorProps) {
  const [filter, setFilter] = useState<NavFilter>('all');

  const counts = useMemo(() => {
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    let flagged = 0;
    for (const item of session.items) {
      const a = session.attempts[item.questionId];
      if (!a) continue;
      if (hasSelectedOptions(a)) answered += 1;
      if (a.checked) {
        if (a.isCorrect) correct += 1;
        else wrong += 1;
      }
      if (a.flagged) flagged += 1;
    }
    return {
      total: session.items.length,
      answered,
      unanswered: session.items.length - answered,
      correct,
      wrong,
      flagged,
    };
  }, [session]);

  const filteredIndices = useMemo(() => {
    const indices: number[] = [];
    session.items.forEach((item, idx) => {
      const a = session.attempts[item.questionId];
      if (!a) return;
      if (filter === 'all') indices.push(idx);
      else if (filter === 'unanswered' && !hasSelectedOptions(a)) indices.push(idx);
      else if (filter === 'wrong' && a.checked && a.isCorrect === false) indices.push(idx);
      else if (filter === 'flagged' && a.flagged) indices.push(idx);
    });
    return indices;
  }, [session, filter]);

  const filterButtons: Array<{ id: NavFilter; label: string; count: number; show: boolean }> = [
    { id: 'all', label: 'Tất cả', count: counts.total, show: true },
    { id: 'unanswered', label: 'Chưa chọn', count: counts.unanswered, show: true },
    {
      id: 'wrong',
      label: 'Sai',
      count: counts.wrong,
      show: session.mode !== 'exam' || session.completed,
    },
    { id: 'flagged', label: 'Gắn cờ', count: counts.flagged, show: true },
  ];

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-[var(--border-default)] pb-3">
        <div>
          <h2 className="text-sm font-bold text-[var(--text-primary)]">Bản đồ câu hỏi</h2>
          <p className="mt-0.5 text-xs tabular-nums text-[var(--text-muted)]">
            Đã chọn {counts.answered}/{counts.total}
            {session.mode !== 'exam' && (
              <>
                {' '}· Đúng {counts.correct} · Sai {counts.wrong}
              </>
            )}
          </p>
        </div>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Đóng bản đồ câu hỏi"
            className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] lg:hidden"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Lọc danh sách câu hỏi">
        {filterButtons
          .filter((b) => b.show)
          .map((btn) => {
            const active = filter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(btn.id)}
                className={`rounded-lg px-2 py-1 text-xs font-semibold tabular-nums transition-colors ${
                  active
                    ? 'bg-[var(--accent-solid)] text-[var(--accent-contrast)]'
                    : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {btn.label} ({btn.count})
              </button>
            );
          })}
      </div>

      <div className="mt-3 flex-1 overflow-y-auto pr-1">
        {filteredIndices.length === 0 ? (
          <p className="rounded-xl border border-dashed border-[var(--border-default)] p-4 text-center text-xs text-[var(--text-muted)]">
            Không có câu hỏi nào thuộc bộ lọc này.
          </p>
        ) : (
          <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-6 lg:grid-cols-5">
            {filteredIndices.map((idx) => {
              const item = session.items[idx];
              const a = session.attempts[item.questionId];
              const isCurrent = idx === session.currentIndex;

              let stateClasses =
                'border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] shadow-[var(--shadow-sm)]';
              let statusText = 'Chưa trả lời';

              if (a?.checked) {
                if (a.isCorrect) {
                  stateClasses =
                    'border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--success)] font-bold';
                  statusText = 'Đúng';
                } else {
                  stateClasses =
                    'border-[var(--danger-border)] bg-[var(--danger-soft)] text-[var(--danger)] font-bold';
                  statusText = 'Sai';
                }
              } else if (hasSelectedOptions(a)) {
                stateClasses =
                  'border-[var(--info-border)] bg-[var(--info-soft)] text-[var(--info)] font-bold';
                statusText = 'Đã chọn đáp án';
              }

              return (
                <button
                  key={item.questionId}
                  type="button"
                  onClick={() => {
                    onJump(idx);
                    onCloseMobile?.();
                  }}
                  aria-label={`Câu ${idx + 1}: ${statusText}${a?.flagged ? ', đã gắn cờ' : ''}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`relative flex h-9 items-center justify-center rounded-lg border font-mono text-xs tabular-nums transition-all ${stateClasses} ${
                    isCurrent
                      ? 'ring-2 ring-[var(--accent)] ring-offset-1 ring-offset-[var(--bg-surface)]'
                      : ''
                  }`}
                >
                  <span>{idx + 1}</span>
                  {a?.flagged && (
                    <Flag
                      className="absolute -top-1 -right-1 h-3 w-3 fill-[var(--warning)] text-[var(--warning)]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-4 border-t border-[var(--border-default)] pt-3">
        <div className="grid grid-cols-2 gap-y-1.5 text-[11px] font-medium text-[var(--text-muted)]">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-[var(--success-border)] bg-[var(--success-soft)]" />
            Đúng
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-[var(--danger-border)] bg-[var(--danger-soft)]" />
            Sai
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-[var(--info-border)] bg-[var(--info-soft)]" />
            Đã chọn
          </span>
          <span className="flex items-center gap-1.5">
            <Flag
              className="h-3 w-3 fill-[var(--warning)] text-[var(--warning)]"
              aria-hidden="true"
            />
            Gắn cờ xem lại
          </span>
        </div>
      </div>
    </div>
  );
}
