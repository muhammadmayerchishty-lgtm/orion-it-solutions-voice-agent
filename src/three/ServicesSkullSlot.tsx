import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/useHorrorReveal';
import { HeroSkullFallback } from './HeroSkullFallback';
import {
  acquireSharedSkullRuntime,
  detectWebglAvailability,
  releaseSharedSkullRuntime,
  setServicesSkullPanel,
  subscribeSkullContextLost,
  type ServicesPanelIndex,
} from './sharedSkullRuntime';

interface ServicesSkullSlotProps {
  activePanel: ServicesPanelIndex;
  stageRef: React.RefObject<HTMLElement | null>;
}

/**
 * Reuses the exact existing 3D skull inside the Sticky Split "WHAT WE DO" stage:
 * - Panel 0: turns toward viewer, eyes glow brighter
 * - Panel 1: jaw opens slightly + red animated waveform line
 * - Panel 2: turns to side profile with intense red rim light
 * - Panel 3: tilts back and rises
 */
export function ServicesSkullSlot({ activePanel, stageRef }: ServicesSkullSlotProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  const [useStaticFallback, setUseStaticFallback] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const { available } = detectWebglAvailability();
    return prefersReducedMotion() || !available;
  });

  useEffect(() => {
    setServicesSkullPanel(activePanel);
  }, [activePanel]);

  useEffect(() => {
    if (useStaticFallback) return;

    const hostEl = hostRef.current;
    const observeTarget = stageRef.current ?? hostEl;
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

      runtime.mountSlot('services', hostEl);

      const rect = observeTarget.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const initiallyVisible = rect.bottom > 0 && rect.top < vh;
      runtime.setSlotVisibility('services', initiallyVisible, initiallyVisible ? 1 : 0);

      if (typeof IntersectionObserver !== 'undefined') {
        observer = new IntersectionObserver(
          ([entry]) => {
            const visible = Boolean(entry?.isIntersecting);
            runtime.setSlotVisibility(
              'services',
              visible,
              entry?.intersectionRatio ?? (visible ? 1 : 0)
            );
          },
          { threshold: [0, 0.05, 0.25], rootMargin: '120px' }
        );
        observer.observe(observeTarget);
      }

      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => {
          runtime.resizeSlot('services');
        });
        resizeObserver.observe(hostEl);
      }
    });

    return () => {
      cancelled = true;
      unsubLost();
      observer?.disconnect();
      resizeObserver?.disconnect();
      releaseSharedSkullRuntime('services');
    };
  }, [stageRef, useStaticFallback]);

  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden select-none bg-[#030304]"
      aria-hidden="true"
    >
      {/* Dramatic Blood-Red Backglow Cone */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            activePanel === 2
              ? 'radial-gradient(ellipse 68% 65% at 32% 52%, rgba(255, 42, 54, 0.36) 0%, rgba(196, 18, 28, 0.14) 48%, transparent 78%)'
              : 'radial-gradient(ellipse 64% 62% at 50% 52%, rgba(196, 18, 28, 0.34) 0%, rgba(92, 6, 11, 0.16) 50%, transparent 78%)',
        }}
      />

      {useStaticFallback ? (
        <div className="relative w-full h-full">
          <HeroSkullFallback />
        </div>
      ) : (
        <div ref={hostRef} className="relative w-full h-full z-10" />
      )}

      {/* Panel 2 (02 VOICE AI): Animated Crimson Audio Waveform Line when Jaw Opens */}
      <div
        className={`pointer-events-none absolute inset-x-8 bottom-7 z-20 flex items-center justify-center transition-all duration-500 ${
          activePanel === 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
        }`}
      >
        <div className="w-full max-w-[340px] px-4 py-2.5 rounded-full bg-[#060608]/90 border border-[#FF2A36]/55 shadow-[0_0_24px_rgba(255,42,54,0.38)] flex items-center justify-between gap-3">
          <span className="font-mono-label text-[9.5px] text-[#FF2A36] shrink-0">
            VOICE STREAM
          </span>
          <div className="flex items-center gap-[3px] h-5 flex-1 justify-center">
            {[0.4, 0.85, 0.55, 1, 0.65, 0.92, 0.45, 0.78, 0.95, 0.5, 0.82, 0.42].map(
              (scale, i) => (
                <span
                  key={i}
                  className="w-[3px] rounded-full bg-gradient-to-t from-[#6E0A10] via-[#C4121C] to-[#FF2A36] animate-pulse"
                  style={{
                    height: `${Math.round(scale * 18)}px`,
                    animationDelay: `${i * 75}ms`,
                    animationDuration: '0.85s',
                  }}
                />
              )
            )}
          </div>
          <span className="w-2 h-2 rounded-full bg-[#FF2A36] shadow-[0_0_8px_#FF2A36] shrink-0" />
        </div>
      </div>

      {/* Subtle scanline veil */}
      <div className="hero-skull-scanlines pointer-events-none absolute inset-0 opacity-45 z-10" />
    </div>
  );
}

export default ServicesSkullSlot;
