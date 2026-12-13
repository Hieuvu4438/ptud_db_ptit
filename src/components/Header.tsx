import {
  BookOpen,
  ClipboardCheck,
  FileCheck2,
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
  | 'exam-papers'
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
  studiedTheoryCount?: number;
  completedExamPapersCount?: number;
  totalExamPapersCount?: number;
}

const NAV_ITEMS: Array<{
  id: Exclude<AppView, 'quiz' | 'summary'>;
  label: string;
  shortLabel: string;
  icon: typeof LayoutGrid;
}> = [
  { id: 'dashboard', label: 'Lộ trình 12 chủ đề', shortLabel: '12 chủ đề', icon: LayoutGrid },
  { id: 'theory', label: 'Ôn lý thuyết', shortLabel: 'Lý thuyết', icon: GraduationCap },
  { id: 'exam-papers', label: 'Đề thi', shortLabel: 'Đề thi', icon: FileCheck2 },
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
  studiedTheoryCount = 0,
  completedExamPapersCount = 0,
  totalExamPapersCount = 8,
}: HeaderProps) {
  const hasPausedSession = Boolean(
    activeSession && !activeSession.completed && currentView !== 'quiz'
  );
  const isQuizMode = currentView === 'quiz';

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-default)] bg-[var(--bg-canvas)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1220px] flex-wrap items-center justify-between px-4 sm:px-6 md:h-14 md:flex-nowrap md:gap-6">
        {/* 1. Brand Mark */}
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="order-1 flex h-12 shrink-0 items-center gap-2.5 text-left md:h-auto"
          aria-label="Về trang chủ PTIT MAD Prep"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[5px] bg-[var(--brand-mark)] font-mono text-[11px] font-bold tracking-tight text-white">
            MAD
          </span>
          <span className="text-sm font-bold tracking-tight text-[var(--text-primary)]">
            PTIT MAD Prep
          </span>
        </button>

        {/* 2. Primary Navigation (Single DOM tree: inline desktop tabs + slim mobile strip, hidden on mobile during Quiz) */}
        <nav
          aria-label="Điều hướng chính"
          className={`order-3 -mx-4 w-[calc(100%+2rem)] items-center overflow-x-auto border-t border-[var(--border-default)] px-2 sm:-mx-6 sm:w-[calc(100%+3rem)] md:order-2 md:mx-0 md:flex md:h-full md:w-auto md:flex-1 md:gap-1 md:overflow-visible md:border-t-0 md:px-0 ${
            isQuizMode ? 'hidden md:flex' : 'flex'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentView === item.id;
            const showTheoryBadge = item.id === 'theory' && studiedTheoryCount > 0;
            const showExamPapersBadge =
              item.id === 'exam-papers' && completedExamPapersCount > 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative inline-flex h-10 shrink-0 flex-1 items-center justify-center gap-1.5 px-2.5 text-xs font-semibold whitespace-nowrap transition-colors md:h-full md:flex-none md:px-3 md:text-[13px] ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="md:hidden">{item.shortLabel}</span>
                <span className="hidden md:inline">{item.label}</span>
                {showTheoryBadge && (
                  <span className="hidden rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-[var(--text-secondary)] lg:inline">
                    {studiedTheoryCount}/12
                  </span>
                )}
                {showExamPapersBadge && (
                  <span className="hidden rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-[var(--text-secondary)] lg:inline">
                    {completedExamPapersCount}/{totalExamPapersCount}
                  </span>
                )}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-2 bottom-0 left-2 h-[2px] bg-[var(--accent)] md:right-3 md:left-3"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* 3. Utility Actions */}
        <div className="order-2 flex shrink-0 items-center gap-1.5 md:order-3">
          {hasPausedSession && (
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="btn-accent inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-semibold"
            >
              <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Tiếp tục phiên</span>
              <span className="sm:hidden">Tiếp tục</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenShortcuts}
            className="btn-secondary inline-flex h-8 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-[var(--text-secondary)]"
            title="Phím tắt bàn phím (?)"
            aria-label="Mở bảng phím tắt bàn phím"
          >
            <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
            <kbd className="kbd-cap hidden border-0 bg-transparent px-0 text-[11px] lg:inline-flex">
              ?
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="btn-secondary inline-flex h-8 w-8 items-center justify-center rounded-md text-[var(--text-secondary)]"
            title={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
            aria-label={
              theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'
            }
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
