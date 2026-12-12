import { useEffect } from 'react';

export interface QuizKeyboardHandlers {
  enabled: boolean;
  onSelectOption: (displayIndex: number) => void;
  onPrimaryAction: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleFlag: () => void;
  onToggleBookmark: () => void;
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
  useEffect(() => {
    if (!handlers.enabled) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (isEditableTarget(event.target)) return;

      const key = event.key;

      if (key === 'Escape') {
        handlers.onEscape();
        return;
      }

      if (key === '?') {
        event.preventDefault();
        handlers.onToggleShortcuts();
        return;
      }

      if (key === '1' || key === 'a' || key === 'A') {
        event.preventDefault();
        handlers.onSelectOption(0);
        return;
      }
      if (key === '2' || key === 'b' || key === 'B') {
        event.preventDefault();
        handlers.onSelectOption(1);
        return;
      }
      if (key === '3' || key === 'c' || key === 'C') {
        event.preventDefault();
        handlers.onSelectOption(2);
        return;
      }
      if (key === '4' || key === 'd' || key === 'D') {
        event.preventDefault();
        handlers.onSelectOption(3);
        return;
      }

      if (key === 'Enter') {
        // Avoid double-triggering if focus is already on a button other than option buttons
        const target = event.target as HTMLElement | null;
        if (target?.tagName === 'BUTTON' && target.dataset.kbIgnoreEnter === 'true') {
          return;
        }
        event.preventDefault();
        handlers.onPrimaryAction();
        return;
      }

      if (key === 'ArrowLeft' || key === 'p' || key === 'P') {
        event.preventDefault();
        handlers.onPrev();
        return;
      }
      if (key === 'ArrowRight' || key === 'n' || key === 'N') {
        event.preventDefault();
        handlers.onNext();
        return;
      }

      if (key === 'f' || key === 'F') {
        event.preventDefault();
        handlers.onToggleFlag();
        return;
      }
      if (key === 's' || key === 'S') {
        event.preventDefault();
        handlers.onToggleBookmark();
        return;
      }
      if (key === 'e' || key === 'E') {
        event.preventDefault();
        handlers.onToggleExplanation();
        return;
      }
      if (key === 'g' || key === 'G') {
        event.preventDefault();
        handlers.onToggleNavigator();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlers]);
}
