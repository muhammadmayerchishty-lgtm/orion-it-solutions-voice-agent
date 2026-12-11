import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { prefersReducedMotion } from '../lib/useHorrorReveal';

let pluginsRegistered = false;
function ensureGsapPlugins(): boolean {
  if (pluginsRegistered) return true;
  try {
    gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);
    pluginsRegistered = true;
    return true;
  } catch {
    return false;
  }
}

export interface ScrambleTextProps {
  text: string;
  as?: 'span' | 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'p';
  className?: string;
  trigger?: 'scroll' | 'mount' | 'hover' | 'manual';
  /** Increment or flip to re-trigger scramble when trigger="manual" */
  triggerKey?: string | number | boolean;
  /** Milliseconds per character when trigger="hover" (default 20ms) */
  hoverMsPerChar?: number;
  /** Delay before scramble runs on mount/scroll (seconds) */
  delay?: number;
  /** Optional class resolver per word index so bone/crimson color rules stay intact */
  wordClassName?: (word: string, index: number) => string;
  /** Optional aria-label override */
  ariaLabel?: string;
}

export function ScrambleText({
  text,
  as: Tag = 'span',
  className = '',
  trigger = 'scroll',
  triggerKey,
  hoverMsPerChar = 20,
  delay = 0,
  wordClassName,
  ariaLabel,
}: ScrambleTextProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const hasPlayedScrollRef = useRef(false);

  const words = useMemo(() => text.trim().split(/\s+/).filter(Boolean), [text]);

  const runScramble = useCallback(
    (perCharSec = 0.042, revealDelaySec = 0.2, staggerSec = 0.055) => {
      if (prefersReducedMotion()) return;
      if (!ensureGsapPlugins()) return;

      const spans = wordRefs.current.filter((el): el is HTMLSpanElement => Boolean(el));
      if (spans.length === 0) return;

      try {
        spans.forEach((span, idx) => {
          const targetWord = words[idx] ?? '';
          if (!targetWord) return;
          const settledClass = wordClassName ? wordClassName(targetWord, idx) : '';

          gsap.killTweensOf(span);
          gsap.to(span, {
            duration: Math.max(0.24, targetWord.length * perCharSec),
            delay: delay + idx * staggerSec,
            ease: 'none',
            scrambleText: {
              text: targetWord,
              chars: '01',
              tweenLength: false,
              revealDelay: revealDelaySec,
              oldClass: 'text-[#FF2A36]',
              newClass: settledClass,
            },
          });
        });
      } catch {
        // Leave original static words rendered cleanly on failure
      }
    },
    [delay, wordClassName, words]
  );

  // Trigger modes: mount, scroll (once at top 90%), manual
  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (trigger === 'hover') return;

    const root = rootRef.current;
    if (!root) return;

    if (trigger === 'mount') {
      runScramble(0.045, 0.2, 0.05);
      return;
    }

    if (trigger === 'manual') {
      if (triggerKey === false || triggerKey === undefined) return;
      runScramble(0.04, 0.16, 0.045);
      return;
    }

    // trigger === 'scroll' (once when 90% into view)
    hasPlayedScrollRef.current = false;
    if (!ensureGsapPlugins()) return;

    const fireOnce = () => {
      if (hasPlayedScrollRef.current) return;
      hasPlayedScrollRef.current = true;
      runScramble(0.042, 0.2, 0.055);
    };

    const rect = root.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    if (rect.top <= vh * 0.92 && rect.bottom > 0) {
      fireOnce();
      return;
    }

    let st: ScrollTrigger | null = null;
    try {
      st = ScrollTrigger.create({
        trigger: root,
        start: 'top 90%',
        once: true,
        onEnter: fireOnce,
      });
    } catch {
      fireOnce();
    }

    return () => {
      st?.kill();
    };
  }, [runScramble, trigger, triggerKey]);

  // Cleanup active tweens on unmount
  useEffect(() => {
    return () => {
      try {
        wordRefs.current.forEach((el) => {
          if (el) gsap.killTweensOf(el);
        });
      } catch {
        // ignore
      }
    };
  }, []);

  const handleMouseEnter = () => {
    if (trigger !== 'hover' || prefersReducedMotion()) return;
    const secPerChar = Math.max(0.012, hoverMsPerChar / 1000);
    runScramble(secPerChar, 0.05, 0.025);
  };

  return (
    <Tag
      ref={rootRef as React.RefObject<never>}
      className={className}
      aria-label={ariaLabel ?? text}
      onMouseEnter={trigger === 'hover' ? handleMouseEnter : undefined}
    >
      <span className="inline" aria-hidden="true">
        {words.map((word, idx) => {
          const customWordClass = wordClassName ? wordClassName(word, idx) : '';
          return (
            <React.Fragment key={`${idx}-${word}`}>
              <span
                ref={(el) => {
                  wordRefs.current[idx] = el;
                }}
                className={`inline-block whitespace-nowrap ${customWordClass}`}
                style={{
                  wordBreak: 'normal',
                  overflowWrap: 'normal',
                  hyphens: 'none',
                }}
              >
                {word}
              </span>
              {idx < words.length - 1 ? ' ' : null}
            </React.Fragment>
          );
        })}
      </span>
    </Tag>
  );
}

export default ScrambleText;
