import { useDeferredValue, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Lightbulb,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { QUESTION_BANKS } from '../data/banks';
import { ALL_QUESTIONS, QUESTIONS_BY_BANK } from '../data/questions';
import { TOPIC_MAP, TOPICS } from '../data/topics';
import { getCorrectOptionIndices } from '../lib/answers';
import { foldVietnameseAccents } from '../lib/shuffle';
import type { Question, QuestionBankFilter, TopicId } from '../types/quiz';
import { BankBadge, SourceCitationBox } from './SourceCitationBox';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const SEARCH_INDEX = ALL_QUESTIONS.map((q) => {
  const combined = [
    q.id,
    q.topicId,
    q.question,
    q.codeSnippet ?? '',
    q.hint ?? '',
    q.explanation,
    q.theory,
    q.examTip,
    q.source?.name ?? '',
    q.source?.originalQuestion ?? '',
    ...q.keywords,
    ...q.options,
  ].join(' ');
  return {
    question: q,
    lower: combined.toLowerCase(),
    folded: foldVietnameseAccents(combined),
  };
});

interface StudyHubViewProps {
  initialKeyword?: string;
  defaultBank?: QuestionBankFilter;
  bookmarks: readonly string[];
  onToggleBookmark: (questionId: string) => void;
  onStartFilteredPractice: (title: string, questions: Question[]) => void;
}

export function StudyHubView({
  initialKeyword = '',
  defaultBank = 'all',
  bookmarks,
  onToggleBookmark,
  onStartFilteredPractice,
}: StudyHubViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const deferredQuery = useDeferredValue(searchQuery);
  const [selectedBank, setSelectedBank] = useState<QuestionBankFilter>(defaultBank);
  const [selectedTopic, setSelectedTopic] = useState<TopicId | 'ALL'>('ALL');
  const [selectedKeyword, setSelectedKeyword] = useState<string | null>(
    initialKeyword || null
  );
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [visibleLimit, setVisibleLimit] = useState(30);

  const keywordCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const q of ALL_QUESTIONS) {
      if (selectedBank !== 'all' && q.bankId !== selectedBank) continue;
      if (selectedTopic !== 'ALL' && q.topicId !== selectedTopic) continue;
      for (const kw of q.keywords) {
        map.set(kw, (map.get(kw) ?? 0) + 1);
      }
    }
    return map;
  }, [selectedBank, selectedTopic]);

  const availableKeywords = useMemo(() => {
    if (selectedTopic === 'ALL') {
      return Array.from(new Set(TOPICS.flatMap((t) => [...t.keywords])));
    }
    return [...TOPIC_MAP[selectedTopic].keywords];
  }, [selectedTopic]);

  const filteredQuestions = useMemo(() => {
    const rawNeedle = deferredQuery.trim().toLowerCase();
    const foldedNeedle = rawNeedle ? foldVietnameseAccents(rawNeedle) : '';
    const matched: Question[] = [];
    for (const entry of SEARCH_INDEX) {
      const q = entry.question;
      if (selectedBank !== 'all' && q.bankId !== selectedBank) continue;
      if (selectedTopic !== 'ALL' && q.topicId !== selectedTopic) continue;
      if (selectedKeyword && !q.keywords.includes(selectedKeyword)) continue;
      if (rawNeedle) {
        if (!entry.lower.includes(rawNeedle) && !entry.folded.includes(foldedNeedle)) {
          continue;
        }
      }
      matched.push(q);
    }
    return matched;
  }, [deferredQuery, selectedBank, selectedTopic, selectedKeyword]);

  const activeTopicInfo = selectedTopic === 'ALL' ? null : TOPIC_MAP[selectedTopic];
  const bookmarkSet = useMemo(() => new Set(bookmarks), [bookmarks]);

  function toggleReveal(id: string) {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="border-b border-[var(--border-default)] pb-5">
        <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          Tra cứu Kiến thức & Ngân hàng Từ khóa
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
          Tìm kiếm toàn văn trong {ALL_QUESTIONS.length} câu hỏi, lọc theo từng từ khóa đề cương và
          luyện tập nhanh ngay các câu hỏi phù hợp.
        </p>
      </div>

      {/* Search & Filter Controls */}
      <section className="mt-6 space-y-4 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleLimit(30);
              }}
              placeholder="Tìm theo từ khóa, khái niệm (VD: MVVM, ANR, Keystore, Retry, Room, AAB...)"
              aria-label="Tìm kiếm câu hỏi và lý thuyết"
              className="w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] py-2.5 pr-9 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setVisibleLimit(30);
                }}
                aria-label="Xóa từ khóa tìm kiếm"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <select
            aria-label="Lọc theo bộ câu hỏi"
            value={selectedBank}
            onChange={(e) => {
              setSelectedBank(e.target.value as QuestionBankFilter);
              setVisibleLimit(30);
            }}
            className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] px-3 py-2.5 text-sm font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
          >
            <option value="all">Tất cả 2 bộ ({ALL_QUESTIONS.length} câu)</option>
            {QUESTION_BANKS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.shortLabel} ({QUESTIONS_BY_BANK[b.id]?.length ?? 0} câu)
              </option>
            ))}
          </select>

          <select
            aria-label="Lọc theo chủ đề"
            value={selectedTopic}
            onChange={(e) => {
              setSelectedTopic(e.target.value as TopicId | 'ALL');
              setSelectedKeyword(null);
              setVisibleLimit(30);
            }}
            className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
          >
            <option value="ALL">Tất cả 12 chủ đề</option>
            {TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.id} — {t.title}
              </option>
            ))}
          </select>
        </div>

        {/* Keyword Chips */}
        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Lọc nhanh theo từ khóa đề cương
            </span>
            {selectedKeyword && (
              <button
                type="button"
                onClick={() => {
                  setSelectedKeyword(null);
                  setVisibleLimit(30);
                }}
                className="text-xs font-semibold text-[var(--accent)] hover:underline"
              >
                Xóa lọc "{selectedKeyword}"
              </button>
            )}
          </div>
          <div className="mt-2 flex max-h-36 flex-wrap gap-1.5 overflow-y-auto pr-1">
            {availableKeywords.map((kw) => {
              const count = keywordCounts.get(kw) ?? 0;
              const active = selectedKeyword === kw;
              return (
                <button
                  key={kw}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedKeyword(active ? null : kw);
                    setVisibleLimit(30);
                  }}
                  className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium transition-colors ${
                    active
                      ? 'border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-contrast)]'
                      : 'border-[var(--border-default)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]'
                  }`}
                >
                  <span>{kw}</span>
                  <span className="font-mono text-[10px] opacity-75">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Topic Study Guide */}
        {activeTopicInfo && (
          <div className="rounded-lg border border-[var(--info-border)] bg-[var(--info-soft)] p-3.5">
            <p className="flex items-center gap-1.5 text-xs font-bold text-[var(--info)]">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>
                Tóm tắt trọng tâm {activeTopicInfo.id} — {activeTopicInfo.title}
              </span>
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)]">
              {activeTopicInfo.studyGuide}
            </p>
          </div>
        )}
      </section>

      {/* Results Toolbar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-[var(--text-secondary)]">
          Tìm thấy{' '}
          <span className="font-mono font-bold tabular-nums text-[var(--text-primary)]">
            {filteredQuestions.length}
          </span>{' '}
          câu hỏi phù hợp
          {selectedKeyword ? ` với từ khóa "${selectedKeyword}"` : ''}
        </p>

        {filteredQuestions.length > 0 && (
          <button
            type="button"
            onClick={() => {
              const label = selectedKeyword
                ? `Luyện từ khóa: ${selectedKeyword}`
                : activeTopicInfo
                  ? `Luyện ${activeTopicInfo.id}: ${activeTopicInfo.title}`
                  : searchQuery
                    ? `Luyện kết quả "${searchQuery}"`
                    : 'Luyện tập danh sách đã lọc';
              onStartFilteredPractice(label, filteredQuestions);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-solid)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-solid-hover)]"
          >
            <span>Luyện ngay {filteredQuestions.length} câu này</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Results List */}
      {filteredQuestions.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[var(--border-default)] bg-[var(--bg-surface)] p-10 text-center">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            Không tìm thấy câu hỏi nào khớp với bộ lọc hiện tại
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Thử rút gọn từ khóa tìm kiếm hoặc chọn "Tất cả 12 chủ đề".
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedBank('all');
              setSelectedTopic('ALL');
              setSelectedKeyword(null);
              setVisibleLimit(30);
            }}
            className="mt-4 rounded-lg border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {filteredQuestions.slice(0, visibleLimit).map((q) => {
            const revealed = Boolean(revealedIds[q.id]);
            const saved = bookmarkSet.has(q.id);
            return (
              <article
                key={q.id}
                className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-sm)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--text-primary)]">
                      {q.id}
                    </span>
                    <BankBadge bankId={q.bankId} />
                    {q.correctIndices && (
                      <span className="rounded border border-[var(--info-border)] bg-[var(--info-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--info)]">
                        Chọn nhiều đáp án
                      </span>
                    )}
                    {q.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="rounded border border-[var(--border-default)] bg-[var(--bg-canvas)] px-1.5 py-0.5 text-[11px] text-[var(--text-secondary)]"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(q.id)}
                      aria-pressed={saved}
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium ${
                        saved
                          ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <Bookmark
                        className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{saved ? 'Đã lưu' : 'Lưu'}</span>
                    </button>

                    <button
                      type="button"
                      aria-expanded={revealed}
                      onClick={() => toggleReveal(q.id)}
                      className="inline-flex items-center gap-1 rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                    >
                      {revealed ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Ẩn đáp án</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Xem đáp án & lý thuyết</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <h2 className="mt-3 max-w-[75ch] text-sm font-semibold leading-relaxed text-[var(--text-primary)] sm:text-base">
                  {q.question}
                </h2>

                {q.codeSnippet && (
                  <pre className="mt-3 overflow-x-auto rounded-lg border border-[var(--border-default)] bg-[var(--bg-code)] p-3 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                    <code>{q.codeSnippet}</code>
                  </pre>
                )}

                <ul className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {q.options.map((opt, idx) => {
                    const isRight = revealed && getCorrectOptionIndices(q).includes(idx);
                    return (
                      <li
                        key={idx}
                        className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-xs leading-relaxed sm:text-sm ${
                          isRight
                            ? 'border-[var(--success-border)] bg-[var(--success-soft)] font-medium text-[var(--text-primary)]'
                            : 'border-[var(--border-default)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                        }`}
                      >
                        <span className="font-mono font-bold">{OPTION_LETTERS[idx]}.</span>
                        <span className="flex-1">{opt}</span>
                        {isRight && (
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]"
                            aria-hidden="true"
                          />
                        )}
                      </li>
                    );
                  })}
                </ul>

                {revealed && (
                  <div className="animate-panel-reveal mt-3.5 space-y-2.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] p-3.5 text-xs leading-relaxed sm:text-sm">
                    <p className="text-[var(--text-primary)]">
                      <span className="font-bold text-[var(--success)]">Giải thích: </span>
                      {q.explanation}
                    </p>
                    <p className="flex items-start gap-1.5 text-[var(--text-secondary)]">
                      <Sparkles
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--info)]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="text-[var(--info)]">Lý thuyết: </strong>
                        {q.theory}
                      </span>
                    </p>
                    <p className="flex items-start gap-1.5 text-[var(--text-secondary)]">
                      <Lightbulb
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--warning)]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="text-[var(--warning)]">Mẹo thi: </strong>
                        {q.examTip}
                      </span>
                    </p>
                    {q.source && <SourceCitationBox source={q.source} />}
                  </div>
                )}
              </article>
            );
          })}

          {visibleLimit < filteredQuestions.length && (
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => setVisibleLimit((prev) => prev + 30)}
                className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
              >
                Hiển thị thêm ({filteredQuestions.length - visibleLimit} câu còn lại)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
