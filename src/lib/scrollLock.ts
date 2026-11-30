import { useEffect } from "react";

interface ScrollLockState {
  count: number;
  originalBodyOverflow: string;
  originalHtmlOverflow: string;
  originalBodyPaddingRight: string;
  originalScrollY: number;
}

const lockState: ScrollLockState = {
  count: 0,
  originalBodyOverflow: "",
  originalHtmlOverflow: "",
  originalBodyPaddingRight: "",
  originalScrollY: 0,
};

/**
 * Centrally locks the background page scroll while preserving scroll position
 * and compensating for scrollbar width to prevent layout shifts.
 * Handles nested modals via reference counting.
 */
export function lockScroll(): () => void {
  lockState.count += 1;

  if (lockState.count === 1 && typeof window !== "undefined" && typeof document !== "undefined") {
    const docEl = document.documentElement;
    const body = document.body;

    lockState.originalScrollY = window.scrollY || window.pageYOffset || 0;
    lockState.originalBodyOverflow = body.style.overflow;
    lockState.originalHtmlOverflow = docEl.style.overflow;
    lockState.originalBodyPaddingRight = body.style.paddingRight;

    // Measure scrollbar width to prevent layout shifts
    const scrollbarWidth = window.innerWidth - docEl.clientWidth;
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    body.style.overflow = "hidden";
  }

  let released = false;
  return () => {
    if (released) return;
    released = true;
    unlockScroll();
  };
}

export function unlockScroll(): void {
  if (lockState.count <= 0) return;
  lockState.count -= 1;

  if (lockState.count === 0 && typeof window !== "undefined" && typeof document !== "undefined") {
    const body = document.body;

    body.style.overflow = lockState.originalBodyOverflow;
    body.style.paddingRight = lockState.originalBodyPaddingRight;

    const targetY = lockState.originalScrollY;
    if (Math.abs((window.scrollY || window.pageYOffset || 0) - targetY) > 1) {
      window.scrollTo(0, targetY);
    }
  }
}

/**
 * Hook to lock background scrolling while a modal/dialog component is mounted or active.
 * Automatically restores background scroll when the dialog closes or unmounts.
 */
export function useModalScrollLock(active = true): void {
  useEffect(() => {
    if (!active) return;
    const release = lockScroll();
    return () => {
      release();
    };
  }, [active]);
}

/**
 * Stops mouse wheel or touch gesture from scrolling the background when triggered on a modal backdrop.
 */
export function handleBackdropScroll(e: React.WheelEvent | React.TouchEvent): void {
  if (e.target === e.currentTarget) {
    e.stopPropagation();
  }
}
