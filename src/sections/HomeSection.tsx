import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, ChevronDown, ArrowUpRight } from 'lucide-react';

import { GlassCard } from '../components/GlassCard';
import { PillButton } from '../components/PillButton';
import { SafeImage } from '../components/SafeImage';
import { ScrambleText } from '../components/ScrambleText';
import { CredentialsMarquee } from '../components/CredentialsMarquee';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { useSmoothScroll } from '../components/SmoothScrollProvider';
import { HeroClawHands, InkHandprintMark } from '../components/horror/HorrorTextures';
import { HeroSkullFallback } from '../three/HeroSkullFallback';
import { setHeroDiveProgress } from '../three/sharedSkullRuntime';
import { detectCoarseTouch, prefersReducedMotion } from '../lib/useHorrorReveal';

const HeroSkullBackdrop = lazy(() => import('../three/HeroSkullBackdrop'));

try {
  gsap.registerPlugin(ScrollTrigger);
} catch {
  // ignore SSR / duplicate registration
}

const ORION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const WHATSAPP_ENQUIRY_URL =
  'https://wa.me/923164338095?text=Hello%20ORION%20IT%20SOLUTIONS%2C%20I%20would%20like%20to%20discuss%20a%20project';

const MARQUEE_ITEMS = [
  'WEB DESIGN',
  'UI/UX',
  'BRAND IDENTITY',
  'AI AUTOMATION',
  'AI VOICE AGENTS',
  'BUSINESS WEBSITES',
];

interface CounterStatProps {
  target: number;
  suffix: string;
  label: string;
}

function AnimatedCounter({ target, suffix, label }: CounterStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    if (prefersReducedMotion()) {
      setCount(target);
      return;
    }

    let startTime: number | null = null;
    const duration = 1800;
    let rafId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  return (
    <div ref={ref} className="flex flex-col">
      <div className="font-display text-[30px] sm:text-[36px] md:text-[40px] text-[#F1EBDD] tracking-tight tabular-nums leading-none horror-title-glow">
        {count}
        <span className="text-[#FF2A36]">{suffix}</span>
      </div>
      <span className="font-mono-label text-[10px] sm:text-[11px] text-[#ABA59A] mt-2">
        {label}
      </span>
    </div>
  );
}

export function HomeSection({ walkthrough = false }: { walkthrough?: boolean }) {
  const { scrollTo } = useSmoothScroll();
  const heroRef = useRef<HTMLElement>(null);
  const diveWrapperRef = useRef<HTMLDivElement>(null);
  const headlineLine1Ref = useRef<HTMLDivElement>(null);
  const headlineLine2Ref = useRef<HTMLDivElement>(null);
  const heroBodyRef = useRef<HTMLDivElement>(null);
  const heroRightRef = useRef<HTMLDivElement>(null);
  const glitchOverlayRef = useRef<HTMLDivElement>(null);
  const redFloodRef = useRef<HTMLDivElement>(null);

  const burstTimeoutRef = useRef<number | null>(null);
  const [burstActive, setBurstActive] = useState(false);

  const [enableDesktopDive, setEnableDesktopDive] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return (
      !walkthrough && !prefersReducedMotion() &&
      !detectCoarseTouch() &&
      window.innerWidth >= 992
    );
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const checkDiveSupport = () => {
      setEnableDesktopDive(
        !walkthrough && !prefersReducedMotion() &&
          !detectCoarseTouch() &&
          window.innerWidth >= 992
      );
    };
    window.addEventListener('resize', checkDiveSupport, { passive: true });
    return () => window.removeEventListener('resize', checkDiveSupport);
  }, []);

  // GSAP ScrollTrigger scrubbed Hero Eye Dive on desktop
  useEffect(() => {
    if (!enableDesktopDive) {
      setHeroDiveProgress(0);
      return;
    }

    const wrapperEl = diveWrapperRef.current;
    if (!wrapperEl) return;

    let ctx: gsap.Context | null = null;
    try {
      ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: wrapperEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            setHeroDiveProgress(p);

            // Split headline lines apart (line 1 left, line 2 right) and fade
            const splitPhase = Math.min(p / 0.68, 1);
            if (headlineLine1Ref.current) {
              headlineLine1Ref.current.style.transform = `translate3d(${(-splitPhase * 22).toFixed(2)}vw, 0, 0)`;
              headlineLine1Ref.current.style.opacity = String(Math.max(0, 1 - splitPhase * 1.15));
            }
            if (headlineLine2Ref.current) {
              headlineLine2Ref.current.style.transform = `translate3d(${(splitPhase * 22).toFixed(2)}vw, 0, 0)`;
              headlineLine2Ref.current.style.opacity = String(Math.max(0, 1 - splitPhase * 1.15));
            }

            // Fade supporting content early so dive focuses cleanly on the skull's red eye
            const bodyOpacity = String(Math.max(0, 1 - Math.min(p / 0.42, 1)));
            if (heroBodyRef.current) {
              heroBodyRef.current.style.opacity = bodyOpacity;
            }
            if (heroRightRef.current) {
              heroRightRef.current.style.opacity = bodyOpacity;
            }

            // Red horizontal glitch streaks flash between 28% and 88%
            if (glitchOverlayRef.current) {
              const glitchActive = p > 0.26 && p < 0.9;
              const pulse = Math.abs(Math.sin(p * 34)) * (glitchActive ? 0.75 : 0);
              glitchOverlayRef.current.style.opacity = pulse.toFixed(3);
              glitchOverlayRef.current.style.transform = `translate3d(${(Math.sin(p * 52) * 14).toFixed(1)}px, 0, 0)`;
            }

            // Deep crimson scanline flood between 52% and 96%
            if (redFloodRef.current) {
              const flood = Math.max(0, Math.min((p - 0.5) / 0.44, 1));
              redFloodRef.current.style.opacity = (flood * 0.92).toFixed(3);
            }
          },
        });
      }, wrapperEl);
    } catch {
      setHeroDiveProgress(0);
    }

    return () => {
      ctx?.revert();
      setHeroDiveProgress(0);
      if (headlineLine1Ref.current) {
        headlineLine1Ref.current.style.transform = '';
        headlineLine1Ref.current.style.opacity = '';
      }
      if (headlineLine2Ref.current) {
        headlineLine2Ref.current.style.transform = '';
        headlineLine2Ref.current.style.opacity = '';
      }
      if (heroBodyRef.current) heroBodyRef.current.style.opacity = '';
      if (heroRightRef.current) heroRightRef.current.style.opacity = '';
      if (glitchOverlayRef.current) glitchOverlayRef.current.style.opacity = '0';
      if (redFloodRef.current) redFloodRef.current.style.opacity = '0';
    };
  }, [enableDesktopDive]);

  useEffect(() => {
    return () => {
      if (burstTimeoutRef.current) {
        window.clearTimeout(burstTimeoutRef.current);
      }
    };
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLElement>, target: string) => {
    e.preventDefault();
    scrollTo(target, -20);
  };

  const handleOrionAiBurst = () => {
    setBurstActive(true);
    if (burstTimeoutRef.current) {
      window.clearTimeout(burstTimeoutRef.current);
    }
    burstTimeoutRef.current = window.setTimeout(() => {
      setBurstActive(false);
      const anchor = document.createElement('a');
      anchor.href = WHATSAPP_ENQUIRY_URL;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    }, 900);
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className={`horror-section-spotlight relative z-10 overflow-x-clip ${walkthrough ? 'haunted-home-content' : ''}`}
    >
      {/* Sticky Hero Dive Stage (~200vh scroll on desktop; standard height on mobile/reduced-motion) */}
      <div
        ref={diveWrapperRef}
        data-cursor-mode="scroll"
        className={`relative ${enableDesktopDive ? 'min-h-[200vh]' : 'min-h-screen'}`}
      >
        <div
          className={`${
            enableDesktopDive ? 'sticky top-0 h-screen' : 'min-h-screen'
          } flex flex-col justify-between pt-[92px] sm:pt-[112px] lg:pt-[108px] pb-5 overflow-hidden`}
        >
          {/* Rising Shared 3D Skull Stage (Plain Three.js, lazy-loaded, wrapped in ErrorBoundary) */}
          {!walkthrough && <ErrorBoundary fallback={<HeroSkullFallback />}>
            <Suspense fallback={<HeroSkullFallback />}>
              <HeroSkullBackdrop heroRef={diveWrapperRef} />
            </Suspense>
          </ErrorBoundary>}

          {/* Ghostly Clawed Hands & Crimson Handprint */}
          <HeroClawHands />
          <InkHandprintMark className="pointer-events-none absolute right-[5%] top-[14%] w-[140px] sm:w-[190px] opacity-25 rotate-[14deg] z-[2]" />

          {/* Dark Scrim Behind Headline & Copy So Text Never Fights Skull Highlights */}
          <div
            className="pointer-events-none absolute inset-0 z-[1] md:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(3, 3, 4, 0.88) 0%, rgba(3, 3, 4, 0.62) 48%, rgba(3, 3, 4, 0.84) 100%)',
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 z-[1] hidden md:block"
            style={{
              background:
                'linear-gradient(90deg, rgba(3, 3, 4, 0.96) 0%, rgba(3, 3, 4, 0.84) 38%, rgba(3, 3, 4, 0.38) 62%, transparent 86%)',
            }}
            aria-hidden="true"
          />

          {/* Main Hero Grid */}
          <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10 flex-1 flex items-center">
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* LEFT COLUMN */}
              <div className="lg:col-span-7 flex flex-col items-start">
                {/* Availability Glass Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: ORION_EASE }}
                  className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#09090B]/95 border border-[#B3121B]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_8px_24px_rgba(0,0,0,0.7)] mb-4 sm:mb-5"
                >
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22C55E] shadow-[0_0_8px_#22C55E]" />
                  </span>
                  <Sparkles className="w-3.5 h-3.5 text-[#E02530] shrink-0" aria-hidden="true" />
                  <span className="font-mono-label text-[10px] sm:text-[11px] text-[#ECE6D8] tracking-[0.12em]">
                    AVAILABLE FOR FREELANCE &amp; REMOTE PROJECTS
                  </span>
                </motion.div>

                {/* Semantic Primary H1 matching SEO specification */}
                <h1 className="sr-only">
                  ORION IT Solutions - AI Voice Agents &amp; 3D Web Development
                </h1>

                {/* Giant Hero Headline with Binary ScrambleText & Split-Apart Scrub */}
                <div
                  role="heading"
                  aria-level={2}
                  className="haunted-hero-heading font-display uppercase tracking-[-0.015em] leading-[1.02] whitespace-normal horror-heading-flicker"
                  style={{
                    fontSize: 'clamp(2.35rem, 5.1vw, 5.0rem)',
                    lineHeight: 1.02,
                    wordBreak: 'normal',
                    overflowWrap: 'normal',
                    hyphens: 'none',
                  }}
                >
                  <div ref={headlineLine1Ref} className="will-change-transform">
                    {walkthrough ? (
                      <span className="block text-[#F1EBDD]">
                        {'WHERE BRANDS'.split(' ').map((word, index) => (
                          <span key={word} className="haunted-hero-word relative" data-word={word}
                            style={{ animationDelay: (index + 0) * 80 + 'ms' }}>{word}{' '}</span>
                        ))}
                      </span>
                    ) : <ScrambleText
                      text="WHERE BRANDS"
                      as="span"
                      trigger="mount"
                      delay={0.1}
                      className="block py-0.5 sm:whitespace-nowrap horror-distressed-title text-[#F1EBDD] horror-title-glow"
                    /> }
                  </div>
                  <div ref={headlineLine2Ref} className="will-change-transform">
                    {walkthrough ? (
                      <span className="block text-[#F1EBDD]">
                        {'BECOME STARS.'.split(' ').map((word, index) => (
                          <span key={word} className="haunted-hero-word relative" data-word={word}
                            style={{ animationDelay: (index + 2) * 80 + 'ms' }}>{word}{' '}</span>
                        ))}
                      </span>
                    ) : <ScrambleText
                      text="BECOME STARS."
                      as="span"
                      trigger="mount"
                      delay={0.28}
                      className="block py-0.5 sm:whitespace-nowrap horror-distressed-title pr-3 horror-title-glow"
                      wordClassName={(_word, idx) =>
                        idx === 0 ? 'text-[#FF2A36]' : 'text-[#F1EBDD]'
                      }
                    /> }
                  </div>
                </div>

                {/* Supporting Hero Body (fades gently during eye dive) */}
                <div ref={heroBodyRef} className="w-full">
                  <motion.p
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.48, ease: ORION_EASE }}
                    className="mt-4 sm:mt-5 font-body text-[16px] sm:text-[18px] md:text-[19px] leading-[1.58] text-[#A8A398] max-w-2xl"
                  >
                    ORION IT SOLUTIONS crafts premium websites, brand identities and AI-powered
                    enquiry experiences, for businesses worldwide.
                  </motion.p>

                  {/* Primary & Secondary Action Buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.6, ease: ORION_EASE }}
                    className="mt-6 flex flex-wrap items-center gap-3.5"
                  >
                    <PillButton
                      variant="primary"
                      size="lg"
                      href="#projects"
                      onClick={(e) => handleScrollTo(e, '#projects')}
                    >
                      EXPLORE WORK
                    </PillButton>
                    <PillButton
                      variant="secondary"
                      size="lg"
                      href="#contact"
                      onClick={(e) => handleScrollTo(e, '#contact')}
                    >
                      LET&apos;S CONNECT
                    </PillButton>
                  </motion.div>

                  {/* Talk to ORION AI Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.72, ease: ORION_EASE }}
                    className="mt-6 w-full max-w-[540px]"
                  >
                    <GlassCard className="p-3.5 sm:p-4">
                      <div className="flex items-center justify-between gap-3 mb-2.5 px-1">
                        <div className="inline-flex items-center gap-2">
                          <span
                            className="w-2 h-2 rounded-full bg-[#22C55E] shadow-[0_0_8px_#22C55E]"
                            aria-hidden="true"
                          />
                          <span className="font-mono-label text-[10px] sm:text-[11px] text-[#A8A398]">
                            AI-POWERED ENQUIRY EXPERIENCE
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={handleOrionAiBurst}
                          data-cursor-hover="true"
                          className="min-h-[40px] px-2 inline-flex items-center gap-1.5 font-mono-label text-[10px] sm:text-[11px] text-[#ECE6D8] hover:text-[#E02530] transition-colors cursor-pointer"
                        >
                          <span>{burstActive ? 'LAUNCHING ENQUIRY...' : 'TALK TO ORION AI'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="relative w-full h-[112px] sm:h-[136px] rounded-[18px] overflow-hidden border border-[rgba(255,255,255,0.08)] shadow-[0_12px_32px_rgba(0,0,0,0.72)] bg-[#141417] flex items-center justify-center">
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            background:
                              'radial-gradient(circle at 30% 35%, rgba(179, 18, 27, 0.34), transparent 58%), radial-gradient(circle at 72% 68%, rgba(110, 10, 16, 0.32), transparent 58%), radial-gradient(circle at 50% 50%, rgba(224, 37, 48, 0.14), transparent 65%)',
                          }}
                          aria-hidden="true"
                        />
                        <button
                          type="button"
                          onClick={handleOrionAiBurst}
                          data-cursor-hover="true"
                          className="group relative z-10 inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] border border-[#E02530]/60 shadow-[0_0_32px_rgba(179,18,27,0.5),inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_0_44px_rgba(224,37,48,0.75)] transition-all duration-300 active:scale-95 cursor-pointer"
                        >
                          <Sparkles className="w-4 h-4 text-[#ECE6D8] transition-transform duration-300 group-hover:rotate-12" />
                          <span className="font-display text-[17px] sm:text-[18px] tracking-[0.14em] text-[#ECE6D8]">
                            ORION AI
                          </span>
                          <span className="w-2 h-2 rounded-full bg-[#22C55E] shadow-[0_0_10px_#22C55E]" />
                        </button>
                      </div>
                    </GlassCard>
                  </motion.div>

                  {/* Three Animated Counters */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.84, ease: ORION_EASE }}
                    className="mt-6 pt-5 max-sm:px-4 max-sm:py-4 max-sm:rounded-2xl max-sm:bg-[#030304]/86 max-sm:border max-sm:border-[#B3121B]/35 max-sm:backdrop-blur-md sm:border-t sm:border-[rgba(255,255,255,0.09)] w-full grid grid-cols-3 gap-3 sm:gap-8"
                  >
                    <AnimatedCounter target={50} suffix="+" label="PROJECTS DONE" />
                    <AnimatedCounter target={100} suffix="%" label="SATISFACTION" />
                    <AnimatedCounter target={5} suffix="+" label="YEARS EXP." />
                  </motion.div>
                </div>
              </div>

              {/* RIGHT COLUMN: Floating Crimson-Rim ORION Emblem */}
              <div ref={heroRightRef} className="lg:col-span-5 w-full">
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.9, delay: 0.35, ease: ORION_EASE }}
                  className="w-full flex items-center justify-center lg:justify-end overflow-visible bg-transparent"
                >
                  <div className="relative w-full h-[140px] sm:h-[200px] lg:h-[360px] flex items-center justify-center lg:justify-end lg:pr-4">
                    <div
                      className="absolute w-36 h-36 sm:w-52 sm:h-52 lg:w-64 lg:h-64 rounded-full pointer-events-none"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 50%, rgba(179, 18, 27, 0.32) 0%, rgba(110, 10, 16, 0.14) 48%, transparent 72%)',
                      }}
                      aria-hidden="true"
                    />
                    <div className="relative w-28 h-28 sm:w-44 sm:h-44 lg:w-56 lg:h-56 rounded-full border border-[#E02530]/45 bg-[#030304]/78 backdrop-blur-md shadow-[0_24px_60px_rgba(0,0,0,0.9),0_0_46px_rgba(179,18,27,0.34)] flex items-center justify-center p-5 sm:p-8 lg:p-9 transition-transform duration-500 hover:scale-[1.04]">
                      <SafeImage
                        src="/images/orion-logo.svg"
                        alt="ORION IT SOLUTIONS 3D Emblem"
                        width={220}
                        height={220}
                        priority
                        className="w-full h-full object-contain drop-shadow-[0_0_28px_rgba(224,37,48,0.55)]"
                      />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Bottom Scroll-to-Enter Prompt */}
          <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-10 pt-3 flex items-center justify-between">
            <a
              href="#about"
              onClick={(e) => handleScrollTo(e, '#about')}
              data-cursor-hover="true"
              className="group inline-flex items-center gap-3 font-mono-label text-[11px] text-[#ABA59A] hover:text-[#ECE6D8] transition-colors"
            >
              <span className="w-6 h-10 rounded-full border border-[#C4121C]/50 bg-[#0D0D0F]/85 flex items-start justify-center p-1.5 group-hover:border-[#FF2A36] transition-colors">
                <motion.span
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-1.5 h-2 rounded-full bg-[#FF2A36] shadow-[0_0_8px_#FF2A36]"
                />
              </span>
              <span className="tracking-[0.2em]">SCROLL TO ENTER</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#FF2A36] transition-transform group-hover:translate-y-0.5" />
            </a>

            <span className="hidden sm:inline-block font-mono-label text-[10px] text-[#ABA59A]">
              31.5204Â° N, 74.3587Â° E Â· LAHORE
            </span>
          </div>

          {/* Red Horizontal CRT Glitch Streaks (Scrubbed during Eye Dive, pointer-events-none, below docks) */}
          <div
            ref={glitchOverlayRef}
            className="pointer-events-none absolute inset-0 z-[20] opacity-0 will-change-transform"
            aria-hidden="true"
          >
            <div className="absolute top-[18%] left-0 right-0 h-[3px] bg-[#FF2A36]/75 shadow-[0_0_16px_#FF2A36]" />
            <div className="absolute top-[37%] left-[8%] right-[14%] h-[2px] bg-[#C4121C]/80" />
            <div className="absolute top-[52%] left-[4%] right-0 h-[4px] bg-[#FF2A36]/65 shadow-[0_0_20px_#C4121C]" />
            <div className="absolute top-[74%] left-[12%] right-[6%] h-[2px] bg-[#FF2A36]/75" />
          </div>

          {/* Deep Crimson CRT Scanlines Flood (Scrubbed into AboutSection red entry, pointer-events-none) */}
          <div
            ref={redFloodRef}
            className="pointer-events-none absolute inset-0 z-[22] opacity-0 hero-crt-scanlines"
            style={{
              backgroundColor: 'rgba(136, 10, 18, 0.88)',
              backgroundImage:
                'radial-gradient(circle at 50% 45%, rgba(255, 42, 54, 0.36) 0%, rgba(110, 8, 14, 0.94) 68%, rgba(5, 5, 6, 0.98) 100%)',
            }}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Directional Scroll-Reactive Credentials / Services Marquee */}
      <CredentialsMarquee items={MARQUEE_ITEMS} />
    </section>
  );
}
