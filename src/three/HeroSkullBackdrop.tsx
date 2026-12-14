import { useEffect, useRef, useState } from 'react';
import { setHeroCanvasVisible } from '../lib/webglCoordinator';
import { detectCoarseTouch, prefersReducedMotion } from '../lib/useHorrorReveal';
import { HeroSkullFallback } from './HeroSkullFallback';
import {
  acquireSharedSkullRuntime,
  detectWebglAvailability,
  releaseSharedSkullRuntime,
  subscribeSkullContextLost,
} from './sharedSkullRuntime';

interface HeroSkullBackdropProps {
  heroRef: React.RefObject<HTMLElement | null>;
}

export function HeroSkullBackdrop({ heroRef }: HeroSkullBackdropProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);

  const [useStaticFallback, setUseStaticFallback] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const reduced = prefersReducedMotion();
    const touch = detectCoarseTouch();
    const { available } = detectWebglAvailability();
    return reduced || touch || !available;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqCoarse = window.matchMedia('(pointer: coarse)');

    const evaluateMode = () => {
      const { available } = detectWebglAvailability();
      const shouldFallback = mqReduced.matches || detectCoarseTouch() || !available;
      setUseStaticFallback(shouldFallback);
      if (shouldFallback) {
        setHeroCanvasVisible(false);
      }
    };

    evaluateMode();
    mqReduced.addEventListener('change', evaluateMode);
    mqCoarse.addEventListener('change', evaluateMode);

    return () => {
      mqReduced.removeEventListener('change', evaluateMode);
      mqCoarse.removeEventListener('change', evaluateMode);
    };
  }, []);

  useEffect(() => {
    if (useStaticFallback) {
      setHeroCanvasVisible(false);
      return;
    }

    const hostEl = canvasHostRef.current;
    const observeTarget = heroRef.current ?? stageRef.current;
    if (!hostEl || !observeTarget) return;

    let cancelled = false;
    let observer: IntersectionObserver | null = null;
    let resizeObserver: ResizeObserver | null = null;

    const unsubLost = subscribeSkullContextLost(() => {
      if (!cancelled) setUseStaticFallback(true);
    });

    void acquireSharedSkullRuntime().then((runtime) => {
      if (cancelled || !runtime) {
        if (!cancelled && !runtime) setUseStaticFallback(true);
        return;
      }

      runtime.mountSlot('hero', hostEl);

      const rect = observeTarget.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const initiallyVisible = rect.bottom > 0 && rect.top < vh;
      runtime.setSlotVisibility('hero', initiallyVisible, initiallyVisible ? 1 : 0);

      if (typeof IntersectionObserver !== 'undefined') {
        observer = new IntersectionObserver(
          ([entry]) => {
            const visible = Boolean(entry?.isIntersecting);
            runtime.setSlotVisibility('hero', visible, entry?.intersectionRatio ?? (visible ? 1 : 0));
          },
          { threshold: [0, 0.05, 0.25], rootMargin: '100px' }
        );
        observer.observe(observeTarget);
      }

      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => {
          runtime.resizeSlot('hero');
        });
        resizeObserver.observe(hostEl);
      }
    });

    return () => {
      cancelled = true;
      unsubLost();
      observer?.disconnect();
      resizeObserver?.disconnect();
      releaseSharedSkullRuntime('hero');
    };
  }, [heroRef, useStaticFallback]);

  if (useStaticFallback) {
    return <HeroSkullFallback />;
  }

  return (
    <div
      ref={stageRef}
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Overhead Cinema Conical Spotlight Shaft */}
      <div
        className="absolute inset-x-0 top-0 h-[86%] mx-auto max-w-[840px]"
        style={{
          background:
            'conic-gradient(from 180deg at 50% -10%, transparent 150deg, rgba(220, 234, 255, 0.11) 172deg, rgba(255, 42, 54, 0.14) 180deg, rgba(220, 234, 255, 0.11) 188deg, transparent 210deg)',
        }}
      />

      {/* Intense volumetric crimson aura behind skull */}
      <div
        className="absolute inset-x-0 bottom-[-14%] h-[92%] mx-auto max-w-[1080px]"
        style={{
          background:
            'radial-gradient(ellipse 52% 60% at 50% 66%, rgba(196, 18, 28, 0.52) 0%, rgba(92, 6, 11, 0.28) 46%, transparent 76%)',
        }}
      />

      {/* Holographic subtle chromatic fringe around skull */}
      <div className="hero-skull-chromatic absolute inset-0" />

      {/* 2.5s ease-out rise from bottom (+60% -> final low-centered position) */}
      <div className="hero-skull-rise absolute inset-0 flex items-end justify-center">
        <div
          ref={canvasHostRef}
          className="relative w-full h-full max-w-[1160px]"
        />
      </div>

      {/* Visible drifting atmospheric fog banks around the skull base */}
      <div
        className="horror-strip-fog absolute inset-x-[-10%] bottom-[4%] h-[34%] opacity-85"
        style={{
          background:
            'radial-gradient(ellipse 46% 68% at 32% 72%, rgba(18, 16, 20, 0.72) 0%, transparent 72%), radial-gradient(ellipse 48% 68% at 68% 72%, rgba(92, 6, 11, 0.28) 0%, transparent 72%)',
        }}
      />

      {/* Subtle holographic thin red scanline overlay */}
      <div className="hero-skull-scanlines absolute inset-0 opacity-75" />

      {/* Deep obsidian & crimson bottom mist melting cropped jaw edge */}
      <div
        className="absolute inset-x-0 bottom-0 h-[36%]"
        style={{
          background:
            'linear-gradient(to top, rgba(3, 3, 4, 0.98) 0%, rgba(3, 3, 4, 0.62) 46%, rgba(92, 6, 11, 0.18) 74%, transparent 100%)',
        }}
      />
    </div>
  );
}

export default HeroSkullBackdrop;
