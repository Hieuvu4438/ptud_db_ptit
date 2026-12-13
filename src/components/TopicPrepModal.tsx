import { useEffect, useId, useRef } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Clock, Play, X } from 'lucide-react';
import { TOPIC_THEORY_MAP } from '../data/theory';
import { TOPIC_MAP } from '../data/topics';
import type { TopicId } from '../types/quiz';
import { TOPIC_VISUAL_META } from './ui/topicMeta';

interface TopicPrepModalProps {
  open: boolean;
  topicId: TopicId | null;
  questionCount: number;
  bankLabel: string;
  alreadyStudied: boolean;
  onReviewTheoryFirst: () => void;
  onStartQuizNow: () => void;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function TopicPrepModal({
  open,
  topicId,
  questionCount,
  bankLabel,
  alreadyStudied,
  onReviewTheoryFirst,
  onStartQuizNow,
  onClose,
}: TopicPrepModalProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const startBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    startBtnRef.current?.focus();

    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open || !topicId) return null;

  const topic = TOPIC_MAP[topicId];
  const theory = TOPIC_THEORY_MAP[topicId];
  const visual = TOPIC_VISUAL_META[topicId];
  const TopicIcon = visual.icon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="tactile-surface animate-panel-reveal w-full max-w-lg rounded-2xl p-6 shadow-[var(--shadow-lg)]"
        onClick={(e) => e.stopPropagation()}
      >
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
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
                  {topic.id}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {questionCount} câu · {bankLabel}
                </span>
                {alreadyStudied && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-[var(--success-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--success)]">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    <span>Đã ôn lý thuyết</span>
                  </span>
                )}
              </div>
              <h2 id={titleId} className="mt-1 text-lg font-extrabold text-[var(--text-primary)]">
                {topic.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại chuẩn bị"
            className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          Bạn muốn xem nhanh một lượt lý thuyết kèm sơ đồ kiến trúc trước, hay bắt đầu làm bài kiểm
          tra trắc nghiệm ngay?
        </p>

        {/* Quick Topic Preview */}
        <div className="mt-4 rounded-xl border border-[var(--info-border)] bg-[var(--info-soft)] p-4">
          <div className="flex items-center justify-between gap-2 text-xs font-bold text-[var(--info)]">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Nội dung ôn lý thuyết ({theory.sections.length} mục + sơ đồ)</span>
            </span>
            <span className="inline-flex items-center gap-1 font-semibold">
              <Clock className="h-3 w-3" aria-hidden="true" />~{theory.readingMinutes} phút
            </span>
          </div>
          <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[var(--text-primary)]">
            {theory.examChecklist.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--info)]" />
                <span className="line-clamp-2">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onReviewTheoryFirst}
            className="tactile-btn-secondary inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold"
          >
            <BookOpen className="h-4 w-4 text-[var(--info)]" aria-hidden="true" />
            <span>Ôn lý thuyết trước</span>
          </button>

          <button
            ref={startBtnRef}
            type="button"
            onClick={onStartQuizNow}
            className="tactile-btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            <span>Bắt đầu làm bài ngay</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
