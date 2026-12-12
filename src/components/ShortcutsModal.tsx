import { useEffect, useId, useRef } from 'react';
import { Keyboard, X } from 'lucide-react';

interface ShortcutsModalProps {
  open: boolean;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const SHORTCUT_GROUPS = [
  {
    title: 'Chọn và kiểm tra đáp án',
    items: [
      { keys: ['1', '2', '3', '4'], alt: 'hoặc A B C D', desc: 'Chọn đáp án tương ứng' },
      { keys: ['Enter'], desc: 'Kiểm tra đáp án (nếu đã kiểm tra thì chuyển câu tiếp theo)' },
    ],
  },
  {
    title: 'Di chuyển giữa các câu hỏi',
    items: [
      { keys: ['←'], alt: 'hoặc P', desc: 'Quay lại câu trước' },
      { keys: ['→'], alt: 'hoặc N', desc: 'Chuyển sang câu tiếp theo' },
      { keys: ['G'], desc: 'Mở hoặc đóng Bản đồ câu hỏi (Navigator)' },
    ],
  },
  {
    title: 'Công cụ ôn luyện nhanh',
    items: [
      { keys: ['H'], desc: 'Hiện hoặc ẩn Gợi ý làm bài (trong chế độ luyện tập)' },
      { keys: ['F'], desc: 'Gắn cờ cần xem lại trong phiên hiện tại' },
      { keys: ['S'], desc: 'Lưu / bỏ lưu câu hỏi vào danh sách Đã đánh dấu' },
      { keys: ['E'], desc: 'Mở rộng hoặc thu gọn khung Giải thích & Lý thuyết' },
      { keys: ['?'], desc: 'Mở hoặc đóng bảng hướng dẫn phím tắt này' },
      { keys: ['Esc'], desc: 'Đóng hộp thoại hoặc ngăn kéo đang mở' },
    ],
  },
];

export function ShortcutsModal({ open, onClose }: ShortcutsModalProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape' || e.key === '?') {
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

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="animate-panel-reveal max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-lg)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-default)] pb-4">
          <div className="flex items-center gap-2.5">
            <Keyboard className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            <h2 id={titleId} className="text-base font-bold text-[var(--text-primary)]">
              Phím tắt làm bài không cần chuột
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng phím tắt"
            className="rounded-md p-1 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
          Phím tắt hoạt động ngay trong màn hình làm bài và tự động tạm tắt khi con trỏ đang nhập
          văn bản trong ô tìm kiếm.
        </p>

        <div className="mt-4 space-y-5">
          {SHORTCUT_GROUPS.map((group) => (
            <section key={group.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {group.title}
              </h3>
              <ul className="mt-2 divide-y divide-[var(--border-default)] rounded-lg border border-[var(--border-default)]">
                {group.items.map((item) => (
                  <li
                    key={item.desc}
                    className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 text-sm"
                  >
                    <span className="text-[var(--text-primary)]">{item.desc}</span>
                    <span className="flex items-center gap-1">
                      {item.keys.map((k) => (
                        <kbd key={k} className="kbd-cap">
                          {k}
                        </kbd>
                      ))}
                      {item.alt && (
                        <span className="ml-1 text-xs text-[var(--text-muted)]">{item.alt}</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
