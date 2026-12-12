import { useEffect, useRef } from 'react';

export interface QuizKeyboardHandlers {
  enabled: boolean;
  drawerOpen?: boolean;
  onSelectOption: (displayIndex: number) => void;
  onPrimaryAction: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleFlag: () => void;
  onToggleBookmark: () => void;
  onToggleHint?: () => void;
  onToggleExplanation: () => void;
  onToggleNavigator: () => void;
  onToggleShortcuts: () => void;
  onEscape: () => void;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  return target.isContentEditable;
}

export function useQuizKeyboard(handlers: QuizKeyboardHandlers) {
  const handlersRef = useRef(handlers);
  handlersRef.current = handlers;
  const enabled = handlers.enabled;

  useEffect(() => {
    if (!enabled) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (isEditableTarget(event.target)) return;

      const current = handlersRef.current;
      const key = event.key;

      if (key === 'Escape') {
        current.onEscape();
        return;
      }

      if (key === 'g' || key === 'G') {
        if (event.repeat) return;
        event.preventDefault();
        current.onToggleNavigator();
        return;
      }

      // While the mobile navigator drawer is open, ignore quiz-mutating shortcuts
      if (current.drawerOpen) return;

      if (key === '?') {
        if (event.repeat) return;
        event.preventDefault();
        current.onToggleShortcuts();
        return;
      }

      if (key === '1' || key === 'a' || key === 'A') {
        if (event.repeat) return;
        event.preventDefault();
        current.onSelectOption(0);
        return;
      }
      if (key === '2' || key === 'b' || key === 'B') {
        if (event.repeat) return;
        event.preventDefault();
        current.onSelectOption(1);
        return;
      }
      if (key === '3' || key === 'c' || key === 'C') {
        if (event.repeat) return;
        event.preventDefault();
        current.onSelectOption(2);
        return;
      }
      if (key === '4' || key === 'd' || key === 'D') {
        if (event.repeat) return;
        event.preventDefault();
        current.onSelectOption(3);
        return;
      }

      if (key === 'Enter') {
        if (event.repeat) return;
        // Opt-in: let native Enter activate any focused interactive element EXCEPT the 4 answer option buttons
        const target = event.target instanceof HTMLElement ? event.target : null;
        const interactive = target?.closest('button, a, summary, [role="button"]');
        if (interactive && (interactive as HTMLElement).dataset.kbOption !== 'true') {
          return;
        }
        event.preventDefault();
        current.onPrimaryAction();
        return;
      }

      if (key === 'ArrowLeft' || key === 'p' || key === 'P') {
        event.preventDefault();
        current.onPrev();
        return;
      }
      if (key === 'ArrowRight' || key === 'n' || key === 'N') {
        event.preventDefault();
        current.onNext();
        return;
      }

      if (key === 'f' || key === 'F') {
        if (event.repeat) return;
        event.preventDefault();
        current.onToggleFlag();
        return;
      }
      if (key === 's' || key === 'S') {
        if (event.repeat) return;
        event.preventDefault();
        current.onToggleBookmark();
        return;
      }
      if (key === 'h' || key === 'H') {
        if (event.repeat) return;
        event.preventDefault();
        current.onToggleHint?.();
        return;
      }
      if (key === 'e' || key === 'E') {
        if (event.repeat) return;
        event.preventDefault();
        current.onToggleExplanation();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled]);
}
