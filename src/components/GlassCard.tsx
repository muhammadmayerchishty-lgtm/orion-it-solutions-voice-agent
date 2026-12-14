import React, { useRef } from 'react';
import { getDeviceTier } from '../lib/deviceTier';
import { CardScratchMark, SplatterSideEdge } from './horror/HorrorTextures';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  noSplatter?: boolean;
}

/**
 * Horror-Obsidian Glass Card:
 * Ink-smoke black glass, crimson hairline border, red inner glow,
 * jagged crimson splatter side edge, subtle corner claw scratches,
 * and cursor-following blood spotlight (disabled on low tier).
 */
export function GlassCard({
  children,
  className = '',
  interactive = true,
  noSplatter = false,
  ...rest
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !cardRef.current || getDeviceTier() === 'low') return;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      el.style.setProperty('--mouse-x', `${x}px`);
      el.style.setProperty('--mouse-y', `${y}px`);
      el.style.setProperty('--spotlight-opacity', '1');
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (!interactive || !cardRef.current) return;
    cardRef.current.style.setProperty('--spotlight-opacity', '0');
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`orion-glass-card ${className}`}
      {...rest}
    >
      {!noSplatter && (
        <>
          <SplatterSideEdge className="absolute left-0 top-0 bottom-0 w-3.5 h-full opacity-75 z-[1]" />
          <CardScratchMark className="absolute top-1.5 right-1.5 w-11 h-11 opacity-65 z-[1]" />
        </>
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

