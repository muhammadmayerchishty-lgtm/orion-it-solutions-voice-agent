import React, { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/useHorrorReveal';
import { ScrambleText } from './ScrambleText';

interface SectionHeadingProps {
  eyebrow?: string;
  firstLine: string;
  secondLine: string;
  subtitle?: string;
  align?: 'left' | 'center';
  accentColor?: 'blue' | 'gold' | 'ai';
  as?: 'h1' | 'h2';
}

/**
 * Display Headline Pattern with fluid clamp() typography:
 * - Reveals word-by-word (inline-block spans with preserved spaces, staggered 80ms, 0.9s, once-only)
 * - Subtle crimson opacity flicker on heading wrapper (disabled on touch & reduced motion)
 */
export function SectionHeading({
  eyebrow,
  firstLine,
  secondLine,
  subtitle,
  align = 'left',
  accentColor = 'blue',
  as: HeadingTag = 'h2',
}: SectionHeadingProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < (window.innerHeight || 900) * 0.94 && rect.bottom > 0) {
      const rafId = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -28px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const cleanSecondLine = secondLine.endsWith('.')
    ? secondLine.slice(0, -1)
    : secondLine;
  const hasTrailingPeriod = secondLine.endsWith('.');

  const firstWords = firstLine.trim().split(/\s+/).filter(Boolean);
  const secondWords = cleanSecondLine.trim().split(/\s+/).filter(Boolean);

  const dotColorClass =
    accentColor === 'gold'
      ? 'text-[#FF2A36]'
      : accentColor === 'ai'
      ? 'text-[#FF2A36]'
      : 'text-[#FF2A36]';

  const eyebrowDotColor =
    accentColor === 'gold'
      ? 'bg-[#FF2A36] shadow-[0_0_12px_#FF2A36]'
      : accentColor === 'ai'
      ? 'bg-[#FF2A36] shadow-[0_0_12px_#FF2A36]'
      : 'bg-[#C4121C] shadow-[0_0_12px_#C4121C]';

  return (
    <div
      ref={wrapperRef}
      className={align === 'center' ? 'text-center mx-auto max-w-4xl' : 'text-left max-w-4xl'}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 mb-4 sm:mb-5 ${
            align === 'center' ? 'justify-center' : 'justify-start'
          } horror-reveal-word ${revealed ? 'is-revealed' : ''}`}
          style={{ '--word-index': 0 } as React.CSSProperties}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${eyebrowDotColor}`} aria-hidden="true" />
          <ScrambleText
            text={eyebrow}
            trigger="scroll"
            className="font-mono-label text-[11px] md:text-[12px] text-[#ABA59A] font-medium"
          />
        </div>
      )}

      <HeadingTag
        className="font-display uppercase tracking-[-0.015em] leading-[1.02] horror-heading-flicker horror-distressed-title"
        style={{
          textWrap: 'balance',
          fontSize:
            HeadingTag === 'h1'
              ? 'clamp(2.15rem, 4.9vw + 0.65rem, 4.8rem)'
              : 'clamp(1.9rem, 3.8vw + 0.55rem, 3.9rem)',
        }}
        aria-label={`${firstLine} ${secondLine}`}
      >
        <span className="block text-[#F1EBDD] horror-title-glow" aria-hidden="true">
          {firstWords.map((word, idx) => (
            <React.Fragment key={`first-${idx}-${word}`}>
              <span
                className={`horror-reveal-word ${revealed ? 'is-revealed' : ''}`}
                data-word={word}
                style={{ '--word-index': idx + 1 } as React.CSSProperties}
              >
                {word}
              </span>
              {idx < firstWords.length - 1 ? ' ' : null}
            </React.Fragment>
          ))}
        </span>

        <span className="block mt-1 pr-2 text-[#FF2A36] horror-title-glow" aria-hidden="true">
          {secondWords.map((word, idx) => {
            const isLast = idx === secondWords.length - 1;
            const useBoneAccent = secondWords.length > 2 && idx === 0;
            return (
              <React.Fragment key={`second-${idx}-${word}`}>
                <span
                  className={`horror-reveal-word ${
                    useBoneAccent ? 'text-[#F1EBDD]' : 'text-[#FF2A36]'
                  } ${revealed ? 'is-revealed' : ''}`}
                  style={
                    { '--word-index': firstWords.length + idx + 1 } as React.CSSProperties
                  }
                >
                  {word}
                  {isLast && hasTrailingPeriod ? (
                    <span className={dotColorClass}>.</span>
                  ) : null}
                </span>
                {!isLast ? ' ' : null}
              </React.Fragment>
            );
          })}
        </span>
      </HeadingTag>

      {subtitle && (
        <p
          className={`mt-5 sm:mt-6 font-body leading-[1.65] text-[#ABA59A] max-w-2xl ${
            align === 'center' ? 'mx-auto' : ''
          } horror-reveal-word block ${revealed ? 'is-revealed' : ''}`}
          style={
            {
              fontSize: 'clamp(0.95rem, 0.5vw + 0.85rem, 1.125rem)',
              '--word-index': firstWords.length + secondWords.length + 1,
            } as React.CSSProperties
          }
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
