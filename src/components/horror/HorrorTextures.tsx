import { useEffect, useRef } from 'react';
﻿import { SvgPropBoundary } from './SvgPropBoundary';

/**
 * Hidden global SVG filter providing subtle distressed / rough-edged outlines
 * for display headlines via CSS `.horror-distressed-title`.
 * Scale is intentionally small (1.5) so text stays crisp and AA-readable.
 */
export function GlobalHorrorDistressFilter() {
  return (
    <SvgPropBoundary>
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        className="pointer-events-none fixed -top-[9999px] -left-[9999px]"
      >
        <defs>
          <filter
            id="orion-horror-distress"
            x="-4%"
            y="-6%"
            width="108%"
            height="112%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.045 0.09"
              numOctaves="2"
              seed="7"
              result="distressNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="distressNoise"
              scale="1.45"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
    </SvgPropBoundary>
  );
}

/**
 * Ghostly clawed hands reaching inward from hero corners at low opacity.
 */
export function HeroClawHands() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (host.current) host.current.dataset.active = String(entry.isIntersecting);
    });
    if (host.current) observer.observe(host.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={host} className="spectral-hands" aria-hidden="true">
    <img className="spectral-hand spectral-hand-left" src="/images/spectral-hand.webp" alt="" loading="lazy" decoding="async" onError={e => { e.currentTarget.hidden = true; }} />
    <img className="spectral-hand spectral-hand-right" src="/images/spectral-hand.webp" alt="" loading="lazy" decoding="async" onError={e => { e.currentTarget.hidden = true; }} />
  </div>;
}

/**
 * Subtle handprint mark anchored in corner of hero or showcase panel.
 */
export function InkHandprintMark({ className = '' }: { className?: string }) {
  return (
    <SvgPropBoundary>
      <svg
        viewBox="0 0 180 220"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <g fill="#C4121C" fillOpacity="0.16">
          {/* Palm smear */}
          <path d="M56,118 C48,142 54,178 86,188 C118,196 134,166 130,134 C126,108 106,96 84,98 C66,100 60,108 56,118 Z" />
          {/* Smudged wrist drag */}
          <path d="M74,182 L68,214 C84,218 102,216 112,212 L106,184 Z" opacity="0.6" />
          {/* Five splayed fingers */}
          <path d="M48,128 C34,116 20,104 16,92 C24,90 38,100 54,116 Z" />
          <path d="M62,98 C54,72 48,46 50,24 C58,24 66,52 72,94 Z" />
          <path d="M84,92 C82,60 82,30 88,8 C96,10 98,42 96,92 Z" />
          <path d="M106,96 C112,68 120,40 128,20 C136,24 128,54 118,98 Z" />
          <path d="M124,112 C136,90 150,70 162,56 C168,62 154,88 134,120 Z" />
          {/* Splatter flecks */}
          <circle cx="42" cy="40" r="2.2" opacity="0.7" />
          <circle cx="144" cy="44" r="1.8" opacity="0.65" />
          <circle cx="24" cy="142" r="2.5" opacity="0.55" />
          <circle cx="152" cy="148" r="2" opacity="0.55" />
        </g>
      </svg>
    </SvgPropBoundary>
  );
}

/**
 * Claw-scratch marks tucked in card corners (lightweight inline SVG).
 */
export function CardScratchMark({ className = '' }: { className?: string }) {
  return (
    <SvgPropBoundary>
      <svg
        viewBox="0 0 88 88"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <g fill="none" strokeLinecap="round">
          <path d="M14,68 C32,48 48,30 74,10" stroke="#C4121C" strokeOpacity="0.48" strokeWidth="2.2" />
          <path d="M26,76 C44,54 62,36 82,18" stroke="#FF2A36" strokeOpacity="0.42" strokeWidth="1.7" />
          <path d="M40,80 C56,62 68,46 84,32" stroke="#5C060B" strokeOpacity="0.65" strokeWidth="1.4" />
        </g>
      </svg>
    </SvgPropBoundary>
  );
}

/**
 * Crimson splatter vertical edge inspired by horror presentation deck blocks.
 */
export function SplatterSideEdge({ className = '' }: { className?: string }) {
  return (
    <SvgPropBoundary>
      <svg
        viewBox="0 0 28 240"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <path
          d="M0,0 L12,0 C16,18 6,34 14,52 C20,66 6,84 11,106 C15,126 24,136 10,154 C3,164 16,184 9,204 C5,216 14,228 11,240 L0,240 Z"
          fill="#C4121C"
          fillOpacity="0.72"
        />
        <circle cx="20" cy="44" r="2.2" fill="#FF2A36" fillOpacity="0.7" />
        <circle cx="22" cy="142" r="2.6" fill="#C4121C" fillOpacity="0.75" />
        <circle cx="17" cy="196" r="1.8" fill="#FF2A36" fillOpacity="0.6" />
      </svg>
    </SvgPropBoundary>
  );
}
