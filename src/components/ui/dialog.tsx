import { useEffect, useRef, type RefObject } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => {
      if (el.getAttribute('aria-hidden') === 'true') return false;
      const style = window.getComputedStyle(el);
      return style.display !== 'none' && style.visibility !== 'hidden';
    }
  );
}

interface UseDialogAccessibilityOptions {
  open: boolean;
  containerRef: RefObject<HTMLElement | null>;
  onClose: () => void;
  restoreFocusTo?: RefObject<HTMLElement | null>;
  backgroundSelectors?: string[];
}

export function useDialogAccessibility({
  open,
  containerRef,
  onClose,
  restoreFocusTo,
  backgroundSelectors = ['#main-content', 'footer'],
}: UseDialogAccessibilityOptions) {
  const previousFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previousFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const backgroundNodes = backgroundSelectors
      .flatMap((selector) => Array.from(document.querySelectorAll<HTMLElement>(selector)))
      .filter((node) => !containerRef.current?.contains(node));

    const prevStates = backgroundNodes.map((node) => ({
      node,
      hadInert: node.hasAttribute('inert'),
      prevAriaHidden: node.getAttribute('aria-hidden'),
    }));

    for (const node of backgroundNodes) {
      node.setAttribute('inert', '');
      node.setAttribute('aria-hidden', 'true');
    }

    const focusTimer = window.setTimeout(() => {
      const container = containerRef.current;
      if (!container) return;
      const focusables = getFocusableElements(container);
      const firstTarget = focusables[0] ?? container;
      firstTarget.focus();
    }, 10);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;
      const container = containerRef.current;
      if (!container) return;

      const focusables = getFocusableElements(container);
      if (focusables.length === 0) {
        event.preventDefault();
        container.focus();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (!active || active === first || !container.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !container.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;

      for (const state of prevStates) {
        if (!state.hadInert) {
          state.node.removeAttribute('inert');
        }
        if (state.prevAriaHidden === null) {
          state.node.removeAttribute('aria-hidden');
        } else {
          state.node.setAttribute('aria-hidden', state.prevAriaHidden);
        }
      }

      const restoreTarget = restoreFocusTo?.current ?? previousFocusedRef.current;
      if (restoreTarget && typeof restoreTarget.focus === 'function') {
        window.requestAnimationFrame(() => {
          restoreTarget.focus();
        });
      }
    };
  }, [open, containerRef, onClose, restoreFocusTo, backgroundSelectors]);
}
