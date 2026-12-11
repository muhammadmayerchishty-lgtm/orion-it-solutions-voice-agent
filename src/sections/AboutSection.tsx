import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles, Zap, Compass, Layers, Users } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { SafeImage } from '../components/SafeImage';
import { getDeviceTier } from '../lib/deviceTier';
import { useHorrorReveal } from '../lib/useHorrorReveal';
import { CardScratchMark, SplatterSideEdge } from '../components/horror/HorrorTextures';

interface TiltBentoCardProps {
  children: React.ReactNode;
  className?: string;
  highlightBorder?: boolean;
}

function TiltBentoCard({
  children,
  className = '',
  highlightBorder = false,
}: TiltBentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const tier = getDeviceTier();
    if (tier === 'low' || !cardRef.current) return;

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

      // Cursor-following radial glow coordinates
      el.style.setProperty('--mouse-x', `${x}px`);
      el.style.setProperty('--mouse-y', `${y}px`);
      el.style.setProperty('--spotlight-opacity', '1');

      // Subtle 3D tilt perspective transform
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReducedMotion) {
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -4.5;
        const rotateY = ((x - centerX) / centerX) * 4.5;
        el.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`;
      }
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--spotlight-opacity', '0');
    el.style.transform = '';
  };

  return (
    <div
      ref={cardRef}
      data-reveal
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transition:
          'opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.32s ease',
      }}
      className={`orion-about-card orion-glass-card ${
        highlightBorder
          ? 'border-[#B3121B]/55 shadow-[0_0_45px_rgba(179,18,27,0.22),inset_0_0_24px_rgba(179,18,27,0.12)]'
          : ''
      } ${className}`}
    >
      {highlightBorder && (
        <div
          className="absolute inset-0 rounded-[20px] pointer-events-none opacity-75"
          style={{
            background:
              'linear-gradient(135deg, rgba(196,18,28,0.18) 0%, rgba(92,6,11,0.12) 55%, rgba(255,42,54,0.08) 100%)',
          }}
          aria-hidden="true"
        />
      )}
      <SplatterSideEdge className="absolute left-0 top-0 bottom-0 w-3.5 h-full opacity-75 z-[1]" />
      <CardScratchMark className="absolute top-1.5 right-1.5 w-11 h-11 opacity-65 z-[1]" />
      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </div>
  );
}

interface PillarCounterProps {
  target: number;
  suffix: string;
  label: string;
  accent?: 'blue' | 'gold' | 'green';
}

function PillarCounter({ target, suffix, label, accent = 'blue' }: PillarCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    let start: number | null = null;
    const duration = 1700;
    let rafId: number;

    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  const suffixClass =
    accent === 'gold'
      ? 'text-[#E02530]'
      : accent === 'green'
      ? 'text-[#E02530]'
      : 'text-signature-gradient';

  return (
    <div
      ref={ref}
      className="p-4 sm:p-5 rounded-2xl bg-[#141417]/90 border border-[rgba(255,255,255,0.08)] flex flex-col justify-between"
    >
      <div className="font-display text-[30px] sm:text-[36px] text-[#ECE6D8] tracking-tight tabular-nums leading-none">
        {value}
        <span className={suffixClass}>{suffix}</span>
      </div>
      <span className="font-mono-label text-[10px] sm:text-[11px] text-[#A8A398] mt-2.5 leading-snug">
        {label}
      </span>
    </div>
  );
}

/**
 * Animated SVG of the three Orion belt stars lighting up in sequence
 * when scrolled into view.
 */
function OrionBeltSvg() {
  const svgRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(svgRef, { once: false, margin: '-50px' });

  return (
    <div
      ref={svgRef}
      className="mt-6 p-5 rounded-2xl bg-[#050506]/85 border border-[rgba(255,255,255,0.08)] flex items-center justify-between gap-4"
    >
      <div className="flex flex-col">
        <span className="font-mono-label text-[10px] text-[#A8A398]">
          CONSTELLATION ALIGNMENT
        </span>
        <span className="font-mono-label text-[11px] text-[#ECE6D8] mt-1">
          ALNITAK Â· ALNILAM Â· MINTAKA
        </span>
      </div>

      <svg
        width="168"
        height="68"
        viewBox="0 0 168 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 overflow-visible"
        aria-label="Three Orion belt stars lighting up in sequence"
      >
        <defs>
          <linearGradient id="beltConnectGrad" x1="26" y1="52" x2="142" y2="16" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B3121B" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#ECE6D8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#B3121B" stopOpacity="0.6" />
          </linearGradient>
          <radialGradient id="beltBlueGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#B3121B" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#B3121B" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="beltGoldGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E02530" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#E02530" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Connecting diagonal line */}
        <motion.line
          x1="26"
          y1="52"
          x2="142"
          y2="16"
          stroke="url(#beltConnectGrad)"
          strokeWidth="1.75"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Star 1: Left Blood Red */}
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: '26px 52px' }}
        >
          <circle cx="26" cy="52" r="16" fill="url(#beltBlueGlow)" />
          <circle cx="26" cy="52" r="5.5" fill="#B3121B" />
          <circle cx="26" cy="52" r="2.2" fill="#ECE6D8" />
        </motion.g>

        {/* Star 2: Center Bright Crimson */}
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.55, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: '84px 34px' }}
        >
          <circle cx="84" cy="34" r="22" fill="url(#beltGoldGlow)" />
          <circle cx="84" cy="34" r="7" fill="#E02530" />
          <circle cx="84" cy="34" r="2.8" fill="#ECE6D8" />
        </motion.g>

        {/* Star 3: Right Blood Red */}
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: '142px 16px' }}
        >
          <circle cx="142" cy="16" r="16" fill="url(#beltBlueGlow)" />
          <circle cx="142" cy="16" r="5.5" fill="#B3121B" />
          <circle cx="142" cy="16" r="2.2" fill="#ECE6D8" />
        </motion.g>
      </svg>
    </div>
  );
}

const CLIENT_SECTORS = [
  'Architecture Firms',
  'Interior Designers',
  'Restaurants & Cafes',
  'Skincare & Lifestyle Brands',
  'Clinics & Centers',
  'Startups',
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useHorrorReveal(sectionRef);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="horror-section-spotlight relative z-10 py-[120px] md:py-[140px]"
    >
      {/* Matching Deep Crimson Scanline Transition Surface from Hero Eye Dive */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] hero-crt-scanlines opacity-55 z-0"
        style={{
          backgroundImage:
            'linear-gradient(180deg, rgba(136, 10, 18, 0.52) 0%, rgba(92, 6, 11, 0.24) 48%, transparent 100%)',
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Section Headline */}
        <div className="mb-14 md:mb-16">
          <SectionHeading
            eyebrow="01 / THE COMPANY"
            firstLine="DESIGN THAT FEELS"
            secondLine="LIKE THE FUTURE."
          />
        </div>

        {/* 2-Column Bento Grid on Desktop, 1 Column on Mobile */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8"
        >
          {/* 1. Card "WHO WE ARE" */}
          <TiltBentoCard className="p-8 md:p-10">
            <div>
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-11 h-11 rounded-2xl bg-[#B3121B]/18 border border-[#B3121B]/45 flex items-center justify-center text-[#E02530] shadow-[0_0_20px_rgba(179,18,27,0.28)] shrink-0">
                  <Sparkles className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-mono-label text-[12px] font-semibold text-[#ECE6D8]">
                  WHO WE ARE
                </span>
              </div>

              <p className="font-body text-[16px] md:text-[17px] leading-[1.7] text-[#A8A398]">
                ORION IT SOLUTIONS is a independent digital solutions brand delivering premium
                digital experiences for businesses across Pakistan and worldwide. We combine modern web design, brand identity and AI
                automation to help brands stand out online.
              </p>
            </div>

            {/* Mono-styled quote box */}
            <div className="mt-7 p-5 rounded-2xl bg-[#050506]/85 border border-[#B3121B]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <p className="font-mono-label text-[11px] sm:text-[12px] leading-[1.65] text-[#ECE6D8]">
                &ldquo;Every brand has a star inside it. We design the sky around it.&rdquo;
              </p>
            </div>
          </TiltBentoCard>

          {/* 2. Card "OUR MISSION" */}
          <TiltBentoCard className="p-8 md:p-10">
            <div>
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-11 h-11 rounded-2xl bg-[#B3121B]/18 border border-[#B3121B]/45 flex items-center justify-center text-[#E02530] shadow-[0_0_20px_rgba(179,18,27,0.28)] shrink-0">
                  <Zap className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-mono-label text-[12px] font-semibold text-[#ECE6D8]">
                  OUR MISSION
                </span>
              </div>

              <p className="font-body text-[16px] md:text-[17px] leading-[1.7] text-[#A8A398]">
                To help businesses shine by marrying Apple-level design aesthetics with autonomous
                AI systems.
              </p>
            </div>

            {/* Two mini cards inside */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 sm:p-5 rounded-2xl bg-[#141417]/90 border border-[rgba(255,255,255,0.08)]">
                <div className="font-mono-label text-[10px] text-[#E02530] mb-1.5">
                  AESTHETIC FOCUS
                </div>
                <div className="font-body font-semibold text-[15px] text-[#ECE6D8]">
                  Apple &amp; Linear Luxury
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-[#141417]/90 border border-[#B3121B]/35">
                <div className="font-mono-label text-[10px] text-[#E02530] mb-1.5">
                  AI OBJECTIVE
                </div>
                <div className="font-body font-semibold text-[15px] text-[#ECE6D8]">
                  Zero-Touch Enquiry Handling
                </div>
              </div>
            </div>
          </TiltBentoCard>

          {/* 3. Card "WHY ORION?" */}
          <TiltBentoCard className="p-8 md:p-10">
            <div>
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-11 h-11 rounded-2xl bg-[#B3121B]/18 border border-[#B3121B]/45 flex items-center justify-center text-[#E02530] shadow-[0_0_20px_rgba(179,18,27,0.28)] shrink-0">
                  <Compass className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-mono-label text-[12px] font-semibold text-[#ECE6D8]">
                  WHY ORION?
                </span>
              </div>

              <p className="font-body text-[16px] md:text-[17px] leading-[1.7] text-[#A8A398]">
                Orion is the constellation everyone can find in the night sky. Three belt stars in
                a line, simple, unmistakable, guiding. That is how we design: clear, confident,
                memorable.
              </p>
            </div>

            {/* 3D Monolith Preview Frame */}
            <div className="mt-5 rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.08)] bg-[#050506] relative aspect-[16/9] group/monolith">
              <SafeImage
                src="/images/orion-constellation-monolith.webp"
                fallbackSrc="/images/orion-constellation-monolith.png"
                alt="ORION 3D Constellation Sculptural Monolith in Gallery Space"
                width={640}
                height={360}
                placeholderGradient="linear-gradient(135deg, #0D0D0F 0%, #141417 50%, #3B080D 100%)"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/monolith:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-transparent to-transparent opacity-65 pointer-events-none" />
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-mono-label text-[#A8A398]">
                <span className="text-[#E02530]">THE ORION ETHOS</span>
                <span>3D MONOLITH</span>
              </div>
            </div>

            <OrionBeltSvg />
          </TiltBentoCard>

          {/* 4. Card "CORE PILLARS" */}
          <TiltBentoCard highlightBorder className="p-8 md:p-10">
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#E02530]/25 to-[#6E0A10]/35 border border-[#B3121B]/50 flex items-center justify-center text-[#ECE6D8] shrink-0">
                    <Layers className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono-label text-[12px] font-semibold text-[#ECE6D8]">
                    CORE PILLARS
                  </span>
                </div>
                <span className="font-mono-label text-[10px] text-[#E02530]">
                  STUDIO BENCHMARKS
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <PillarCounter
                target={5}
                suffix="+"
                label="YEARS DESIGN MASTERY"
                accent="blue"
              />
              <PillarCounter
                target={50}
                suffix="+"
                label="PROJECTS DELIVERED"
                accent="blue"
              />
              <PillarCounter
                target={100}
                suffix="%"
                label="CLIENT SATISFACTION"
                accent="gold"
              />
              <PillarCounter
                target={24}
                suffix="/7"
                label="AI ENQUIRY HANDLING"
                accent="green"
              />
            </div>
          </TiltBentoCard>

          {/* 5. Wide Card "WHO WE WORK WITH" */}
          <TiltBentoCard className="lg:col-span-2 p-8 md:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-center gap-3.5 shrink-0">
                <div className="w-11 h-11 rounded-2xl bg-[#B3121B]/18 border border-[#B3121B]/45 flex items-center justify-center text-[#E02530] shadow-[0_0_20px_rgba(179,18,27,0.28)] shrink-0">
                  <Users className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-mono-label text-[12px] font-semibold text-[#ECE6D8] block">
                    WHO WE WORK WITH
                  </span>
                  <span className="font-body text-[14px] text-[#A8A398] mt-0.5 block">
                    Specialized digital partnerships tailored for design-forward industries
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                {CLIENT_SECTORS.map((sector, idx) => {
                  const isPrimaryFocus = idx < 2;
                  return (
                    <span
                      key={sector}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-body text-[13px] sm:text-[14px] font-medium transition-colors ${
                        isPrimaryFocus
                          ? 'bg-gradient-to-r from-[#B3121B]/28 to-[#6E0A10]/32 border border-[#E02530]/55 text-[#ECE6D8] shadow-[0_0_20px_rgba(179,18,27,0.22)]'
                          : 'bg-[#141417] border border-[rgba(255,255,255,0.08)] text-[#ECE6D8] hover:border-[#B3121B]/55'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isPrimaryFocus ? 'bg-[#E02530]' : 'bg-[#B3121B]'
                        }`}
                        aria-hidden="true"
                      />
                      {sector}
                    </span>
                  );
                })}
              </div>
            </div>
          </TiltBentoCard>
        </div>
      </div>
    </section>
  );
}
