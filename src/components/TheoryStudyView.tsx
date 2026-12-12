import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Clock,
  Code2,
  ExternalLink,
  GraduationCap,
  Lightbulb,
  ListChecks,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { TOPIC_THEORY_MAP } from '../data/theory';
import { TOPIC_MAP, TOPICS } from '../data/topics';
import type { TopicId } from '../types/quiz';
import type { TheoryCallout } from '../types/theory';
import { TheoryDiagram } from './TheoryDiagrams';

export interface PendingTopicQuizContext {
  topicId: TopicId;
  questionCount: number;
  bankLabel: string;
}

interface TheoryStudyViewProps {
  initialTopicId?: TopicId;
  studiedTopics: readonly TopicId[];
  pendingQuiz?: PendingTopicQuizContext | null;
  onMarkStudied: (topicId: TopicId, studied: boolean) => void;
  onStartTopicQuiz: (topicId: TopicId) => void;
  onProceedPendingQuiz?: () => void;
  onStartKeywordPractice: (keyword: string, topicId: TopicId) => void;
  onBack?: () => void;
}

const CALLOUT_STYLES: Record<
  TheoryCallout['type'],
  {
    container: string;
    title: string;
    icon: typeof Lightbulb;
    badge: string;
  }
> = {
  tip: {
    container: 'border-[var(--success-border)] bg-[var(--success-soft)]',
    title: 'text-[var(--success)]',
    icon: Lightbulb,
    badge: 'Mẹo thực chiến',
  },
  warning: {
    container: 'border-[var(--warning-border)] bg-[var(--warning-soft)]',
    title: 'text-[var(--warning)]',
    icon: AlertTriangle,
    badge: 'Lưu ý quan trọng',
  },
  trap: {
    container: 'border-[var(--danger-border)] bg-[var(--danger-soft)]',
    title: 'text-[var(--danger)]',
    icon: ShieldAlert,
    badge: 'Bẫy phòng thi',
  },
  formula: {
    container: 'border-[var(--info-border)] bg-[var(--info-soft)]',
    title: 'text-[var(--info)]',
    icon: Calculator,
    badge: 'Công thức / Quy tắc',
  },
};

export function TheoryStudyView({
  initialTopicId = 'MAD-MVP',
  studiedTopics,
  pendingQuiz,
  onMarkStudied,
  onStartTopicQuiz,
  onProceedPendingQuiz,
  onStartKeywordPractice,
  onBack,
}: TheoryStudyViewProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<TopicId>(
    pendingQuiz?.topicId ?? initialTopicId
  );
  const [activeKeyword, setActiveKeyword] = useState<string | null>(null);

  const topic = TOPIC_MAP[selectedTopicId];
  const theory = TOPIC_THEORY_MAP[selectedTopicId];
  const studiedSet = useMemo(() => new Set(studiedTopics), [studiedTopics]);
  const isStudied = studiedSet.has(selectedTopicId);
  const isGuidedPreQuiz = Boolean(pendingQuiz && pendingQuiz.topicId === selectedTopicId);

  const visibleSections = useMemo(() => {
    if (!activeKeyword) return theory.sections;
    return theory.sections.filter((s) => s.keywords.includes(activeKeyword));
  }, [theory.sections, activeKeyword]);

  function handleSelectTopic(nextId: TopicId) {
    setSelectedTopicId(nextId);
    setActiveKeyword(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleCompleteAndStartQuiz() {
    onMarkStudied(selectedTopicId, true);
    if (isGuidedPreQuiz && onProceedPendingQuiz) {
      onProceedPendingQuiz();
    } else {
      onStartTopicQuiz(selectedTopicId);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Guided Pre-Quiz Sticky Banner */}
      {isGuidedPreQuiz && pendingQuiz && (
        <div
          role="region"
          aria-label="Chuẩn bị bắt đầu bài kiểm tra"
          className="mb-6 flex flex-col gap-3 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-solid)] text-[var(--accent-contrast)]">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                Ôn nhanh lý thuyết trước khi làm bài
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                {topic.id}: {topic.title} ({pendingQuiz.questionCount} câu · {pendingQuiz.bankLabel})
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                Đọc lướt sơ đồ trực quan và các ý trọng tâm bên dưới (~{theory.readingMinutes} phút),
                sau đó bấm bắt đầu làm bài kiểm tra.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Quay lại</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleCompleteAndStartQuiz}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-solid)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)] shadow-sm transition-colors hover:bg-[var(--accent-solid-hover)]"
            >
              <span>Bắt đầu làm bài ({pendingQuiz.questionCount} câu)</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col gap-3 border-b border-[var(--border-default)] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Ôn Lý thuyết Trọng tâm 12 Chủ đề MAD
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
            Tổng hợp cô đọng từ tài liệu chính thống (Android Developers, OWASP MASVS, MDN, Apple HIG,
            Scrum Guide, Pro Git) kèm sơ đồ kiến trúc, bảng so sánh và bẫy phòng thi.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
          <CheckCircle2 className="h-4 w-4 text-[var(--success)]" aria-hidden="true" />
          <span className="font-medium tabular-nums">
            Đã ôn lý thuyết: <strong>{studiedTopics.length}/12</strong> chủ đề
          </span>
        </div>
      </div>

      {/* Main Split Layout: Topic Sidebar + Rich Theory Content */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Navigation: 12 Topics */}
        <aside className="lg:col-span-4 xl:col-span-3" aria-label="Danh sách 12 chủ đề lý thuyết">
          <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-sm)] lg:sticky lg:top-20 lg:max-h-[calc(100vh-6.5rem)] lg:overflow-y-auto">
            <p className="px-2 pb-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Chọn chủ đề ôn tập
            </p>
            <nav className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-1">
              {TOPICS.map((item) => {
                const active = item.id === selectedTopicId;
                const done = studiedSet.has(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={active ? 'true' : undefined}
                    onClick={() => handleSelectTopic(item.id)}
                    className={`flex items-start gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'border-transparent hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <span className="mt-0.5 font-mono text-[11px] font-bold tabular-nums opacity-80">
                      {String(item.order).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-bold text-[var(--text-primary)]">
                        {item.id}
                      </span>
                      <span className="mt-0.5 line-clamp-1 block text-[11px] text-[var(--text-secondary)]">
                        {item.title}
                      </span>
                    </span>
                    {done && (
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--success)]"
                        aria-label="Đã ôn lý thuyết"
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Right Content: Selected Topic Theory */}
        <article className="space-y-6 lg:col-span-8 xl:col-span-9">
          {/* Topic Hero Card */}
          <header className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-sm)] sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[var(--accent-solid)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--accent-contrast)]">
                  {topic.id}
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>~{theory.readingMinutes} phút đọc</span>
                </span>
                {isStudied && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-[var(--success-border)] bg-[var(--success-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--success)]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Đã ôn xong</span>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => onMarkStudied(selectedTopicId, !isStudied)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isStudied
                    ? 'border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--success)]'
                    : 'border-[var(--border-default)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isStudied ? 'Bỏ đánh dấu đã ôn' : 'Đánh dấu đã ôn chủ đề này'}</span>
              </button>
            </div>

            <h2 className="mt-3 text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
              {topic.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {topic.description}
            </p>

            {/* Learning Objectives */}
            <div className="mt-4 rounded-lg border border-[var(--info-border)] bg-[var(--info-soft)] p-4">
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--info)]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Mục tiêu cần nắm vững sau khi đọc</span>
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
                {theory.learningObjectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--info)]" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Keyword Filter Chips */}
            <div className="mt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Từ khóa đề cương (bấm để lọc mục lý thuyết)
                </span>
                {activeKeyword && (
                  <button
                    type="button"
                    onClick={() => setActiveKeyword(null)}
                    className="text-xs font-semibold text-[var(--accent)] hover:underline"
                  >
                    Hiện tất cả mục
                  </button>
                )}
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {topic.keywords.map((kw) => {
                  const active = activeKeyword === kw;
                  return (
                    <button
                      key={kw}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveKeyword(active ? null : kw)}
                      className={`rounded-md border px-2 py-0.5 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-contrast)]'
                          : 'border-[var(--border-default)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]'
                      }`}
                    >
                      {kw}
                    </button>
                  );
                })}
              </div>
            </div>
          </header>

          {/* Architecture / Concept Visualization Diagram */}
          <section className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-sm)] sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)] sm:text-base">
                <BookOpen className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>Sơ đồ Trực quan: {theory.diagramTitle}</span>
              </h3>
            </div>
            <TheoryDiagram topicId={selectedTopicId} />
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
              {theory.diagramCaption}
            </p>
          </section>

          {/* Theory Sections */}
          <div className="space-y-5">
            {visibleSections.map((sec) => {
              const calloutMeta = sec.callout ? CALLOUT_STYLES[sec.callout.type] : null;
              const CalloutIcon = calloutMeta?.icon;
              return (
                <section
                  key={sec.id}
                  className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-sm)] sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-default)] pb-3">
                    <h3 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
                      {sec.title}
                    </h3>
                    <div className="flex flex-wrap gap-1">
                      {sec.keywords.map((kw) => (
                        <button
                          key={kw}
                          type="button"
                          onClick={() => onStartKeywordPractice(kw, selectedTopicId)}
                          title={`Luyện câu hỏi trắc nghiệm từ khóa "${kw}"`}
                          className="rounded border border-[var(--border-default)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                        >
                          {kw}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)]">
                    {sec.summary}
                  </p>

                  {/* Key Points */}
                  <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {sec.keyPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--bg-subtle)] font-mono text-[11px] font-bold text-[var(--accent)]">
                          {i + 1}
                        </span>
                        <span className="text-[var(--text-primary)]">{pt}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Optional Comparison Table */}
                  {sec.table && (
                    <div className="mt-4 overflow-x-auto rounded-lg border border-[var(--border-default)]">
                      {sec.table.caption && (
                        <div className="border-b border-[var(--border-default)] bg-[var(--bg-subtle)] px-3.5 py-2 text-xs font-bold text-[var(--text-primary)]">
                          {sec.table.caption}
                        </div>
                      )}
                      <table className="w-full border-collapse text-left text-xs sm:text-[13px]">
                        <thead>
                          <tr className="border-b border-[var(--border-default)] bg-[var(--bg-canvas)]">
                            {sec.table.headers.map((h) => (
                              <th
                                key={h}
                                scope="col"
                                className="px-3.5 py-2.5 font-bold text-[var(--text-primary)]"
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-default)]">
                          {sec.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="bg-[var(--bg-surface)]">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-3.5 py-2.5 align-top leading-relaxed ${
                                    cIdx === 0
                                      ? 'font-semibold text-[var(--text-primary)]'
                                      : 'text-[var(--text-secondary)]'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Optional Annotated Code Block */}
                  {sec.codeBlock && (
                    <div className="mt-4 overflow-hidden rounded-lg border border-[var(--border-default)] bg-[var(--bg-code)]">
                      <div className="flex items-center justify-between border-b border-[var(--border-default)] px-3.5 py-1.5 text-[11px] font-medium text-[var(--text-muted)]">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-secondary)]">
                          <Code2 className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                          <span>{sec.codeBlock.title}</span>
                        </span>
                        <span className="font-mono uppercase">{sec.codeBlock.language}</span>
                      </div>
                      <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                        <code>{sec.codeBlock.code}</code>
                      </pre>
                      {sec.codeBlock.note && (
                        <p className="border-t border-[var(--border-default)] bg-[var(--bg-subtle)]/60 px-3.5 py-2 text-xs text-[var(--text-secondary)]">
                          <strong>Ghi chú:</strong> {sec.codeBlock.note}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Optional Semantic Callout */}
                  {sec.callout && calloutMeta && CalloutIcon && (
                    <div className={`mt-4 rounded-lg border p-3.5 ${calloutMeta.container}`}>
                      <p
                        className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${calloutMeta.title}`}
                      >
                        <CalloutIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          {calloutMeta.badge}: {sec.callout.title}
                        </span>
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
                        {sec.callout.content}
                      </p>
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          {/* Exam Checklist */}
          <section className="rounded-xl border border-[var(--success-border)] bg-[var(--success-soft)] p-5 sm:p-6">
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[var(--success)]">
              <ListChecks className="h-4 w-4" aria-hidden="true" />
              <span>Checklist cần nhớ nhanh trước khi vào phòng thi ({topic.id})</span>
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--text-primary)]">
              {theory.examChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Official References */}
          <section className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-sm)]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Nguồn tài liệu chính thống tham khảo
            </h3>
            <ul className="mt-3 divide-y divide-[var(--border-default)]">
              {theory.references.map((ref) => (
                <li
                  key={ref.url}
                  className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs sm:text-sm"
                >
                  <div>
                    <p className="font-semibold text-[var(--text-primary)]">{ref.title}</p>
                    <p className="text-xs text-[var(--text-muted)]">{ref.source}</p>
                  </div>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-[var(--border-default)] px-2.5 py-1 text-xs font-medium text-[var(--info)] transition-colors hover:border-[var(--info-border)] hover:bg-[var(--info-soft)]"
                  >
                    <span>Đọc tài liệu gốc</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* Bottom Ready CTA */}
          <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-bold text-[var(--text-primary)]">
                Sẵn sàng kiểm chứng kiến thức chủ đề {topic.id}?
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                Bắt đầu làm trắc nghiệm ngay để củng cố lý thuyết vừa đọc (có hỗ trợ nút Gợi ý từng câu).
              </p>
            </div>
            <button
              type="button"
              onClick={handleCompleteAndStartQuiz}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--accent-solid)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-solid-hover)]"
            >
              <span>
                {isGuidedPreQuiz && pendingQuiz
                  ? `Bắt đầu bài kiểm tra (${pendingQuiz.questionCount} câu)`
                  : `Luyện trắc nghiệm ${topic.id}`}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
