import { useEffect } from 'react';

function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  if (tag === 'textarea' || tag === 'select') return true;
  if (tag === 'input') {
    const type = (target as HTMLInputElement).type;
    return !['button', 'submit', 'checkbox', 'radio', 'range', 'file'].includes(type);
  }
  return target.isContentEditable;
}

/**
 * Keeps mobile forms usable while the on-screen keyboard is open:
 *  - toggles a root class so fixed bottom navigation hides while typing
 *  - scrolls the focused field into view above the keyboard
 */
export function useKeyboardSafety(): void {
  useEffect(() => {
    const root = document.documentElement;
    let focusTimer: number | undefined;

    const updateViewport = () => {
      const viewport = window.visualViewport;
      const keyboardOpen = viewport ? window.innerHeight - viewport.height > 140 : false;
      root.classList.toggle('keyboard-open', keyboardOpen);
      root.style.setProperty(
        '--keyboard-height',
        `${viewport ? Math.max(0, Math.round(window.innerHeight - viewport.height)) : 0}px`,
      );
    };

    const handleFocusIn = (event: FocusEvent) => {
      if (!isEditable(event.target)) return;
      root.classList.add('input-focused');
      window.clearTimeout(focusTimer);
      focusTimer = window.setTimeout(() => {
        const target = event.target as HTMLElement | null;
        if (target && typeof target.scrollIntoView === 'function') {
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          target.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' });
        }
      }, 280);
    };

    const handleFocusOut = () => {
      window.setTimeout(() => {
        if (!isEditable(document.activeElement)) {
          root.classList.remove('input-focused');
        }
        updateViewport();
      }, 60);
    };

    const viewport = window.visualViewport;
    viewport?.addEventListener('resize', updateViewport);
    viewport?.addEventListener('scroll', updateViewport);
    window.addEventListener('resize', updateViewport);
    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('focusout', handleFocusOut);
    updateViewport();

    return () => {
      viewport?.removeEventListener('resize', updateViewport);
      viewport?.removeEventListener('scroll', updateViewport);
      window.removeEventListener('resize', updateViewport);
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('focusout', handleFocusOut);
      window.clearTimeout(focusTimer);
      root.classList.remove('keyboard-open', 'input-focused');
    };
  }, []);
}
