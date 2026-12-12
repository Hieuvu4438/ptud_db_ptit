import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw, Trash2 } from 'lucide-react';
import { STORAGE_KEY } from '../lib/storage';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Đã xảy ra lỗi không mong muốn trong quá trình hiển thị.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[PTIT MAD Prep] Uncaught UI error:', error, info.componentStack);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleResetStorage = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <main className="flex min-h-screen items-center justify-center bg-[var(--bg-canvas)] p-6 text-[var(--text-primary)]">
        <div className="w-full max-w-md rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-md)]">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--danger-soft)] text-[var(--danger)]">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-base font-bold text-[var(--text-primary)]">
                Ứng dụng gặp sự cố hiển thị
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                Bạn có thể tải lại trang hoặc đặt lại dữ liệu checkpoint cục bộ nếu tệp lưu bị hỏng.
              </p>
              <p className="mt-2 rounded bg-[var(--bg-subtle)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-muted)]">
                {this.state.message}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-solid)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-solid-hover)]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tải lại trang</span>
            </button>
            <button
              type="button"
              onClick={this.handleResetStorage}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--danger-border)] bg-[var(--danger-soft)] px-4 py-2 text-xs font-semibold text-[var(--danger)] hover:opacity-90"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Đặt lại dữ liệu cục bộ</span>
            </button>
          </div>
        </div>
      </main>
    );
  }
}
