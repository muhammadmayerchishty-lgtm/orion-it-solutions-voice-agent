import React, { createContext, useContext, useEffect, useRef } from 'react';
import { roomAnchor, roomForSection } from '../haunted/Journey';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { detectCoarseTouch, prefersReducedMotion } from '../lib/useHorrorReveal';

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  scrollTo: (target: string | HTMLElement, offset?: number) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const isTouch = detectCoarseTouch();
    if (typeof document !== 'undefined' && document.documentElement) {
      if (isTouch) {
        document.documentElement.setAttribute('data-touch', 'true');
      } else {
        document.documentElement.removeAttribute('data-touch');
      }
    }

    if (prefersReducedMotion() || isTouch) {
      return;
    }

    let lenis: Lenis | null = null;
    let updateLenis: ((time: number) => void) | null = null;

    try {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.5,
      });

      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      updateLenis = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(updateLenis);
      gsap.ticker.lagSmoothing(0);
    } catch {
      // Gracefully fall back to native scroll
      lenisRef.current = null;
    }

    return () => {
      if (updateLenis) {
        gsap.ticker.remove(updateLenis);
      }
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = (target: string | HTMLElement, offset = 0) => {
    if (typeof target === 'string' && target.startsWith('#')) {
      const section = target.slice(1);
      const index = roomForSection(section);
      const anchor = index >= 0 ? document.getElementById(roomAnchor(index)) : null;
      if (anchor) {
        document.dispatchEvent(new CustomEvent('haunted-section', { detail: { section, index } }));
        target = anchor;
        offset = 0;
      }
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset,
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      const el = typeof target === 'string' ? document.querySelector(target) : target;
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top, behavior: prefersReducedMotion() ? 'instant' : 'smooth' });
      }
    }
  };

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
