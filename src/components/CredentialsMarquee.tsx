import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/useHorrorReveal';

interface CredentialsMarqueeProps {
  items: string[];
}

/**
 * Bidirectional Scroll-Reactive Marquee:
 * - Two cloned rows in a seamless linear loop
 * - Plays ONLY while visible in viewport (IntersectionObserver + tab visibility)
 * - Flips travel direction cleanly whenever vertical scroll direction reverses
 * - Applies subtle horizontal parallax tied to scroll velocity
 */
export function CredentialsMarquee({ items }: CredentialsMarqueeProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const rowWidthRef = useRef<number>(0);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    if (prefersReducedMotion()) {
      track.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    const measure = () => {
      const firstRow = track.firstElementChild as HTMLElement | null;
      if (firstRow) {
        rowWidthRef.current = Math.max(firstRow.offsetWidth, 1);
      }
    };
    measure();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(measure);
      if (track.firstElementChild) {
        resizeObserver.observe(track.firstElementChild);
      }
    }

    let isInView = true;
    let isTabVisible = !document.hidden;
    let pausedByHover = false;
    let offset = 0;
    let direction = -1; // -1 = left, +1 = right
    let currentSpeed = -54; // px/sec
    let parallaxOffset = 0;
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let rafId = 0;

    const onScroll = () => {
      const nextY = window.scrollY;
      const deltaY = nextY - lastScrollY;
      lastScrollY = nextY;
      if (Math.abs(deltaY) < 0.5) return;

      direction = deltaY > 0 ? -1 : 1;
      // Subtle horizontal scroll parallax bump
      parallaxOffset = Math.max(-42, Math.min(42, parallaxOffset - deltaY * 0.16));
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;

      if (isInView && isTabVisible) {
        const targetSpeed = pausedByHover ? 0 : direction * 54;
        currentSpeed += (targetSpeed - currentSpeed) * Math.min(dt * 7.5, 1);
        parallaxOffset += (0 - parallaxOffset) * Math.min(dt * 5.0, 1);

        const rowW = rowWidthRef.current;
        if (rowW > 0) {
          offset += currentSpeed * dt;
          // Wrap offset cleanly within [-rowW, 0)
          offset = ((offset % rowW) + rowW) % rowW - rowW;
          const finalX = offset + parallaxOffset;
          track.style.transform = `translate3d(${finalX.toFixed(2)}px, 0, 0)`;
        }
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const syncLoop = () => {
      const shouldRun = isInView && isTabVisible;
      if (shouldRun && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      } else if (!shouldRun && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          isInView = Boolean(entry?.isIntersecting);
          syncLoop();
        },
        { threshold: 0.01 }
      );
      observer.observe(root);
    }

    const onVisibility = () => {
      isTabVisible = !document.hidden;
      syncLoop();
    };
    const onEnter = () => {
      pausedByHover = true;
    };
    const onLeave = () => {
      pausedByHover = false;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    root.addEventListener('mouseenter', onEnter);
    root.addEventListener('mouseleave', onLeave);

    syncLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      root.removeEventListener('mouseenter', onEnter);
      root.removeEventListener('mouseleave', onLeave);
    };
  }, [items]);

  return (
    <div
      ref={rootRef}
      className="w-full border-y border-[#C4121C]/30 bg-[#070709]/92 py-4 overflow-hidden select-none"
    >
      <div ref={trackRef} className="flex w-max items-center will-change-transform">
        {[0, 1, 2].map((groupIndex) => (
          <div
            key={groupIndex}
            className="flex items-center shrink-0"
            aria-hidden={groupIndex > 0 ? 'true' : undefined}
          >
            {items.map((item) => (
              <div key={`${groupIndex}-${item}`} className="flex items-center shrink-0">
                <span className="font-mono-label text-[11px] sm:text-[12px] text-[#ECE6D8] tracking-[0.16em] px-6 sm:px-8">
                  {item}
                </span>
                <span
                  className="text-[#E02530] text-[14px] leading-none select-none"
                  aria-hidden="true"
                >
                  â€¢
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CredentialsMarquee;
