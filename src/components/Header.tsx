import {
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  History,
  Keyboard,
  LayoutGrid,
  Moon,
  PlayCircle,
  Sun,
} from 'lucide-react';
import type { QuizSession } from '../types/quiz';

export type AppView =
  | 'dashboard'
  | 'theory'
  | 'quiz'
  | 'summary'
  | 'exam-setup'
  | 'study-hub'
  | 'progress';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  activeSession: QuizSession | null;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenShortcuts: () => void;
}

const NAV_ITEMS: Array<{
  id: Exclude<AppView, 'quiz' | 'summary'>;
  label: string;
  shortLabel: string;
  icon: typeof LayoutGrid;
}> = [
  { id: 'dashboard', label: 'Lộ trình 12 chủ đề', shortLabel: 'Chủ đề', icon: LayoutGrid },
  { id: 'theory', label: 'Ôn lý thuyết', shortLabel: 'Lý thuyết', icon: GraduationCap },
  { id: 'exam-setup', label: 'Thi thử', shortLabel: 'Thi thử', icon: ClipboardCheck },
  { id: 'study-hub', label: 'Từ khóa & Tra cứu', shortLabel: 'Tra cứu', icon: BookOpen },
  { id: 'progress', label: 'Tiến độ', shortLabel: 'Tiến độ', icon: History },
];

export function Header({
  currentView,
  onNavigate,
  activeSession,
  theme,
  onToggleTheme,
  onOpenShortcuts,
}: HeaderProps) {
  const hasPausedSession = Boolean(activeSession && !activeSession.completed && currentView !== 'quiz');

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-default)] bg-[var(--bg-surface)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-15 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="group flex items-center gap-2.5 text-left focus-visible:outline-2"
            aria-label="Về trang chủ PTIT MAD Prep"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[var(--accent-solid)] font-mono text-xs font-semibold tracking-tight text-[var(--accent-contrast)] transition-colors group-hover:bg-[var(--accent-solid-hover)]">
              MAD
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-bold tracking-tight text-[var(--text-primary)]">
                PTIT MAD Prep
              </span>
              <span className="hidden text-[11px] text-[var(--text-muted)] sm:inline">
                Phát triển Ứng dụng Di động
              </span>
            </span>
          </button>

          <nav aria-label="Điều hướng chính" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          {hasPausedSession && (
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1.5 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent-solid)] hover:text-[var(--accent-contrast)]"
            >
              <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Tiếp tục phiên đang dở</span>
              <span className="sm:hidden">Tiếp tục</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenShortcuts}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            title="Phím tắt bàn phím (?)"
            aria-label="Mở bảng phím tắt bàn phím"
          >
            <Keyboard className="h-4 w-4" aria-hidden="true" />
            <span className="hidden lg:inline">Phím tắt</span>
            <kbd className="kbd-cap hidden lg:inline-flex">?</kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            title={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
            aria-label={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile secondary nav bar */}
      <nav
        aria-label="Điều hướng di động"
        className="flex items-center justify-around border-t border-[var(--border-default)] bg-[var(--bg-surface)] px-2 py-1 md:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-1 flex-col items-center gap-0.5 rounded-md py-1.5 text-[11px] font-medium transition-colors ${
                isActive
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span className="truncate">{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
