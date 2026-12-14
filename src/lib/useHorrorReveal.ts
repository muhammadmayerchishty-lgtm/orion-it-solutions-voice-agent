import { useEffect, type RefObject } from 'react';

export function detectCoarseTouch(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (window.matchMedia('(pointer: coarse)').matches) {
      return true;
    }
    if (
      'ontouchstart' in window &&
      navigator.maxTouchPoints > 0 &&
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Observes all `[data-reveal]` children inside `containerRef` once-only via IntersectionObserver,
 * applying staggered 80ms `0.9s` translateY(24px -> 0) + opacity(0 -> 1) CSS reveals.
 */
export function useHorrorReveal(
  containerRef: RefObject<HTMLElement | null>,
  staggerMs = 80
): void {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const nodes = Array.from(container.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (container.hasAttribute('data-reveal')) {
      nodes.unshift(container);
    }
    if (nodes.length === 0) return;

    const reduced = prefersReducedMotion();

    // Assign stagger indices per parent group so each block staggers cleanly
    const parentCounters = new Map<HTMLElement | null, number>();
    nodes.forEach((el) => {
      const explicitIdx = el.dataset.revealIndex;
      if (explicitIdx !== undefined) {
        el.style.setProperty('--reveal-index', explicitIdx);
      } else {
        const parent = el.parentElement;
        const count = parentCounters.get(parent) ?? 0;
        parentCounters.set(parent, count + 1);
        el.style.setProperty('--reveal-index', String(count));
        el.style.setProperty('--reveal-stagger-ms', `${staggerMs}ms`);
      }
    });

    if (reduced || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.classList.add('is-revealed');
            observer.unobserve(target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    const vh = window.innerHeight || 900;
    nodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.94 && rect.bottom > 0) {
        requestAnimationFrame(() => el.classList.add('is-revealed'));
      } else {
        observer.observe(el);
      }
    });

    // Safety fallback: never allow any [data-reveal] node to stay stuck at opacity: 0
    const fallbackTimer = window.setTimeout(() => {
      nodes.forEach((el) => {
        if (!el.classList.contains('is-revealed')) {
          el.classList.add('is-revealed');
        }
      });
      observer.disconnect();
    }, 1000);

    return () => {
      window.clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, [containerRef, staggerMs]);
}
