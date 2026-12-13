import { useMemo, useState } from 'react';
import { Check, ClipboardCheck, Clock, Play, ShieldCheck } from 'lucide-react';
import { QUESTION_BANKS } from '../data/banks';
import { ALL_QUESTIONS, QUESTIONS_BY_BANK } from '../data/questions';
import { TOPICS } from '../data/topics';
import type { QuestionBankFilter, TopicId } from '../types/quiz';
import { TOPIC_VISUAL_META } from './ui/topicMeta';

interface ExamPreset {
  id: string;
  title: string;
  questionCount: number;
  durationMinutes: number;
  description: string;
  recommended?: boolean;
}

const EXAM_PRESETS: readonly ExamPreset[] = [
  {
    id: 'quick-30',
    title: 'Đề kiểm tra nhanh',
    questionCount: 30,
    durationMinutes: 25,
    description: '2–3 câu mỗi chủ đề, phù hợp luyện tốc độ đọc đề giữa giờ.',
  },
  {
    id: 'standard-50',
    title: 'Đề chuẩn cuối kỳ PTIT',
    questionCount: 50,
    durationMinutes: 40,
    description: '4–5 câu trải đều cả 12 chủ đề, sát cấu trúc đề thi trắc nghiệm cuối kỳ.',
    recommended: true,
  },
  {
    id: 'deep-60',
    title: 'Đề tổng ôn toàn diện',
    questionCount: 60,
    durationMinutes: 45,
    description: '5 câu mỗi chủ đề, kiểm tra độ phủ kiến thức trước ngày thi.',
  },
];

interface ExamSetupViewProps {
  defaultBank: QuestionBankFilter;
  onStartExam: (config: {
    title: string;
    questionCount: number;
    durationMinutes: number;
    topicIds: TopicId[];
    bankFilter: QuestionBankFilter;
  }) => void;
}

export function ExamSetupView({ defaultBank, onStartExam }: ExamSetupViewProps) {
  const [bankFilter, setBankFilter] = useState<QuestionBankFilter>(defaultBank);
  const [selectedPreset, setSelectedPreset] = useState<string>('standard-50');
  const [customCount, setCustomCount] = useState<number>(40);
  const [customMinutes, setCustomMinutes] = useState<number>(35);
  const [selectedTopics, setSelectedTopics] = useState<TopicId[]>(() => TOPICS.map((t) => t.id));

  const availablePoolCount = useMemo(() => {
    const topicSet = new Set(selectedTopics);
    return ALL_QUESTIONS.filter(
      (q) => topicSet.has(q.topicId) && (bankFilter === 'all' || q.bankId === bankFilter)
    ).length;
  }, [selectedTopics, bankFilter]);

  const activeConfig = useMemo(() => {
    const preset = EXAM_PRESETS.find((p) => p.id === selectedPreset);
    if (preset) {
      return {
        title: `${preset.title} (${Math.min(preset.questionCount, availablePoolCount)} câu)`,
        questionCount: Math.min(preset.questionCount, availablePoolCount),
        durationMinutes: preset.durationMinutes,
      };
    }
    return {
      title: `Đề thi thử tùy chỉnh (${Math.min(customCount, availablePoolCount)} câu)`,
      questionCount: Math.min(customCount, availablePoolCount),
      durationMinutes: customMinutes,
    };
  }, [selectedPreset, customCount, customMinutes, availablePoolCount]);

  function toggleTopic(id: TopicId) {
    setSelectedTopics((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="border-b border-[var(--border-default)] pb-5">
        <h1 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
          Thi thử Tổng hợp Trắc nghiệm MAD
        </h1>
        <p className="mt-1.5 max-w-[64ch] text-sm text-[var(--text-secondary)]">
          Hệ thống tự động bốc câu hỏi phân tầng đều qua các chủ đề đã chọn, xáo trộn đáp án A–D và
          chấm điểm hệ 10 kèm phân tích điểm yếu ngay khi nộp bài.
        </p>
      </div>

      {/* Bank Scope Selector */}
      <section className="mt-6" aria-label="Chọn bộ nguồn câu hỏi cho đề thi">
        <h2 className="text-sm font-bold text-[var(--text-primary)]">Chọn bộ câu hỏi nguồn</h2>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {(
            [
              { id: 'all' as const, label: 'Tất cả 2 bộ câu hỏi', count: ALL_QUESTIONS.length },
              ...QUESTION_BANKS.map((b) => ({
                id: b.id,
                label: b.shortLabel,
                count: QUESTIONS_BY_BANK[b.id]?.length ?? 0,
              })),
            ] as const
          ).map((item) => {
            const active = bankFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setBankFilter(item.id)}
                className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-bold transition-all ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)] ring-1 ring-[var(--accent)] shadow-[var(--shadow-sm)]'
                    : 'tactile-card-interactive text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs tabular-nums text-[var(--accent)]">
                  {item.count} câu
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Presets */}
      <section className="mt-7" aria-label="Chọn cấu trúc đề thi">
        <h2 className="text-sm font-bold text-[var(--text-primary)]">Chọn định dạng đề thi</h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {EXAM_PRESETS.map((preset) => {
            const active = selectedPreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedPreset(preset.id)}
                className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] ring-1 ring-[var(--accent)] shadow-[var(--shadow-sm)]'
                    : 'tactile-card-interactive'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[var(--text-primary)]">
                      {preset.title}
                    </span>
                    {preset.recommended && (
                      <span className="rounded-md bg-[var(--accent-solid)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--accent-contrast)]">
                        Chuẩn
                      </span>
                    )}
                  </div>
                  <p className="mt-2 font-mono text-xs font-bold tabular-nums text-[var(--accent)]">
                    {preset.questionCount} câu · {preset.durationMinutes} phút
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {preset.description}
                  </p>
                </div>
              </button>
            );
          })}

          <button
            type="button"
            aria-pressed={selectedPreset === 'custom'}
            onClick={() => setSelectedPreset('custom')}
            className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
              selectedPreset === 'custom'
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] ring-1 ring-[var(--accent)] shadow-[var(--shadow-sm)]'
                : 'tactile-card-interactive'
            }`}
          >
            <div>
              <span className="text-sm font-bold text-[var(--text-primary)]">Đề tùy chỉnh</span>
              <p className="mt-2 font-mono text-xs font-bold tabular-nums text-[var(--accent)]">
                {Math.min(customCount, availablePoolCount)} câu · {customMinutes} phút
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                Tự chọn số lượng câu hỏi và thời gian làm bài theo lịch ôn tập cá nhân.
              </p>
            </div>
          </button>
        </div>

        {selectedPreset === 'custom' && (
          <div className="tactile-surface animate-panel-reveal mt-4 grid grid-cols-1 gap-5 rounded-2xl p-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="custom-q-count"
                className="flex justify-between text-xs font-bold text-[var(--text-primary)]"
              >
                <span>Số lượng câu hỏi</span>
                <span className="font-mono tabular-nums text-[var(--accent)]">
                  {Math.min(customCount, availablePoolCount)} câu
                </span>
              </label>
              <input
                id="custom-q-count"
                type="range"
                min={10}
                max={Math.max(10, Math.min(120, availablePoolCount))}
                step={5}
                disabled={availablePoolCount < 10}
                value={Math.min(customCount, Math.max(10, availablePoolCount))}
                onChange={(e) => setCustomCount(Number(e.target.value))}
                className="mt-2.5 w-full accent-[var(--accent)] disabled:opacity-45"
              />
            </div>

            <div>
              <label
                htmlFor="custom-minutes"
                className="flex justify-between text-xs font-bold text-[var(--text-primary)]"
              >
                <span>Thời gian làm bài</span>
                <span className="font-mono tabular-nums text-[var(--accent)]">
                  {customMinutes} phút
                </span>
              </label>
              <input
                id="custom-minutes"
                type="range"
                min={10}
                max={90}
                step={5}
                value={customMinutes}
                onChange={(e) => setCustomMinutes(Number(e.target.value))}
                className="mt-2.5 w-full accent-[var(--accent)]"
              />
            </div>
          </div>
        )}
      </section>

      {/* Topic Scope Picker */}
      <section className="mt-7" aria-label="Chọn phạm vi chủ đề thi thử">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-[var(--text-primary)]">
            Phạm vi chủ đề ({selectedTopics.length}/12 chủ đề · {availablePoolCount} câu khả dụng)
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedTopics(TOPICS.map((t) => t.id))}
              className="text-xs font-bold text-[var(--accent)] hover:underline"
            >
              Chọn tất cả 12 chủ đề
            </button>
            <span className="text-[var(--border-strong)]">|</span>
            <button
              type="button"
              onClick={() => setSelectedTopics([])}
              className="text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              Bỏ chọn hết
            </button>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((topic) => {
            const checked = selectedTopics.includes(topic.id);
            const visual = TOPIC_VISUAL_META[topic.id];
            const TopicIcon = visual.icon;
            return (
              <button
                key={topic.id}
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => toggleTopic(topic.id)}
                className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition-colors ${
                  checked
                    ? 'border-[var(--accent-border)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border-default)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                    checked
                      ? 'border-[var(--accent-solid)] bg-[var(--accent-solid)] text-white'
                      : 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
                  }`}
                >
                  {checked && <Check className="h-3 w-3" aria-hidden="true" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 font-mono text-xs font-bold text-[var(--text-primary)]">
                    <TopicIcon
                      className="h-3.5 w-3.5 shrink-0"
                      style={{ color: visual.colorVar }}
                      aria-hidden="true"
                    />
                    <span>{topic.id}</span>
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-[var(--text-secondary)]">
                    {topic.title}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Launch Summary Bar */}
      <section className="tactile-surface mt-8 flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5 text-xs text-[var(--text-secondary)]">
          <p className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
            <ClipboardCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <span>{activeConfig.title}</span>
          </p>
          <p className="flex flex-wrap items-center gap-3.5">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Đếm ngược {activeConfig.durationMinutes} phút (tự nộp khi hết giờ)
            </span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Lưu checkpoint tự động nếu tải lại trang
            </span>
          </p>
        </div>

        <button
          type="button"
          disabled={selectedTopics.length === 0 || activeConfig.questionCount === 0}
          onClick={() =>
            onStartExam({
              title: activeConfig.title,
              questionCount: activeConfig.questionCount,
              durationMinutes: activeConfig.durationMinutes,
              topicIds: selectedTopics,
              bankFilter,
            })
          }
          className="tactile-btn-primary inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
          <span>Bắt đầu làm bài thi</span>
        </button>
      </section>
    </div>
  );
}
