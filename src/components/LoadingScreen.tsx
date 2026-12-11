import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { OrionLogoDraw } from './OrionLogo';
import { ScrambleText } from './ScrambleText';
import { prefersReducedMotion } from '../lib/useHorrorReveal';

const LOADER_SESSION_KEY = 'orion_intro_loader_seen_v1';
const TOTAL_SEGMENTS = 25;
const LOADER_DURATION_MS = 3000;

function readSessionSeen(): boolean {
  try {
    return window.sessionStorage.getItem(LOADER_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function writeSessionSeen(): void {
  try {
    window.sessionStorage.setItem(LOADER_SESSION_KEY, '1');
  } catch {
    // ignore private mode / blocked storage
  }
}

/**
 * First-visit-per-session loader (~3s):
 * - ORION wordmark & animated ring
 * - Counter 0% to 100%
 * - 25 skewed blood-red segments lighting up sequentially
 * - Binary ScrambleText line "Summoning ORION ..."
 * - SKIP button + immediate skip on repeat visits in same session
 */
export function LoadingScreen() {
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (prefersReducedMotion()) {
      writeSessionSeen();
      return false;
    }
    return !readSessionSeen();
  });
  const [progress, setProgress] = useState(0);

  const dismissLoader = useCallback(() => {
    writeSessionSeen();
    setProgress(100);
    setIsVisible(false);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(Math.round((elapsed / LOADER_DURATION_MS) * 100), 100);
      setProgress(pct);

      if (elapsed < LOADER_DURATION_MS) {
        rafId = requestAnimationFrame(step);
      } else {
        writeSessionSeen();
        window.setTimeout(() => {
          setIsVisible(false);
        }, 160);
      }
    };

    rafId = requestAnimationFrame(step);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismissLoader();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [dismissLoader, isVisible]);

  const litSegments = Math.round((progress / 100) * TOTAL_SEGMENTS);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="orion-loader"
          initial={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92, filter: 'blur(8px)' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] bg-[#030304] flex flex-col items-center justify-center px-6 select-none pointer-events-auto overflow-hidden"
          aria-label="Summoning ORION IT Solutions"
          role="status"
        >
          {/* Subtle CRT Scanlines */}
          <div className="hero-crt-scanlines pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />

          {/* Ambient crimson glow behind mark */}
          <div
            className="absolute w-80 h-80 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(196, 18, 28, 0.34) 0%, rgba(92, 6, 11, 0.16) 46%, transparent 74%)',
              filter: 'blur(26px)',
            }}
            aria-hidden="true"
          />

          {/* Top-right SKIP Button */}
          <button
            type="button"
            onClick={dismissLoader}
            className="absolute top-6 right-6 z-20 min-h-[44px] px-5 py-2 rounded-full bg-[#09090B] border border-[#C4121C]/55 hover:border-[#FF2A36] hover:bg-[#B3121B]/20 font-mono-label text-[11px] font-semibold text-[#F1EBDD] tracking-[0.18em] transition-colors cursor-pointer"
          >
            SKIP â†’
          </button>

          <div className="relative z-10 w-full max-w-[440px] flex flex-col items-center">
            <OrionLogoDraw size={112} />

            <div className="mt-6 text-center">
              <div className="font-display tracking-[0.22em] text-[#F1EBDD] text-[34px] sm:text-[42px] leading-none horror-title-glow">
                ORION
              </div>
              <div className="font-mono-label text-[10px] tracking-[0.3em] text-[#ABA59A] mt-1.5">
                IT SOLUTIONS
              </div>
            </div>

            {/* Progress Percentage + Status Line */}
            <div className="mt-8 w-full flex items-center justify-between font-mono-label text-[11px]">
              <ScrambleText
                trigger="mount"
                text="Summoning ORION ..."
                className="text-[#F1EBDD] tracking-[0.14em]"
              />
              <span className="text-[#FF2A36] font-bold tabular-nums text-[13px]">
                {progress}%
              </span>
            </div>

            {/* 25 Skewed Blood-Red Segments */}
            <div
              className="mt-3 w-full grid gap-1 p-1.5 rounded-lg bg-[#08080A] border border-[#C4121C]/40 shadow-[inset_0_0_20px_rgba(0,0,0,0.9)]"
              style={{ gridTemplateColumns: `repeat(${TOTAL_SEGMENTS}, minmax(0, 1fr))` }}
              aria-hidden="true"
            >
              {Array.from({ length: TOTAL_SEGMENTS }).map((_, idx) => {
                const isLit = idx < litSegments;
                return (
                  <div
                    key={idx}
                    className={`horror-slash-segment h-4 sm:h-5 rounded-[2px] transition-all duration-150 ${
                      isLit
                        ? 'bg-gradient-to-t from-[#6E0A10] via-[#C4121C] to-[#FF2A36] shadow-[0_0_10px_rgba(255,42,54,0.68)]'
                        : 'bg-[#151214]'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
