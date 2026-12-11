import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Globe,
  Linkedin,
  Instagram,
  Mail,
  Scale,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { PillButton } from '../components/PillButton';
import { SafeImage } from '../components/SafeImage';
import { getDeviceTier } from '../lib/deviceTier';
import { useHorrorReveal } from '../lib/useHorrorReveal';
import { CardScratchMark, SplatterSideEdge } from '../components/horror/HorrorTextures';

const FOUNDER_SKILLS = [
  'Web Development',
  'UI/UX Design',
  'Graphic Design',
  'Brand Identity',
  'AI Automation',
  'AI Voice Agents',
  'Digital Portfolios',
  'Client Acquisition',
];

const SOCIAL_LINKS = [
  {
    label: 'Portfolio',
    href: 'https://muhammad-mayer-portfolio.vercel.app/',
    icon: Globe,
    external: true,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/muhammad-mayer-chishty-8b269341a/',
    icon: Linkedin,
    external: true,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/mayeroutreach_1',
    icon: Instagram,
    external: true,
  },
  {
    label: 'Email',
    href: 'mailto:muhammadmayerchishty@gmail.com',
    icon: Mail,
    external: false,
  },
];

export function FounderSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const portraitCardRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const rafRef = useRef<number | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useHorrorReveal(sectionRef);

  const handlePortraitMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (getDeviceTier() === 'low' || !portraitCardRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current !== null) return;

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = portraitCardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const normX = (x - centerX) / centerX;
      const normY = (y - centerY) / centerY;

      const rotateX = normY * -5.5;
      const rotateY = normX * 5.5;

      el.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`;
      if (portraitImgRef.current) {
        portraitImgRef.current.style.transform = `scale(1.06) translate3d(${(normX * -10).toFixed(1)}px, ${(normY * -10).toFixed(1)}px, 0)`;
      }
    });
  };

  const handlePortraitMouseLeave = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const el = portraitCardRef.current;
    if (el) {
      el.style.transform = '';
    }
    if (portraitImgRef.current) {
      portraitImgRef.current.style.transform = 'scale(1.06) translate3d(0px, 0px, 0)';
    }
  };

  return (
    <section
      id="founder"
      ref={sectionRef}
      className="horror-section-spotlight relative z-10 py-[120px] md:py-[140px] overflow-hidden"
    >
      <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT COLUMN (7 Columns on Desktop) */}
          <div ref={leftColRef} className="lg:col-span-7 flex flex-col items-start">
            <div data-reveal>
              <SectionHeading
                eyebrow="03 / MEET MAYER"
                firstLine="MEET THE MIND"
                secondLine="BEHIND ORION."
              />
            </div>

            <p data-reveal className="mt-6 font-body text-[16px] md:text-[18px] leading-[1.7] text-[#A8A398]">
              I am Muhammad Mayer Chishty, a Web Developer, Graphic Designer, UI/UX Designer
              and AI Automation Specialist based in Lahore, Pakistan. I founded ORION IT
              SOLUTIONS to deliver premium digital experiences that help businesses strengthen
              their online presence, with a special focus on architecture and interior design
              firms.
            </p>

            {/* Mono-styled Quote Box */}
            <div data-reveal className="orion-card-lift relative overflow-hidden mt-7 w-full p-6 rounded-[22px] bg-[#070709]/95 border border-[#C4121C]/45 backdrop-blur-xl shadow-[inset_0_0_24px_rgba(196,18,28,0.14)]">
              <SplatterSideEdge className="absolute left-0 top-0 bottom-0 w-3 h-full opacity-75 z-[1]" />
              <CardScratchMark className="absolute top-1.5 right-1.5 w-10 h-10 opacity-60 z-[1]" />
              <div className="relative z-10 inline-flex items-center gap-2 mb-3">
                <Scale className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
                <span className="font-mono-label text-[10px] sm:text-[11px] font-semibold text-[#E02530] tracking-[0.14em]">
                  LAW STUDENT x DESIGNER x DEVELOPER
                </span>
              </div>
              <p className="font-mono-label text-[11.5px] sm:text-[12.5px] leading-[1.7] text-[#ECE6D8] normal-case tracking-[0.03em]">
                &ldquo;Legal training teaches you to scrutinise every clause. I apply that same
                precision to every line of code, UI layout and automation logic.&rdquo;
              </p>
            </div>

            {/* Animated Skill Chips */}
            <div data-reveal className="mt-7 w-full">
              <div className="font-mono-label text-[10px] text-[#A8A398] mb-3">
                CORE DISCIPLINES &amp; SPECIALISATIONS
              </div>
              <div className="flex flex-wrap gap-2.5">
                {FOUNDER_SKILLS.map((skill, idx) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-30px' }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#141417] border border-[rgba(255,255,255,0.08)] hover:border-[#E02530]/60 hover:bg-[#B3121B]/14 font-mono-label text-[10.5px] text-[#ECE6D8] transition-all duration-200"
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        skill.includes('AI') ? 'bg-[#E02530]' : 'bg-[#B3121B]'
                      }`}
                      aria-hidden="true"
                    />
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Social Icon Row + Primary Appointment CTA */}
            <div data-reveal className="mt-8 flex flex-wrap items-center gap-4 w-full">
              <PillButton
                variant="primary"
                size="lg"
                href="https://wa.me/923164338095?text=Hello%20ORION%20IT%20SOLUTIONS%2C%20I%20would%20like%20to%20book%20an%20appointment."
                onClick={(e) => {
                  e.preventDefault();
                  const a = document.createElement('a');
                  a.href =
                    'https://wa.me/923164338095?text=Hello%20ORION%20IT%20SOLUTIONS%2C%20I%20would%20like%20to%20book%20an%20appointment.';
                  a.target = '_blank';
                  a.rel = 'noopener noreferrer';
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                }}
              >
                BOOK AN APPOINTMENT
              </PillButton>

              {/* Icon Buttons with Hover Glow */}
              <div className="flex items-center gap-2.5">
                {SOCIAL_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      aria-label={item.label}
                      title={item.label}
                      data-cursor-hover="true"
                      className="w-11 h-11 rounded-full bg-[#141417] border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-[#A8A398] hover:text-[#ECE6D8] hover:border-[#E02530]/65 hover:bg-[#B3121B]/18 hover:shadow-[0_0_24px_rgba(179,18,27,0.45)] transition-all duration-200"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Small Availability Card */}
            <div data-reveal className="mt-6 inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#0D0D0F]/90 border border-[rgba(255,255,255,0.08)] backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#22C55E] shadow-[0_0_8px_#22C55E]" />
              </span>
              <span className="font-body text-[13.5px] text-[#ECE6D8]">
                Available for freelance and remote projects.
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN (5 Columns on Desktop): Rounded-[40px] Portrait Card + Orbiting Orion Belt Stars + Horror Frame */}
          <div data-reveal className="lg:col-span-5 relative flex items-center justify-center">
            {/* Drifting Fog Behind the Portrait Card */}
            <div
              className="founder-fog-drift absolute -inset-10 sm:-inset-14 pointer-events-none rounded-[56px]"
              style={{
                background:
                  'radial-gradient(ellipse 68% 58% at 32% 28%, rgba(179, 18, 27, 0.34) 0%, transparent 66%), radial-gradient(ellipse 64% 60% at 74% 72%, rgba(110, 10, 16, 0.44) 0%, transparent 68%)',
                filter: 'blur(34px)',
              }}
              aria-hidden="true"
            />

            {/* Tiny Orbiting Animation of the Three Orion Belt Stars Behind the Card */}
            <div
              className="absolute -inset-6 sm:-inset-10 pointer-events-none flex items-center justify-center"
              aria-hidden="true"
            >
              {/* Soft outer ambient glow */}
              <div
                className="w-full h-full rounded-[48px]"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(179, 18, 27, 0.32) 0%, rgba(110, 10, 16, 0.22) 48%, transparent 72%)',
                  filter: 'blur(28px)',
                }}
              />

              {/* Orbiting SVG Ring with the 3 Orion Belt Stars */}
              <motion.svg
                viewBox="0 0 460 540"
                className="absolute w-[112%] h-[112%] overflow-visible opacity-90"
                animate={{ rotate: 360 }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
              >
                <defs>
                  <linearGradient id="founderOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#E02530" stopOpacity="0.45" />
                    <stop offset="50%" stopColor="#B3121B" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#ECE6D8" stopOpacity="0.3" />
                  </linearGradient>
                </defs>
                <ellipse
                  cx="230"
                  cy="270"
                  rx="215"
                  ry="250"
                  fill="none"
                  stroke="url(#founderOrbitGrad)"
                  strokeWidth="1"
                  strokeDasharray="6 10"
                />
                {/* Star 1: Blood Red */}
                <g transform="translate(230, 20)">
                  <circle r="9" fill="#B3121B" fillOpacity="0.35" />
                  <circle r="4" fill="#B3121B" />
                  <circle r="1.5" fill="#ECE6D8" />
                </g>
                {/* Star 2: Bright Crimson */}
                <g transform="translate(445, 270)">
                  <circle r="12" fill="#E02530" fillOpacity="0.4" />
                  <circle r="5" fill="#E02530" />
                  <circle r="2" fill="#ECE6D8" />
                </g>
                {/* Star 3: Blood Red */}
                <g transform="translate(15, 270)">
                  <circle r="9" fill="#B3121B" fillOpacity="0.35" />
                  <circle r="4" fill="#B3121B" />
                  <circle r="1.5" fill="#ECE6D8" />
                </g>
              </motion.svg>
            </div>

            {/* Rounded-[40px] Portrait Card with Crimson Rim-Light Glow Border */}
            <div
              ref={portraitCardRef}
              onMouseMove={handlePortraitMouseMove}
              onMouseLeave={handlePortraitMouseLeave}
              style={{
                transition: 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="relative w-full max-w-[440px] aspect-[4/5] rounded-[40px] p-[2px] bg-gradient-to-br from-[#E02530] via-[#B3121B]/85 to-[#6E0A10]/65 shadow-[0_28px_75px_rgba(0,0,0,0.92),0_0_52px_rgba(179,18,27,0.42),inset_0_0_24px_rgba(224,37,48,0.28)] overflow-hidden group"
            >
              <div className="relative w-full h-full rounded-[38px] overflow-hidden bg-[#0D0D0F]">
                {!imgFailed ? (
                  <SafeImage
                    imgRef={portraitImgRef}
                    src="/images/founder.webp"
                    fallbackSrc="/images/founder.jpg"
                    alt="Muhammad Mayer Chishty â€” ORION IT SOLUTIONS professional of ORION IT SOLUTIONS"
                    width={440}
                    height={550}
                    onError={() => setImgFailed(true)}
                    style={{
                      transform: 'scale(1.06) translate3d(0px, 0px, 0)',
                      transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    className="w-full h-full object-cover object-top select-none"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#141417] to-[#050506]">
                    <div className="font-display text-3xl text-[#ECE6D8]">MMC</div>
                    <div className="font-mono-label text-xs text-[#E02530] mt-2">
                      MUHAMMAD MAYER CHISHTY
                    </div>
                  </div>
                )}

                {/* Dark Edge Vignette & Crimson Rim-Light Halo (keeps face crystal clear) */}
                <div
                  className="absolute inset-0 pointer-events-none rounded-[38px]"
                  style={{
                    background:
                      'radial-gradient(ellipse 72% 72% at 50% 42%, transparent 48%, rgba(5, 5, 6, 0.45) 80%, rgba(5, 5, 6, 0.85) 100%)',
                    boxShadow: 'inset 0 0 28px rgba(224, 37, 48, 0.24)',
                  }}
                  aria-hidden="true"
                />

                {/* Thin Low-Opacity Scanline Overlay */}
                <div
                  className="absolute inset-0 pointer-events-none founder-scanlines"
                  aria-hidden="true"
                />

                {/* Subtle bottom gradient scrim for legibility */}
                <div
                  className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(5, 5, 6, 0.94) 0%, rgba(5, 5, 6, 0.48) 50%, transparent 100%)',
                  }}
                  aria-hidden="true"
                />

                {/* Glass Info Bar at Bottom Inside the Image */}
                <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5 p-4 sm:p-5 rounded-[26px] bg-[#0D0D0F]/85 border border-[rgba(255,255,255,0.1)] backdrop-blur-xl shadow-[0_16px_36px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.08)] flex items-center justify-between gap-3">
                  <div>
                    <div className="font-body font-semibold text-[17px] sm:text-[19px] text-[#ECE6D8] leading-tight">
                      Muhammad Mayer Chishty
                    </div>
                    <div className="font-mono-label text-[10px] sm:text-[11px] text-[#E02530] font-semibold mt-1">
                      MUHAMMAD MAYER CHISHTY
                    </div>
                  </div>

                  <a
                    href="https://muhammad-mayer-portfolio.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Muhammad Mayer Chishty Portfolio"
                    data-cursor-hover="true"
                    className="w-11 h-11 rounded-full bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] text-[#ECE6D8] border border-[#E02530]/55 shadow-[0_0_20px_rgba(179,18,27,0.55)] hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center shrink-0"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
