import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  BookOpenCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Flag,
  HelpCircle,
  LayoutGrid,
  Lightbulb,
  RotateCcw,
  Save,
  Send,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { QUESTION_MAP } from '../data/questions';
import { TOPIC_MAP } from '../data/topics';
import { useQuizKeyboard } from '../hooks/useQuizKeyboard';
import { getCorrectOptionIndices, getSelectedDisplayIndices, hasSelectedOptions } from '../lib/answers';
import { formatTimer } from '../lib/shuffle';
import type { QuizSession, TopicId } from '../types/quiz';
import { ConfirmDialog } from './ConfirmDialog';
import { QuestionNavigator } from './QuestionNavigator';
import { BankBadge, SourceCitationBox } from './SourceCitationBox';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const DIFFICULTY_META = {
  easy: { label: 'Dễ', classes: 'bg-[var(--success-soft)] text-[var(--success)] border-[var(--success-border)]' },
  medium: { label: 'Trung bình', classes: 'bg-[var(--warning-soft)] text-[var(--warning)] border-[var(--warning-border)]' },
  hard: { label: 'Khó', classes: 'bg-[var(--danger-soft)] text-[var(--danger)] border-[var(--danger-border)]' },
} as const;

interface QuizViewProps {
  session: QuizSession;
  bookmarks: readonly string[];
  autoShowExplanation: boolean;
  isModalOpen: boolean;
  onSelectOption: (questionId: string, displayIndex: number) => void;
  onCheckAnswer: (questionId: string) => void;
  onJump: (index: number) => void;
  onToggleFlag: (questionId: string) => void;
  onRevealHint: (questionId: string) => void;
  onToggleBookmark: (questionId: string) => void;
  onFinishSession: () => void;
  onRestartSession: (reshuffle: boolean) => void;
  onExitAndSave: () => void;
  onTickExamTimer: (elapsedSeconds?: number) => void;
  onOpenShortcuts: () => void;
  onFilterByKeyword: (keyword: string) => void;
  onOpenTopicTheory: (topicId: TopicId) => void;
}

export function QuizView({
  session,
  bookmarks,
  autoShowExplanation,
  isModalOpen,
  onSelectOption,
  onCheckAnswer,
  onJump,
  onToggleFlag,
  onRevealHint,
  onToggleBookmark,
  onFinishSession,
  onRestartSession,
  onExitAndSave,
  onTickExamTimer,
  onOpenShortcuts,
  onFilterByKeyword,
  onOpenTopicTheory,
}: QuizViewProps) {
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [explanationOpen, setExplanationOpen] = useState(autoShowExplanation);
  const [hintOpen, setHintOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmAction, setConfirmAction] = useState<'submit' | 'restart' | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const currentItem = session.items[session.currentIndex];
  const question = currentItem ? QUESTION_MAP[currentItem.questionId] : undefined;
  const attempt = currentItem ? session.attempts[currentItem.questionId] : undefined;

  // Reset explanation and hint open state when navigating to a new question
  useEffect(() => {
    setExplanationOpen(autoShowExplanation);
    setHintOpen(Boolean(attempt?.hintUsed && !attempt?.checked));
  }, [session.currentIndex, autoShowExplanation, currentItem?.questionId]);

  const canUseHint = session.mode !== 'exam' && Boolean(question?.hint);

  const handleToggleHint = useCallback(() => {
    if (!question || session.mode === 'exam' || !question.hint) return;
    if (!hintOpen) {
      onRevealHint(question.id);
      setHintOpen(true);
    } else {
      setHintOpen(false);
    }
  }, [question, session.mode, hintOpen, onRevealHint]);

  // Wall-clock delta countdown timer for exam mode (immune to background tab throttling)
  useEffect(() => {
    if (session.mode !== 'exam' || session.completed) return;
    let lastTick = Date.now();
    const interval = window.setInterval(() => {
      const now = Date.now();
      const elapsed = Math.floor((now - lastTick) / 1000);
      if (elapsed >= 1) {
        lastTick += elapsed * 1000;
        onTickExamTimer(elapsed);
      }
    }, 500);
    return () => window.clearInterval(interval);
  }, [session.mode, session.completed, onTickExamTimer]);

  const stats = useMemo(() => {
    let answered = 0;
    let checked = 0;
    let correct = 0;
    let wrong = 0;
    for (const item of session.items) {
      const a = session.attempts[item.questionId];
      if (!a) continue;
      if (hasSelectedOptions(a)) answered += 1;
      if (a.checked) {
        checked += 1;
        if (a.isCorrect) correct += 1;
        else wrong += 1;
      }
    }
    return {
      total: session.items.length,
      answered,
      unanswered: session.items.length - answered,
      checked,
      correct,
      wrong,
    };
  }, [session]);

  const isLastQuestion = session.currentIndex >= session.items.length - 1;
  const isBookmarked = question ? bookmarks.includes(question.id) : false;

  const handlePrimaryAction = useCallback(() => {
    if (!question || !attempt) return;

    if (session.mode === 'exam') {
      if (!isLastQuestion) {
        onJump(session.currentIndex + 1);
      } else {
        setConfirmAction('submit');
      }
      return;
    }

    // Immediate-check modes (practice / wrong-review / bookmarked / keyword)
    if (!attempt.checked) {
      if (hasSelectedOptions(attempt)) {
        onCheckAnswer(question.id);
      }
    } else if (!isLastQuestion) {
      onJump(session.currentIndex + 1);
    } else {
      onFinishSession();
    }
  }, [
    question,
    attempt,
    session.mode,
    session.currentIndex,
    isLastQuestion,
    onCheckAnswer,
    onJump,
    onFinishSession,
  ]);

  const keyboardHandlers = useMemo(
    () => ({
      enabled: !isModalOpen && confirmAction === null && Boolean(question),
      drawerOpen: showMobileNav,
      onSelectOption: (displayIdx: number) => {
        if (!question) return;
        onSelectOption(question.id, displayIdx);
      },
      onPrimaryAction: handlePrimaryAction,
      onPrev: () => {
        if (session.currentIndex > 0) onJump(session.currentIndex - 1);
      },
      onNext: () => {
        if (!isLastQuestion) onJump(session.currentIndex + 1);
      },
      onToggleFlag: () => {
        if (question) onToggleFlag(question.id);
      },
      onToggleBookmark: () => {
        if (question) onToggleBookmark(question.id);
      },
      onToggleHint: handleToggleHint,
      onToggleExplanation: () => {
        if (attempt?.checked) {
          setExplanationOpen((prev) => !prev);
        }
      },
      onToggleNavigator: () => setShowMobileNav((prev) => !prev),
      onToggleShortcuts: onOpenShortcuts,
      onEscape: () => setShowMobileNav(false),
    }),
    [
      isModalOpen,
      confirmAction,
      showMobileNav,
      question,
      attempt?.checked,
      onSelectOption,
      handlePrimaryAction,
      session.currentIndex,
      isLastQuestion,
      onJump,
      onToggleFlag,
      onToggleBookmark,
      handleToggleHint,
      onOpenShortcuts,
    ]
  );

  useQuizKeyboard(keyboardHandlers);

  if (!currentItem || !question || !attempt) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <p className="text-sm text-[var(--text-secondary)]">
          Không tìm thấy câu hỏi trong phiên này.
        </p>
        <button
          type="button"
          onClick={onExitAndSave}
          className="mt-4 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-contrast)]"
        >
          Quay về tổng quan
        </button>
      </div>
    );
  }

  const multiple = Boolean(question.correctIndices);
  const correctOptions = getCorrectOptionIndices(question);
  const correctLetters = currentItem.optionOrder.flatMap((index, displayIndex) =>
    correctOptions.includes(index) ? [OPTION_LETTERS[displayIndex]] : []
  ).join(', ');
  const selectedOptions = getSelectedDisplayIndices(attempt);
  const topic = TOPIC_MAP[question.topicId];
  const diffMeta = DIFFICULTY_META[question.difficulty];

  const isLowTime =
    session.mode === 'exam' &&
    typeof session.remainingSeconds === 'number' &&
    session.remainingSeconds <= 300;
  const isCriticalTime =
    session.mode === 'exam' &&
    typeof session.remainingSeconds === 'number' &&
    session.remainingSeconds <= 60;

  async function handleCopyQuestion() {
    if (!question || !currentItem) return;
    const lines = [
      `[${question.id} - ${question.topicId}] ${question.question}${question.correctIndices ? ' (Chọn nhiều đáp án)' : ''}`,
      ...(question.codeSnippet ? ['', question.codeSnippet] : []),
      '',
      ...currentItem.optionOrder.map(
        (origIdx, dispIdx) => `${OPTION_LETTERS[dispIdx]}. ${question.options[origIdx]}`
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedId(question.id);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId(null);
        copyTimerRef.current = null;
      }, 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
      {/* Sticky Session Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-3 shadow-[var(--shadow-sm)]">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            data-kb-ignore-enter="true"
            onClick={onExitAndSave}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-default)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <Save className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Lưu & Thoát</span>
          </button>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-bold text-[var(--text-primary)]">{session.title}</h1>
            <p className="truncate text-xs text-[var(--text-muted)]">
              Checkpoint tự động lưu · {session.subtitle}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {session.mode === 'exam' && typeof session.remainingSeconds === 'number' ? (
            <div
              role="timer"
              aria-live="off"
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-sm font-semibold tabular-nums ${
                isCriticalTime
                  ? 'border-[var(--danger-border)] bg-[var(--danger-soft)] text-[var(--danger)]'
                  : isLowTime
                    ? 'border-[var(--warning-border)] bg-[var(--warning-soft)] text-[var(--warning)]'
                    : 'border-[var(--border-default)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
              }`}
            >
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span>{formatTimer(session.remainingSeconds)}</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium tabular-nums">
              <span className="text-[var(--success)]">{stats.correct} đúng</span>
              <span className="text-[var(--border-strong)]">/</span>
              <span className="text-[var(--danger)]">{stats.wrong} sai</span>
            </div>
          )}

          <button
            type="button"
            data-kb-ignore-enter="true"
            onClick={() => setConfirmAction('restart')}
            title="Làm lại phiên này từ đầu"
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-default)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Làm lại</span>
          </button>

          <button
            type="button"
            data-kb-ignore-enter="true"
            onClick={() => setShowMobileNav(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-default)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] lg:hidden"
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">
              {session.currentIndex + 1}/{stats.total}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (session.mode === 'exam' || stats.unanswered > 0) {
                setConfirmAction('submit');
              } else {
                onFinishSession();
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-solid)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-solid-hover)]"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{session.mode === 'exam' ? 'Nộp bài thi' : 'Kết thúc phiên'}</span>
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div
        role="progressbar"
        aria-label="Tiến độ phiên làm bài"
        aria-valuenow={stats.total > 0 ? Math.round(((session.currentIndex + 1) / stats.total) * 100) : 0}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]"
      >
        <div
          className="h-full rounded-full bg-[var(--accent)] transition-all duration-200"
          style={{
            width: `${stats.total > 0 ? Math.round(((session.currentIndex + 1) / stats.total) * 100) : 0}%`,
          }}
        />
      </div>

      {/* Main Split Workspace */}
      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Question Area */}
        <div className="lg:col-span-8 xl:col-span-9">
          <article className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-sm)] sm:p-7">
            {/* Meta Row */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-default)] pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-sm font-bold tabular-nums text-[var(--text-primary)]">
                  Câu {session.currentIndex + 1}
                  <span className="font-normal text-[var(--text-muted)]">/{stats.total}</span>
                </span>
                <span className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--text-secondary)]">
                  {question.id}
                </span>
                <BankBadge bankId={question.bankId} />
                <span
                  className={`rounded border px-2 py-0.5 text-xs font-medium ${diffMeta.classes}`}
                >
                  {diffMeta.label}
                </span>
                {multiple && (
                  <span className="rounded border border-[var(--info-border)] bg-[var(--info-soft)] px-2 py-0.5 text-xs font-semibold text-[var(--info)]">
                    Chọn nhiều đáp án
                  </span>
                )}
                <span className="hidden text-xs text-[var(--text-muted)] sm:inline">
                  · {topic?.title}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  data-kb-ignore-enter="true"
                  onClick={() => onToggleFlag(question.id)}
                  aria-pressed={attempt.flagged}
                  title="Gắn cờ cần xem lại (phím F)"
                  className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                    attempt.flagged
                      ? 'border-[var(--warning-border)] bg-[var(--warning-soft)] text-[var(--warning)]'
                      : 'border-[var(--border-default)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <Flag
                    className={`h-3.5 w-3.5 ${attempt.flagged ? 'fill-current' : ''}`}
                    aria-hidden="true"
                  />
                  <span className="hidden sm:inline">Gắn cờ</span>
                </button>

                <button
                  type="button"
                  data-kb-ignore-enter="true"
                  onClick={() => onToggleBookmark(question.id)}
                  aria-pressed={isBookmarked}
                  title="Lưu câu hỏi vào danh sách Đã đánh dấu (phím S)"
                  className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                    isBookmarked
                      ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'border-[var(--border-default)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`}
                    aria-hidden="true"
                  />
                  <span className="hidden sm:inline">{isBookmarked ? 'Đã lưu' : 'Lưu câu'}</span>
                </button>

                <button
                  type="button"
                  data-kb-ignore-enter="true"
                  onClick={handleCopyQuestion}
                  title="Sao chép nội dung câu hỏi"
                  aria-label="Sao chép nội dung câu hỏi"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-default)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  {copiedId === question.id ? (
                    <Check className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Question Prompt */}
            <div className="mt-5 max-w-[72ch]">
              <h2 className="text-base font-semibold leading-relaxed text-[var(--text-primary)] sm:text-lg">
                {question.question}
              </h2>
            </div>

            {/* Optional Code Snippet */}
            {question.codeSnippet && (
              <div className="mt-4 overflow-hidden rounded-lg border border-[var(--border-default)] bg-[var(--bg-code)]">
                <div className="flex items-center justify-between border-b border-[var(--border-default)] px-3.5 py-1.5 text-[11px] font-medium text-[var(--text-muted)]">
                  <span className="font-mono">Đoạn mã / Ngữ cảnh kỹ thuật</span>
                  <span className="font-mono">{question.topicId}</span>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[var(--text-primary)] sm:text-[13px]">
                  <code>{question.codeSnippet}</code>
                </pre>
              </div>
            )}

            {/* Answer Options */}
            {multiple && (
              <p id="multiple-answer-help" className="mt-5 text-sm font-medium text-[var(--text-secondary)]">
                Chọn tất cả phương án đúng
              </p>
            )}
            <div
              className="mt-6 space-y-2.5"
              role={multiple ? 'group' : 'radiogroup'}
              aria-label="Các phương án trả lời"
              aria-describedby={multiple ? 'multiple-answer-help' : undefined}
            >
              {currentItem.optionOrder.map((originalIdx, displayIdx) => {
                const optionText = question.options[originalIdx];
                const isSelected = selectedOptions.some((index) => index === displayIdx);
                const isCorrectOption = correctOptions.includes(originalIdx);
                const isLocked = session.mode !== 'exam' && attempt.checked;

                let containerStyle =
                  'border-[var(--border-default)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]/50';
                let badgeStyle =
                  'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]';
                let statusTag: { text: string; type: 'correct' | 'wrong' } | null = null;

                if (attempt.checked) {
                  if (isCorrectOption) {
                    containerStyle =
                      'border-[var(--success-border)] bg-[var(--success-soft)]';
                    badgeStyle =
                      'border-[var(--success-solid)] bg-[var(--success-solid)] text-white';
                    statusTag = { text: 'Đáp án đúng', type: 'correct' };
                  } else if (isSelected && !isCorrectOption) {
                    containerStyle =
                      'border-[var(--danger-border)] bg-[var(--danger-soft)]';
                    badgeStyle =
                      'border-[var(--danger-solid)] bg-[var(--danger-solid)] text-white';
                    statusTag = { text: 'Bạn đã chọn', type: 'wrong' };
                  } else {
                    containerStyle =
                      'border-[var(--border-default)] bg-[var(--bg-surface)] opacity-65';
                  }
                } else if (isSelected) {
                  containerStyle =
                    'border-[var(--accent)] bg-[var(--accent-soft)] ring-1 ring-[var(--accent)]';
                  badgeStyle =
                    'border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-contrast)]';
                }

                return (
                  <button
                    key={`${question.id}-${originalIdx}`}
                    type="button"
                    role={multiple ? 'checkbox' : 'radio'}
                    data-kb-option="true"
                    aria-checked={isSelected}
                    disabled={isLocked}
                    onClick={() => onSelectOption(question.id, displayIdx)}
                    className={`group flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all disabled:cursor-default ${containerStyle}`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-bold transition-colors ${badgeStyle}`}
                    >
                      {OPTION_LETTERS[displayIdx]}
                    </span>

                    <span className="min-w-0 flex-1 text-sm leading-relaxed text-[var(--text-primary)] sm:text-[15px]">
                      {optionText}
                    </span>

                    <span className="ml-2 flex shrink-0 items-center gap-1.5">
                      {statusTag?.type === 'correct' && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-[var(--bg-surface)] px-2 py-0.5 text-xs font-semibold text-[var(--success)]">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="hidden sm:inline">{statusTag.text}</span>
                          {multiple && !isSelected && <span>· Bỏ sót</span>}
                        </span>
                      )}
                      {statusTag?.type === 'wrong' && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-[var(--bg-surface)] px-2 py-0.5 text-xs font-semibold text-[var(--danger)]">
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="hidden sm:inline">{statusTag.text}</span>
                        </span>
                      )}
                      {!attempt.checked && multiple && isSelected && (
                        <Check className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                      )}
                      {!attempt.checked && (
                        <kbd className="kbd-cap hidden opacity-60 group-hover:opacity-100 sm:inline-flex">
                          {displayIdx + 1}
                        </kbd>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Hint Reveal Box (Practice / Review modes only) */}
            {canUseHint && hintOpen && question.hint && (
              <div
                role="region"
                aria-label="Gợi ý làm bài"
                className="animate-panel-reveal mt-5 rounded-xl border border-[var(--warning-border)] bg-[var(--warning-soft)] p-4"
              >
                <div className="flex items-start gap-2.5">
                  <Lightbulb
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--warning)]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--warning)]">
                      Gợi ý định hướng tư duy
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--text-primary)]">
                      {question.hint}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Action Bar */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-default)] pt-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-kb-ignore-enter="true"
                  disabled={session.currentIndex === 0}
                  onClick={() => onJump(session.currentIndex - 1)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-default)] px-3.5 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Câu trước</span>
                </button>

                <button
                  type="button"
                  data-kb-ignore-enter="true"
                  disabled={isLastQuestion}
                  onClick={() => onJump(session.currentIndex + 1)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-default)] px-3.5 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span>Câu sau</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                {canUseHint && (
                  <button
                    type="button"
                    data-kb-ignore-enter="true"
                    aria-expanded={hintOpen}
                    onClick={handleToggleHint}
                    title="Xem gợi ý định hướng tư duy (phím H)"
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      hintOpen
                        ? 'border-[var(--warning-border)] bg-[var(--warning-soft)] text-[var(--warning)]'
                        : 'border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--warning-border)] hover:bg-[var(--warning-soft)] hover:text-[var(--warning)]'
                    }`}
                  >
                    <HelpCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{hintOpen ? 'Ẩn gợi ý' : 'Gợi ý'}</span>
                    <kbd className="kbd-cap hidden sm:inline-flex">H</kbd>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                {session.mode !== 'exam' && attempt.checked && (
                  <button
                    type="button"
                    aria-expanded={explanationOpen}
                    onClick={() => setExplanationOpen((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-default)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  >
                    {explanationOpen ? (
                      <>
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Thu gọn lý thuyết</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Xem giải thích</span>
                      </>
                    )}
                  </button>
                )}

                {session.mode !== 'exam' ? (
                  !attempt.checked ? (
                    <button
                      type="button"
                      disabled={!hasSelectedOptions(attempt)}
                      onClick={() => onCheckAnswer(question.id)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-solid)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-solid-hover)] disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <span>Kiểm tra đáp án</span>
                      <kbd className="rounded bg-white/20 px-1.5 py-0.5 font-mono text-[11px]">
                        Enter
                      </kbd>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handlePrimaryAction}
                      className="inline-flex items-center gap-2 rounded-lg bg-[var(--text-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-surface)] transition-colors hover:bg-[var(--accent-solid)] hover:text-[var(--accent-contrast)]"
                    >
                      <span>{isLastQuestion ? 'Xem bảng tổng kết' : 'Câu tiếp theo'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )
                ) : (
                  <button
                    type="button"
                    onClick={handlePrimaryAction}
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-solid)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-solid-hover)]"
                  >
                    <span>{isLastQuestion ? 'Nộp bài thi' : 'Lưu & Câu tiếp'}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Deep Learning Explanation & Theory Panel */}
            {attempt.checked && (
              <section
                aria-label="Giải thích đáp án và lý thuyết cốt lõi"
                className="animate-panel-reveal mt-6 overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--bg-canvas)]"
              >
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 ${
                    attempt.isCorrect
                      ? 'border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--success)]'
                      : 'border-[var(--danger-border)] bg-[var(--danger-soft)] text-[var(--danger)]'
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-bold">
                    {attempt.isCorrect ? (
                      <>
                        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                        <span>Chính xác! Đáp án đúng là {correctLetters}.</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-5 w-5" aria-hidden="true" />
                        <span>
                          Chưa chính xác. Đáp án đúng là {correctLetters}.
                        </span>
                      </>
                    )}
                  </div>
                  <button
                    type="button"
                    data-kb-ignore-enter="true"
                    onClick={() => setExplanationOpen((prev) => !prev)}
                    className="text-xs font-semibold underline underline-offset-2"
                  >
                    {explanationOpen ? 'Ẩn (E)' : 'Hiện (E)'}
                  </button>
                </div>

                {explanationOpen && (
                  <div className="space-y-4 p-4 sm:p-5">
                    <div>
                      <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        <BookOpenCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                        <span>Giải thích vì sao chọn {correctLetters}</span>
                      </h3>
                      <p className="mt-1.5 max-w-[72ch] text-sm leading-relaxed text-[var(--text-primary)]">
                        {question.explanation}
                      </p>
                    </div>

                    <div className="rounded-lg border border-[var(--info-border)] bg-[var(--info-soft)] p-3.5">
                      <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--info)]">
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                        <span>Lý thuyết cốt lõi cần nắm</span>
                      </h3>
                      <p className="mt-1.5 max-w-[72ch] text-sm leading-relaxed text-[var(--text-primary)]">
                        {question.theory}
                      </p>
                    </div>

                    <div className="rounded-lg border border-[var(--warning-border)] bg-[var(--warning-soft)] p-3.5">
                      <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--warning)]">
                        <Lightbulb className="h-4 w-4" aria-hidden="true" />
                        <span>Mẹo phòng thi & Bẫy thường gặp</span>
                      </h3>
                      <p className="mt-1.5 max-w-[72ch] text-sm leading-relaxed text-[var(--text-primary)]">
                        {question.examTip}
                      </p>
                    </div>

                    {question.source && <SourceCitationBox source={question.source} />}

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-medium text-[var(--text-muted)]">Từ khóa:</span>
                        {question.keywords.map((kw) => (
                          <button
                            key={kw}
                            type="button"
                            data-kb-ignore-enter="true"
                            onClick={() => onFilterByKeyword(kw)}
                            className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] px-2 py-0.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                          >
                            {kw}
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        data-kb-ignore-enter="true"
                        onClick={() => onOpenTopicTheory(question.topicId)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--info)] hover:underline"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Ôn trọn bộ lý thuyết {question.topicId}</span>
                      </button>
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* Subtle Keyboard Hint Bar */}
            <p className="mt-5 hidden items-center justify-between border-t border-[var(--border-default)] pt-3 text-xs text-[var(--text-muted)] sm:flex">
              <span>
                Phím tắt: <kbd className="kbd-cap mx-0.5">1</kbd>–<kbd className="kbd-cap mx-0.5">4</kbd> chọn ·{' '}
                <kbd className="kbd-cap mx-0.5">Enter</kbd>{' '}
                {session.mode === 'exam' ? 'câu tiếp' : 'kiểm tra / tiếp'} ·{' '}
                {session.mode !== 'exam' && (
                  <>
                    <kbd className="kbd-cap mx-0.5">H</kbd> gợi ý ·{' '}
                  </>
                )}
                <kbd className="kbd-cap mx-0.5">←</kbd><kbd className="kbd-cap mx-0.5">→</kbd> chuyển câu ·{' '}
                <kbd className="kbd-cap mx-0.5">F</kbd> gắn cờ
              </span>
              <button
                type="button"
                data-kb-ignore-enter="true"
                onClick={onOpenShortcuts}
                className="font-medium text-[var(--text-secondary)] underline hover:text-[var(--text-primary)]"
              >
                Tất cả phím tắt (?)
              </button>
            </p>
          </article>
        </div>

        {/* Desktop Sticky Navigator Sidebar */}
        <aside className="hidden lg:col-span-4 lg:block xl:col-span-3">
          <div className="sticky top-20 max-h-[calc(100vh-6.5rem)] overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-sm)]">
            <QuestionNavigator session={session} onJump={onJump} />
          </div>
        </aside>
      </div>

      {/* Mobile Navigator Slide-over Drawer */}
      {showMobileNav && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Bản đồ câu hỏi"
          onClick={() => setShowMobileNav(false)}
        >
          <div
            className="h-full w-80 max-w-[85vw] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-lg)]"
            onClick={(e) => e.stopPropagation()}
          >
            <QuestionNavigator
              session={session}
              onJump={onJump}
              onCloseMobile={() => setShowMobileNav(false)}
            />
          </div>
        </div>
      )}

      {/* Confirmation Dialogs */}
      <ConfirmDialog
        open={confirmAction === 'submit'}
        title={session.mode === 'exam' ? 'Xác nhận nộp bài thi?' : 'Kết thúc phiên ôn tập?'}
        description={
          stats.unanswered > 0
            ? `Bạn vẫn còn ${stats.unanswered}/${stats.total} câu chưa chọn đáp án. Sau khi nộp, hệ thống sẽ chấm điểm và hiển thị đầy đủ giải thích chi tiết.`
            : `Bạn đã trả lời đầy đủ ${stats.total} câu hỏi. Xác nhận nộp bài để xem phân tích điểm số theo từng chủ đề?`
        }
        confirmLabel={session.mode === 'exam' ? 'Nộp bài ngay' : 'Xem tổng kết'}
        onConfirm={() => {
          setConfirmAction(null);
          onFinishSession();
        }}
        onCancel={() => setConfirmAction(null)}
      />

      <ConfirmDialog
        open={confirmAction === 'restart'}
        title="Làm lại phiên này từ đầu?"
        description="Toàn bộ đáp án đã chọn trong phiên hiện tại sẽ được xóa và xáo trộn lại thứ tự đáp án để bạn ôn luyện lại từ đầu."
        confirmLabel="Làm lại & Xáo trộn"
        variant="danger"
        onConfirm={() => {
          setConfirmAction(null);
          onRestartSession(true);
        }}
        onCancel={() => setConfirmAction(null)}
      />
    </div>
  );
}
