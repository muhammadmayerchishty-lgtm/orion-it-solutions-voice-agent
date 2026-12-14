import { useEffect, useRef, useState } from 'react';
import { useDeviceTier } from '../lib/deviceTier';
import { prefersReducedMotion } from '../lib/useHorrorReveal';

type CursorMode = 'default' | 'scroll' | 'drag';

/**
 * Custom Cursor Bubble (Desktop fine pointer only):
 * - Keeps native OS cursor 100% visible
 * - Trails smoothly with lerp 0.15 as a compact red-bordered pill
 * - Displays "SCROLL" over the hero ([data-cursor-mode="scroll"])
 *   and "DRAG" over the 3D project carousel ([data-cursor-mode="drag"])
 */
export function CustomCursor() {
  const pillRef = useRef<HTMLDivElement>(null);
  const tier = useDeviceTier();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  useEffect(() => {
    const isFinePointer =
      typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;
    const isReduced = prefersReducedMotion();

    if (!isFinePointer || isReduced || tier === 'low') {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pill = { x: mouse.x, y: mouse.y };
    let currentMode: CursorMode = 'default';
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      const target = e.target as HTMLElement | null;
      const modeEl = target?.closest<HTMLElement>('[data-cursor-mode]');
      const attrMode = modeEl?.dataset.cursorMode;
      const nextMode: CursorMode =
        attrMode === 'drag' ? 'drag' : attrMode === 'scroll' ? 'scroll' : 'default';

      if (nextMode !== currentMode) {
        currentMode = nextMode;
        setMode(nextMode);
      }
    };

    const tick = () => {
      pill.x += (mouse.x - pill.x) * 0.15;
      pill.y += (mouse.y - pill.y) * 0.15;

      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${pill.x + 16}px, ${pill.y + 16}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [tier]);

  if (!enabled) return null;

  const isPillVisible = mode === 'drag' || mode === 'scroll';

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[36] overflow-hidden"
      aria-hidden="true"
    >
      <div
        ref={pillRef}
        className="fixed top-0 left-0 will-change-transform"
      >
        <div
          className={`px-3 py-1 rounded-full border border-[#FF2A36]/80 bg-[#050506]/90 backdrop-blur-md shadow-[0_0_20px_rgba(196,18,28,0.48)] font-mono-label text-[10px] font-semibold tracking-[0.18em] text-[#F1EBDD] transition-all duration-200 ${
            isPillVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
          }`}
        >
          {mode === 'drag' ? 'DRAG' : 'SCROLL'}
        </div>
      </div>
    </div>
  );
}
