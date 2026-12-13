import { useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  History,
  Settings,
  Trash2,
  Upload,
} from 'lucide-react';
import { QUESTION_BANKS } from '../data/banks';
import { HIGH_YIELD_PER_TOPIC, HIGH_YIELD_QUESTIONS } from '../data/highYieldSelection';
import { ALL_QUESTIONS, QUESTIONS_BY_BANK, QUESTIONS_BY_TOPIC } from '../data/questions';
import { TOPICS } from '../data/topics';
import { matchesBankFilter } from '../lib/quizEngine';
import { formatDurationVietnamese } from '../lib/shuffle';
import type {
  QuestionBankFilter,
  TopicId,
  UserPreferences,
  UserProgressStore,
} from '../types/quiz';
import { ConfirmDialog } from './ConfirmDialog';
import { TOPIC_VISUAL_META } from './ui/topicMeta';

interface ProgressViewProps {
  store: UserProgressStore;
  onPracticeTopic: (topicId: TopicId) => void;
  onUpdatePreferences: (patch: Partial<UserPreferences>) => void;
  onExportBackup: () => string;
  onImportBackup: (raw: string) => { ok: true } | { ok: false; error: string };
  onResetAll: () => void;
}

export function ProgressView({
  store,
  onPracticeTopic,
  onUpdatePreferences,
  onExportBackup,
  onImportBackup,
  onResetAll,
}: ProgressViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importFeedback, setImportFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [matrixBank, setMatrixBank] = useState<QuestionBankFilter>('all');

  function handleDownloadBackup() {
    const json = onExportBackup();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ptit-mad-prep-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function handleFileImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setImportFeedback({
        type: 'error',
        message: 'Tệp sao lưu quá lớn (tối đa 2 MB). Vui lòng kiểm tra lại tệp JSON.',
      });
      e.target.value = '';
      return;
    }
    try {
      const text = await file.text();
      const res = onImportBackup(text);
      if (res.ok) {
        setImportFeedback({
          type: 'success',
          message: 'Đã khôi phục toàn bộ tiến độ ôn tập và checkpoint thành công.',
        });
      } else {
        setImportFeedback({ type: 'error', message: res.error });
      }
    } catch {
      setImportFeedback({
        type: 'error',
        message: 'Không thể đọc tệp từ máy. Vui lòng thử lại.',
      });
    } finally {
      e.target.value = '';
    }
  }

  return (
    <div>
      <div className="border-b border-[var(--border-default)] bg-[var(--bg-band)]">
        <div className="mx-auto max-w-[1220px] px-4 py-6 sm:px-6">
          <h1 className="text-2xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
            Tiến độ Ôn tập, Lịch sử & Cài đặt
          </h1>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            Theo dõi độ thành thạo từng chủ đề, xem lại lịch sử thi thử và sao lưu tiến độ học sang
            thiết bị khác.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1220px] px-4 py-6 sm:px-6">
        {/* Bank & High-Yield Mastery Summary */}
        <section
          aria-label="Tiến độ theo từng bộ câu hỏi"
          className="grid grid-cols-1 divide-y divide-[var(--border-default)] overflow-hidden rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {[
            ...QUESTION_BANKS.map((bank) => ({
              id: bank.id,
              label: bank.shortLabel,
              questions: QUESTIONS_BY_BANK[bank.id] ?? [],
            })),
            {
              id: 'high-yield',
              label: `Chọn lọc ra thi (${HIGH_YIELD_PER_TOPIC} câu/CĐ)`,
              questions: HIGH_YIELD_QUESTIONS,
            },
          ].map((group) => {
            const qs = group.questions;
            let mastered = 0;
            let seen = 0;
            let wrong = 0;
            for (const q of qs) {
              const st = store.questionStats[q.id];
              if (!st) continue;
              seen += 1;
              if (st.lastCorrect && !st.inWrongBank) mastered += 1;
              if (st.inWrongBank) wrong += 1;
            }
            const pct = qs.length > 0 ? Math.round((mastered / qs.length) * 100) : 0;
            return (
              <div key={group.id} className="p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-sm font-bold text-[var(--text-primary)]">{group.label}</h2>
                  <span className="font-mono text-sm font-bold tabular-nums text-[var(--text-primary)]">
                    {pct}%
                  </span>
                </div>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Nắm vững {mastered}/{qs.length} câu · Đã tiếp cận {seen} · Câu sai tồn đọng:{' '}
                  {wrong}
                </p>
                <div
                  role="progressbar"
                  aria-label={`Tiến độ ${group.label}`}
                  aria-valuenow={pct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]"
                >
                  <div
                    className="h-full bg-[var(--accent-solid)] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </section>

        {/* 12-Topic Mastery Table */}
        <section className="mt-6 overflow-hidden rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-default)] bg-[var(--bg-band)] px-5 py-3.5">
            <h2 className="text-sm font-bold text-[var(--text-primary)]">
              Mức độ thành thạo theo 12 chủ đề
            </h2>
            <div className="flex flex-wrap gap-1" role="group" aria-label="Lọc bảng thành thạo theo bộ">
              {(
                [
                  { id: 'all' as const, label: 'Tất cả' },
                  { id: 'ptit-curated' as const, label: 'Bộ 1 · PTIT' },
                  { id: 'official-sources' as const, label: 'Bộ 2 · Nguồn chính thống' },
                  { id: 'high-yield' as const, label: `Chọn lọc ra thi (${HIGH_YIELD_PER_TOPIC}/CĐ)` },
                ] as const
              ).map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  aria-pressed={matrixBank === btn.id}
                  onClick={() => setMatrixBank(btn.id)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                    matrixBank === btn.id
                      ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border-default)] text-xs font-semibold text-[var(--text-muted)]">
                  <th className="px-5 py-2.5">Chủ đề</th>
                  <th className="px-3 py-2.5 text-right">Đã tiếp cận</th>
                  <th className="px-3 py-2.5 text-right">Nắm vững</th>
                  <th className="px-3 py-2.5 text-right">Câu sai</th>
                  <th className="px-3 py-2.5">Tiến độ</th>
                  <th className="px-5 py-2.5 text-right">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-default)]">
                {TOPICS.map((topic) => {
                  const visual = TOPIC_VISUAL_META[topic.id];
                  const rawList = QUESTIONS_BY_TOPIC[topic.id] ?? [];
                  const list = rawList.filter((q) => matchesBankFilter(q, matrixBank));
                  let seen = 0;
                  let mastered = 0;
                  let wrong = 0;
                  for (const q of list) {
                    const st = store.questionStats[q.id];
                    if (!st) continue;
                    seen += 1;
                    if (st.lastCorrect && !st.inWrongBank) mastered += 1;
                    if (st.inWrongBank) wrong += 1;
                  }
                  const pct = list.length > 0 ? Math.round((mastered / list.length) * 100) : 0;

                  return (
                    <tr key={topic.id} className="hover:bg-[var(--bg-band)]">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: visual.colorVar }}
                            aria-hidden="true"
                          />
                          <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
                            {topic.id}
                          </span>
                          <span className="text-xs text-[var(--text-secondary)]">
                            {topic.title}
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-right font-mono text-xs tabular-nums text-[var(--text-secondary)]">
                        {seen}/{list.length}
                      </td>
                      <td className="px-3 py-3 text-right font-mono text-xs font-semibold tabular-nums text-[var(--success)]">
                        {mastered}
                      </td>
                      <td className="px-3 py-3 text-right font-mono text-xs font-semibold tabular-nums text-[var(--danger)]">
                        {wrong}
                      </td>
                      <td className="w-36 px-3 py-3">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                            <div
                              className="h-full transition-all duration-300"
                              style={{
                                width: `${pct}%`,
                                backgroundColor: pct >= 100 ? 'var(--success)' : visual.colorVar,
                              }}
                            />
                          </div>
                          <span className="w-8 text-right font-mono text-xs tabular-nums text-[var(--text-muted)]">
                            {pct}%
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => onPracticeTopic(topic.id)}
                          className="btn-secondary inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold"
                        >
                          <span>Ôn</span>
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Bottom 2-Column Split: History & Preferences */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] p-5 lg:col-span-7">
            <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
              <History className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Lịch sử các phiên gần đây ({store.history.length})</span>
            </h2>

            {store.history.length === 0 ? (
              <p className="mt-4 rounded-md border border-dashed border-[var(--border-default)] p-6 text-center text-xs text-[var(--text-muted)]">
                Bạn chưa hoàn thành phiên luyện tập hoặc thi thử nào. Kết quả sau khi kết thúc phiên
                sẽ được lưu lại tại đây.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-[var(--border-default)]">
                {store.history.slice(0, 15).map((entry) => (
                  <li
                    key={entry.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-[var(--text-primary)]">
                        {entry.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                        {new Date(entry.completedAt).toLocaleString('vi-VN')} ·{' '}
                        {formatDurationVietnamese(entry.durationSeconds)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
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
            )}
          </section>

          <section className="space-y-5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] p-5 lg:col-span-5">
            <div>
              <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                <Settings className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>Tùy chọn luyện tập</span>
              </h2>
              <div className="mt-3.5 space-y-3 text-sm">
                <label className="flex cursor-pointer items-start justify-between gap-3">
                  <span className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    <strong className="block text-[var(--text-primary)]">
                      Tự động mở khung giải thích
                    </strong>
                    Hiển thị ngay phần giải thích & lý thuyết sau khi nhấn Kiểm tra.
                  </span>
                  <input
                    type="checkbox"
                    checked={store.preferences.autoShowExplanation}
                    onChange={(e) =>
                      onUpdatePreferences({ autoShowExplanation: e.target.checked })
                    }
                    className="mt-1 h-4 w-4 accent-[var(--accent)]"
                  />
                </label>

                <label className="flex cursor-pointer items-start justify-between gap-3">
                  <span className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    <strong className="block text-[var(--text-primary)]">
                      Tự gỡ khỏi Ngân hàng câu sai
                    </strong>
                    Khi bạn trả lời đúng lại một câu từng sai, tự động đánh dấu đã nắm vững.
                  </span>
                  <input
                    type="checkbox"
                    checked={store.preferences.removeWrongWhenCorrect}
                    onChange={(e) =>
                      onUpdatePreferences({ removeWrongWhenCorrect: e.target.checked })
                    }
                    className="mt-1 h-4 w-4 accent-[var(--accent)]"
                  />
                </label>

                <label className="flex cursor-pointer items-start justify-between gap-3">
                  <span className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    <strong className="block text-[var(--text-primary)]">
                      Xáo trộn đáp án A–D mặc định
                    </strong>
                    Giúp ghi nhớ bản chất kiến thức thay vì nhớ vị trí chữ cái.
                  </span>
                  <input
                    type="checkbox"
                    checked={store.preferences.shuffleOptions}
                    onChange={(e) => onUpdatePreferences({ shuffleOptions: e.target.checked })}
                    className="mt-1 h-4 w-4 accent-[var(--accent)]"
                  />
                </label>
              </div>
            </div>

            <div className="border-t border-[var(--border-default)] pt-4">
              <h3 className="text-sm font-bold text-[var(--text-primary)]">
                Sao lưu & Khôi phục tiến độ
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                Dữ liệu tiến độ, bookmark và checkpoint được lưu cục bộ trên trình duyệt. Xuất tệp
                JSON để chuyển sang thiết bị khác.
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleDownloadBackup}
                  className="btn-secondary inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Xuất JSON</span>
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="btn-secondary inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold"
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Nhập JSON</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleFileImport}
                  className="hidden"
                />
              </div>

              {importFeedback && (
                <p
                  role="status"
                  className={`mt-3 flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium ${
                    importFeedback.type === 'success'
                      ? 'bg-[var(--success-soft)] text-[var(--success)]'
                      : 'bg-[var(--danger-soft)] text-[var(--danger)]'
                  }`}
                >
                  {importFeedback.type === 'success' && (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>{importFeedback.message}</span>
                </p>
              )}
            </div>

            <div className="border-t border-[var(--border-default)] pt-4">
              <button
                type="button"
                onClick={() => setShowResetDialog(true)}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--danger-border)] bg-[var(--danger-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--danger)] hover:opacity-90"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Đặt lại toàn bộ dữ liệu học tập</span>
              </button>
            </div>
          </section>
        </div>

        <ConfirmDialog
          open={showResetDialog}
          title="Xóa toàn bộ tiến độ ôn tập?"
          description={`Hành động này sẽ xóa sạch thống kê ${ALL_QUESTIONS.length} câu hỏi, ngân hàng câu sai, câu đã đánh dấu, lịch sử phiên và checkpoint đang lưu. Bạn nên Xuất JSON trước khi đặt lại.`}
          confirmLabel="Xóa sạch tiến độ"
          variant="danger"
          onConfirm={() => {
            setShowResetDialog(false);
            onResetAll();
          }}
          onCancel={() => setShowResetDialog(false)}
        />
      </div>
    </div>
  );
}
