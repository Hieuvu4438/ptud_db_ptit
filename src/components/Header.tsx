import {
  BookOpen,
  ClipboardCheck,
  Flame,
  GraduationCap,
  History,
  Keyboard,
  LayoutGrid,
  Moon,
  PlayCircle,
  Sun,
} from 'lucide-react';
import type { QuizSession } from '../types/quiz';
import { MasteryRing } from './ui/MasteryRing';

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
  masteryPercent?: number;
  masteredCount?: number;
  totalQuestions?: number;
  studiedTheoryCount?: number;
  studyStreak?: number;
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
  masteryPercent = 0,
  masteredCount = 0,
  totalQuestions = 0,
  studiedTheoryCount = 0,
  studyStreak = 0,
}: HeaderProps) {
  const hasPausedSession = Boolean(
    activeSession && !activeSession.completed && currentView !== 'quiz'
  );
  const isZenMode = currentView === 'quiz';

  return (
    <header
      className={`sticky top-0 z-30 border-b border-[var(--border-default)] bg-[var(--bg-sidebar)] transition-[width] duration-200 lg:flex lg:h-screen lg:shrink-0 lg:flex-col lg:border-r lg:border-b-0 ${
        isZenMode
          ? 'lg:w-[68px] lg:opacity-85 lg:hover:opacity-100'
          : 'lg:w-[258px]'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between lg:flex-1 lg:flex-col lg:flex-nowrap lg:items-stretch lg:justify-start lg:overflow-y-auto">
        {/* 1. Brand Identity */}
        <div
          className={`order-1 flex min-w-0 items-center px-3 py-2.5 sm:px-5 lg:border-b lg:border-[var(--border-default)] lg:py-4 ${
            isZenMode ? 'lg:justify-center lg:px-2' : 'lg:px-4'
          }`}
        >
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="group flex items-center gap-2.5 text-left focus-visible:outline-2"
            aria-label="Về trang chủ PTIT MAD Prep"
            title="PTIT MAD Prep — Về tổng quan"
          >
            <span className="tactile-btn-primary flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold tracking-tight">
              MAD
            </span>
            <span className={`flex flex-col leading-tight ${isZenMode ? 'lg:hidden' : ''}`}>
              <span className="text-sm font-extrabold tracking-tight text-[var(--text-primary)]">
                PTIT MAD Prep
              </span>
              <span className="hidden text-[11px] font-medium text-[var(--text-muted)] sm:inline">
                Phát triển Ứng dụng Di động
              </span>
            </span>
          </button>
        </div>

        {/* 2. Primary Navigation (Mobile top strip -> Desktop left LMS rail) */}
        <nav
          aria-label="Điều hướng chính"
          className={`order-3 flex w-full items-center justify-around gap-0.5 border-t border-[var(--border-default)] bg-[var(--bg-surface)] px-1.5 py-1.5 lg:order-2 lg:flex-1 lg:flex-col lg:items-stretch lg:justify-start lg:gap-1 lg:border-t-0 lg:bg-transparent lg:py-4 ${
            isZenMode ? 'lg:px-2' : 'lg:px-3'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            const badge =
              item.id === 'theory' && studiedTheoryCount > 0
                ? `${studiedTheoryCount}/12`
                : null;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                title={item.label}
                className={`group flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1.5 text-[10px] font-semibold transition-all sm:px-2 sm:text-[11px] lg:flex-none lg:flex-row lg:gap-2.5 lg:py-2.5 lg:text-[13px] ${
                  isZenMode ? 'lg:justify-center lg:px-0' : 'lg:justify-between lg:px-3'
                } ${
                  isActive
                    ? 'tactile-surface text-[var(--accent)]'
                    : 'border border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]/70 hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="flex min-w-0 max-w-full flex-col items-center gap-0.5 lg:flex-row lg:gap-2.5">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive
                        ? 'text-[var(--accent)]'
                        : 'text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="hidden md:inline lg:hidden">{item.label}</span>
                  <span className="max-w-full truncate md:hidden">{item.shortLabel}</span>
                  <span className={isZenMode ? 'sr-only' : 'hidden lg:inline'}>
                    {item.label}
                  </span>
                </span>
                {badge && !isZenMode && (
                  <span className="hidden rounded-md bg-[var(--success-soft)] px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums text-[var(--success)] lg:inline">
                    {badge}
                  </span>
                )}
              </button>
            );
          })}

          {hasPausedSession && !isZenMode && (
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="mt-3 hidden items-center justify-center gap-2 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-2.5 text-xs font-bold text-[var(--accent)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--accent-solid)] hover:text-[var(--accent-contrast)] lg:flex"
            >
              <PlayCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">Tiếp tục phiên đang dở</span>
            </button>
          )}
        </nav>

        {/* 3. Desktop Sidebar Momentum Widget (Hidden on mobile & hidden in Zen Quiz mode) */}
        {!isZenMode && totalQuestions > 0 && (
          <div className="order-4 mx-3 mb-3 hidden rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-sm)] lg:order-3 lg:block">
            <div className="flex items-center gap-3">
              <MasteryRing
                percent={masteryPercent}
                size={46}
                strokeWidth={5}
                label={`Mức độ nắm vững ${masteryPercent}%`}
              >
                <span className="font-mono text-[11px] font-bold tabular-nums text-[var(--text-primary)]">
                  {masteryPercent}%
                </span>
              </MasteryRing>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-[var(--text-primary)]">Mức độ vững kiến thức</p>
                <p className="mt-0.5 font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                  {masteredCount}/{totalQuestions} câu
                </p>
                <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--warning)]">
                  <Flame className="h-3 w-3" aria-hidden="true" />
                  <span className="tabular-nums">Chuỗi {studyStreak} ngày</span>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 4. Utility Controls (Top-right on mobile, bottom rail on desktop) */}
        <div
          className={`order-2 flex shrink-0 items-center gap-1.5 px-3 py-2.5 sm:px-5 lg:order-4 lg:border-t lg:border-[var(--border-default)] lg:py-3 ${
            isZenMode
              ? 'lg:flex-col lg:justify-center lg:gap-2 lg:px-2'
              : 'lg:justify-between lg:px-3'
          }`}
        >
          {hasPausedSession && (
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1.5 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent-solid)] hover:text-[var(--accent-contrast)] lg:hidden"
            >
              <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Tiếp tục</span>
              <span className="sm:hidden">Tiếp</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenShortcuts}
            className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] ${
              isZenMode ? 'w-9 px-0' : 'px-2.5 lg:flex-1 lg:justify-between'
            }`}
            title="Phím tắt bàn phím (?)"
            aria-label="Mở bảng phím tắt bàn phím"
          >
            <span className="inline-flex items-center gap-1.5">
              <Keyboard className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className={isZenMode ? 'sr-only' : 'hidden lg:inline'}>Phím tắt</span>
            </span>
            {!isZenMode && <kbd className="kbd-cap hidden lg:inline-flex">?</kbd>}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            title={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
            aria-label={
              theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'
            }
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
