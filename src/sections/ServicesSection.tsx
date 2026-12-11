import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Globe,
  Figma,
  Palette,
  Megaphone,
  Building2,
  Sparkles,
  Workflow,
  Mic,
  Plus,
  Minus,
  ArrowUpRight,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { PillButton } from '../components/PillButton';
import { SafeImage } from '../components/SafeImage';
import { ScrambleText } from '../components/ScrambleText';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { useSmoothScroll } from '../components/SmoothScrollProvider';
import { useRouter } from '../lib/router';
import { getDeviceTier } from '../lib/deviceTier';
import { prefersReducedMotion, useHorrorReveal } from '../lib/useHorrorReveal';
import { CardScratchMark, SplatterSideEdge } from '../components/horror/HorrorTextures';
import { ServicesSkullSlot } from '../three/ServicesSkullSlot';
import { HeroSkullFallback } from '../three/HeroSkullFallback';
import type { ServicesPanelIndex } from '../three/sharedSkullRuntime';

try {
  gsap.registerPlugin(ScrollTrigger);
} catch {
  // ignore
}

interface ServiceItem {
  number: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: 'SPECIALITY' | 'FLAGSHIP';
  accent: 'blue' | 'gold' | 'ai';
  bullets: [string, string, string];
}

const SERVICES_DATA: ServiceItem[] = [
  {
    number: '01',
    title: 'Premium Website Design & Development',
    description: 'Fast, responsive, conversion-focused websites built with modern tech.',
    icon: Globe,
    accent: 'blue',
    bullets: [
      'Custom React, TypeScript & WebGL frontends',
      'Sub-second page loads & mobile-first responsiveness',
      'SEO-ready architecture built to convert visitors',
    ],
  },
  {
    number: '02',
    title: 'UI/UX Design',
    description:
      'Interfaces and user journeys designed to feel effortless and look unforgettable.',
    icon: Figma,
    accent: 'blue',
    bullets: [
      'Interactive Figma prototypes & design systems',
      'Intuitive user flows & conversion-led wireframes',
      'Micro-interactions and tactile motion choreography',
    ],
  },
  {
    number: '03',
    title: 'Graphic Design & Brand Identity',
    description:
      'Logos, visual systems and brand presentations that make you instantly recognisable.',
    icon: Palette,
    accent: 'blue',
    bullets: [
      'Distinctive brand marks & typographic hierarchies',
      'Comprehensive visual identity guidelines',
      'Executive pitch decks & company profile systems',
    ],
  },
  {
    number: '04',
    title: 'Social Media & Marketing Design',
    description: 'Scroll-stopping creatives, campaigns and promotional material.',
    icon: Megaphone,
    accent: 'blue',
    bullets: [
      'Cohesive social grid systems & story templates',
      'High-impact ad creatives for paid campaigns',
      'Launch assets tailored for brand engagement',
    ],
  },
  {
    number: '05',
    title: 'Business Websites',
    description: 'Cinematic websites and project showcases for businesses worldwide.',
    icon: Building2,
    badge: 'SPECIALITY',
    accent: 'gold',
    bullets: [
      'Full-bleed spatial galleries & blueprint viewers',
      'Editorial case studies organized by typology & scale',
      'Tailored consultation & private brief capture flows',
    ],
  },
  {
    number: '06',
    title: 'Digital Portfolios & Interactive Showcases',
    description: 'Immersive portfolios that present your best work like a gallery.',
    icon: Sparkles,
    accent: 'blue',
    bullets: [
      '3D WebGL & smooth-scroll narrative showcases',
      'Curated media filtering & high-resolution lookbooks',
      'Memorable personal & studio flagship sites',
    ],
  },
  {
    number: '07',
    title: 'AI Automation & Workflow Solutions',
    description:
      'Automations that capture leads, route enquiries and save hours every week.',
    icon: Workflow,
    badge: 'FLAGSHIP',
    accent: 'ai',
    bullets: [
      'Automated WhatsApp, email & CRM lead routing',
      'Instant client onboarding & proposal pipelines',
      'Custom multi-step business workflow integrations',
    ],
  },
  {
    number: '08',
    title: 'AI Voice Agents & AI-Powered Enquiry Experiences',
    description:
      'Voice receptionists that answer, qualify and book clients around the clock.',
    icon: Mic,
    badge: 'FLAGSHIP',
    accent: 'ai',
    bullets: [
      '24/7 natural-sounding AI voice receptionists',
      'Automated project budget & timeline qualification',
      'Direct calendar appointment booking synchronization',
    ],
  },
  {
    number: '09',
    title: 'Video Editing & Brand Visuals',
    description: 'Commercial edits, motion graphics, reels and promotional visuals for your business.',
    icon: Megaphone,
    accent: 'blue',
    bullets: ['Commercial video editing', 'Motion graphics and reels', 'Promotional visuals and brand presentation'],
  },

];

// 4 Real Existing Studio Services mapped for Sticky Split "WHAT WE DO"
const STICKY_SPLIT_PANELS = [
  {
    index: 0 as ServicesPanelIndex,
    number: '01',
    giantWord: 'WEB DESIGN',
    subtitle: SERVICES_DATA[0].title,
    description: SERVICES_DATA[0].description,
    bullets: SERVICES_DATA[0].bullets,
    href: '#pricing',
    ctaLabel: 'VIEW PACKAGE',
  },
  {
    index: 1 as ServicesPanelIndex,
    number: '02',
    giantWord: 'VOICE AI',
    subtitle: SERVICES_DATA[7].title,
    description: SERVICES_DATA[7].description,
    bullets: SERVICES_DATA[7].bullets,
    href: '/ai-voice-agents-for-business',
    ctaLabel: 'EXPLORE VOICE AI',
    isRoute: true,
  },
  {
    index: 2 as ServicesPanelIndex,
    number: '03',
    giantWord: 'AUTOMATION',
    subtitle: SERVICES_DATA[6].title,
    description: SERVICES_DATA[6].description,
    bullets: SERVICES_DATA[6].bullets,
    href: '#ai',
    ctaLabel: 'SEE WORKFLOWS',
  },
  {
    index: 3 as ServicesPanelIndex,
    number: '04',
    giantWord: 'BRANDING',
    subtitle: SERVICES_DATA[2].title,
    description: SERVICES_DATA[2].description,
    bullets: SERVICES_DATA[2].bullets,
    href: '#projects',
    ctaLabel: 'VIEW WORK',
  },
];

function SlashProgressIndicator({
  activeIndex,
  onSelect,
}: {
  activeIndex: number;
  onSelect?: (idx: ServicesPanelIndex) => void;
}) {
  return (
    <div className="flex items-center gap-2" aria-label={`Step ${activeIndex + 1} of 4`}>
      {[0, 1, 2, 3].map((idx) => {
        const filled = idx <= activeIndex;
        return (
          <button
            key={idx}
            type="button"
            onClick={onSelect ? () => onSelect(idx as ServicesPanelIndex) : undefined}
            aria-label={`Service 0${idx + 1}`}
            className={`horror-slash-segment h-3.5 w-8 sm:w-10 rounded-[2px] transition-all duration-300 ${
              onSelect ? 'cursor-pointer' : 'cursor-default'
            } ${
              filled
                ? 'bg-gradient-to-r from-[#C4121C] to-[#FF2A36] shadow-[0_0_12px_rgba(255,42,54,0.7)]'
                : 'bg-[#1D191B] border border-[rgba(255,255,255,0.08)]'
            }`}
          />
        );
      })}
    </div>
  );
}

function StickySplitServicesShowcase({ walkthrough }: { walkthrough: boolean }) {
  const desktopPinRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const sheetRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activePanel, setActivePanel] = useState<ServicesPanelIndex>(0);
  const { navigate } = useRouter();
  const { scrollTo } = useSmoothScroll();

  const [isDesktopViewport, setIsDesktopViewport] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return !walkthrough && window.innerWidth >= 992 && !prefersReducedMotion();
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onResize = () => {
      setIsDesktopViewport(!walkthrough && window.innerWidth >= 992 && !prefersReducedMotion());
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Desktop GSAP ScrollTrigger pin + right-to-left sticky stacking sheets
  useEffect(() => {
    if (!isDesktopViewport) return;
    const triggerEl = desktopPinRef.current;
    if (!triggerEl) return;

    let ctx: gsap.Context | null = null;
    try {
      ctx = gsap.context(() => {
        const sheets = sheetRefs.current;

        ScrollTrigger.create({
          trigger: triggerEl,
          start: 'top top',
          end: '+=240%',
          pin: true,
          scrub: 0.45,
          onUpdate: (self) => {
            const p = self.progress;
            // Panels 1, 2, 3 slide in sequentially across 0 -> 1
            for (let i = 1; i <= 3; i++) {
              const sheetEl = sheets[i];
              if (!sheetEl) continue;
              const segStart = (i - 1) * 0.28;
              const segEnd = segStart + 0.24;
              const localP = Math.max(0, Math.min((p - segStart) / (segEnd - segStart), 1));
              const eased = 1 - Math.pow(1 - localP, 3);
              sheetEl.style.transform = `translate3d(${((1 - eased) * 105).toFixed(2)}%, 0, 0)`;
            }

            let nextIdx: ServicesPanelIndex = 0;
            if (p >= 0.72) nextIdx = 3;
            else if (p >= 0.44) nextIdx = 2;
            else if (p >= 0.16) nextIdx = 1;
            setActivePanel((prev) => (prev !== nextIdx ? nextIdx : prev));
          },
        });
      }, triggerEl);
    } catch {
      // Fallback: leave Panel 0 visible cleanly
    }

    return () => {
      ctx?.revert();
      sheetRefs.current.forEach((el, idx) => {
        if (el && idx > 0) el.style.transform = '';
      });
    };
  }, [isDesktopViewport]);

  const handlePanelAction = (
    e: React.MouseEvent<HTMLAnchorElement>,
    panel: (typeof STICKY_SPLIT_PANELS)[number]
  ) => {
    e.preventDefault();
    if (panel.isRoute) {
      navigate(panel.href);
    } else {
      scrollTo(panel.href, -20);
    }
  };

  const scrollToMobilePanel = (idx: ServicesPanelIndex) => {
    const track = mobileTrackRef.current;
    if (!track) return;
    track.scrollTo({ left: track.clientWidth * idx, behavior: 'smooth' });
    setActivePanel(idx);
  };

  const handleMobileScroll = () => {
    const track = mobileTrackRef.current;
    if (!track || track.clientWidth <= 0) return;
    const idx = Math.round(track.scrollLeft / track.clientWidth);
    const clamped = Math.max(0, Math.min(3, idx)) as ServicesPanelIndex;
    setActivePanel((prev) => (prev !== clamped ? clamped : prev));
  };

  if (!isDesktopViewport) {
    // Mobile (< 991px) or Reduced Motion: Fixed skull on top half, panels slide horizontally in black bottom half
    return (
      <div className="mb-16 rounded-2xl overflow-hidden border border-[#C4121C]/45 bg-[#030304] shadow-[0_24px_70px_rgba(0,0,0,0.95)]">
        {/* Top Half: Fixed Skull Stage */}
        <div className={walkthrough ? "relative h-12" : "relative h-[42vh] min-h-[260px] max-h-[380px] border-b border-[#C4121C]/45 bg-[#030304]"}>
          <div className="absolute top-4 left-4 z-30 flex items-center gap-2 px-3 py-1.5 rounded bg-[#08080A]/90 border border-[#C4121C]/45">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF2A36]" />
            <span className="font-mono-label text-[10px] text-[#F1EBDD]">WHAT WE DO</span>
          </div>
          {!walkthrough && <ErrorBoundary fallback={<HeroSkullFallback />}>
            <ServicesSkullSlot activePanel={activePanel} stageRef={mobileTrackRef} />
          </ErrorBoundary>}
        </div>

        {/* Bottom Half: Horizontal Snap Panels in Black Frame */}
        <div className="bg-[#030304] p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <SlashProgressIndicator activeIndex={activePanel} onSelect={scrollToMobilePanel} />
            <span className="font-mono-label text-[10px] text-[#ABA59A]">SWIPE PANELS â†’</span>
          </div>

          <div
            ref={mobileTrackRef}
            onScroll={handleMobileScroll}
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2"
            style={{ scrollbarWidth: 'none' }}
          >
            {STICKY_SPLIT_PANELS.map((panel) => (
              <div
                key={panel.number}
                className="w-full shrink-0 snap-center rounded-xl border border-[#C4121C]/35 bg-[#070709] p-5 flex flex-col justify-between min-h-[220px]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono-label text-[13px] font-bold text-[#FF2A36]">
                      {panel.number}
                    </span>
                    <span className="font-mono-label text-[10px] text-[#ABA59A] truncate">
                      {panel.subtitle}
                    </span>
                  </div>
                  <ScrambleText
                    text={panel.giantWord}
                    as="h3"
                    trigger="manual"
                    triggerKey={activePanel === panel.index}
                    className="font-display text-[38px] sm:text-[46px] uppercase text-[#F1EBDD] tracking-tight leading-none horror-title-glow"
                  />
                  <p className="mt-3 font-body text-[14px] text-[#ABA59A] leading-relaxed">
                    {panel.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[rgba(255,255,255,0.08)] flex justify-end">
                  <a
                    href={panel.href}
                    onClick={(e) => handlePanelAction(e, panel)}
                    className="inline-flex items-center gap-1.5 font-mono-label text-[10.5px] font-semibold text-[#FF2A36]"
                  >
                    <span>{panel.ctaLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Desktop (>= 992px): Pinned Sticky Split Showcase
  return (
    <div
      ref={desktopPinRef}
      className="mb-20 relative w-full h-[84vh] min-h-[580px] max-h-[820px] rounded-[28px] overflow-hidden border border-[#C4121C]/45 bg-[#040406] shadow-[0_32px_90px_rgba(0,0,0,0.96),0_0_48px_rgba(196,18,28,0.16)] grid grid-cols-12"
    >
      {/* Left 50%: Reused Existing 3D Skull */}
      <div className="col-span-6 relative h-full border-r border-[#C4121C]/30 bg-[#030304]">
        <div className="absolute top-6 left-7 z-30 flex items-center gap-2.5 px-3.5 py-1.5 rounded-md bg-[#070709]/92 border border-[#C4121C]/50">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF2A36] shadow-[0_0_8px_#FF2A36]" />
          <span className="font-mono-label text-[10.5px] font-semibold text-[#F1EBDD] tracking-[0.18em]">
            WHAT WE DO Â· 0{activePanel + 1} / 04
          </span>
        </div>

        <ErrorBoundary fallback={<HeroSkullFallback />}>
          <ServicesSkullSlot activePanel={activePanel} stageRef={desktopPinRef} />
        </ErrorBoundary>
      </div>

      {/* Right 50%: Stacked Sticky Sheets Sliding In From Right */}
      <div className="col-span-6 relative h-full overflow-hidden bg-[#060608]">
        {STICKY_SPLIT_PANELS.map((panel, idx) => (
          <div
            key={panel.number}
            ref={(el) => {
              sheetRefs.current[idx] = el;
            }}
            style={{
              zIndex: 10 + idx * 10,
              transform: idx === 0 ? 'translate3d(0%, 0, 0)' : 'translate3d(105%, 0, 0)',
            }}
            className="absolute inset-0 bg-[#070709] border-l border-[#C4121C]/45 p-10 xl:p-12 flex flex-col justify-between shadow-[-24px_0_60px_rgba(0,0,0,0.94)] will-change-transform"
          >
            <SplatterSideEdge className="pointer-events-none absolute left-0 top-0 bottom-0 w-3 opacity-75" />

            {/* Top: Index + 4-Slash Indicator */}
            <div className="flex items-center justify-between gap-4 pb-6 border-b border-[rgba(255,255,255,0.08)]">
              <div className="flex items-center gap-3">
                <span className="font-mono-label text-[24px] font-bold text-[#FF2A36] tabular-nums">
                  {panel.number}
                </span>
                <span className="font-mono-label text-[10.5px] text-[#ABA59A] uppercase">
                  {panel.subtitle}
                </span>
              </div>
              <SlashProgressIndicator activeIndex={idx} />
            </div>

            {/* Center: Giant ScrambleText Word + One-Line Description */}
            <div className="my-auto py-4">
              <ScrambleText
                text={panel.giantWord}
                as="h3"
                trigger="manual"
                triggerKey={activePanel >= idx ? `panel-${idx}-${activePanel === idx}` : false}
                className="font-display text-[54px] xl:text-[68px] uppercase text-[#F1EBDD] tracking-[-0.015em] leading-[0.95] horror-title-glow horror-distressed-title"
              />
              <p className="mt-5 font-body text-[17px] xl:text-[18px] leading-[1.6] text-[#ABA59A] max-w-lg">
                {panel.description}
              </p>

              <ul className="mt-6 space-y-2.5">
                {panel.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-center gap-2.5 font-body text-[13.5px] text-[#F1EBDD]/85"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF2A36] shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Action Bar */}
            <div className="pt-5 border-t border-[rgba(255,255,255,0.08)] flex items-center justify-between">
              <span className="font-mono-label text-[10px] text-[#ABA59A]">
                SCROLL TO ADVANCE STAGE
              </span>
              <a
                href={panel.href}
                onClick={(e) => handlePanelAction(e, panel)}
                data-cursor-hover="true"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] border border-[#FF2A36]/55 font-mono-label text-[10.5px] font-semibold text-[#F1EBDD] shadow-[0_0_24px_rgba(196,18,28,0.45)] hover:shadow-[0_0_32px_rgba(255,42,54,0.72)] transition-all"
              >
                <span>{panel.ctaLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ServiceCard({ item }: { item: ServiceItem }) {
  const [expanded, setExpanded] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const { navigate } = useRouter();
  const { scrollTo } = useSmoothScroll();
  const IconComponent = item.icon;
  const isHighlighted = Boolean(item.badge);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (getDeviceTier() === 'low' || !cardRef.current) return;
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

      if (!prefersReducedMotion()) {
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -5.5;
        const rotateY = ((x - centerX) / centerX) * 5.5;
        el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`;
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

  const highlightBorderClasses =
    item.accent === 'gold'
      ? 'border-[#B3121B]/55 shadow-[0_0_38px_rgba(179,18,27,0.2),inset_0_0_24px_rgba(179,18,27,0.12)]'
      : item.accent === 'ai'
      ? 'border-[#E02530]/55 shadow-[0_0_38px_rgba(224,37,48,0.18),inset_0_0_24px_rgba(179,18,27,0.12)]'
      : '';

  const badgeClasses =
    item.accent === 'gold'
      ? 'bg-[#B3121B]/20 text-[#ECE6D8] border-[#E02530]/45'
      : 'bg-[#E02530]/18 text-[#ECE6D8] border-[#E02530]/50';

  const iconBoxClasses =
    item.accent === 'gold'
      ? 'from-[#B3121B]/28 to-[#6E0A10]/30 border-[#E02530]/45 text-[#E02530]'
      : item.accent === 'ai'
      ? 'from-[#E02530]/28 to-[#6E0A10]/30 border-[#E02530]/50 text-[#E02530]'
      : 'from-[#B3121B]/22 to-[#141417] border-[#B3121B]/45 text-[#E02530]';

  const bulletDotColor =
    item.accent === 'gold'
      ? 'bg-[#E02530]'
      : item.accent === 'ai'
      ? 'bg-[#E02530]'
      : 'bg-[#B3121B]';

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
      className={`orion-service-card orion-glass-card group p-7 flex flex-col justify-between ${
        isHighlighted ? highlightBorderClasses : ''
      }`}
    >
      {isHighlighted && (
        <div
          className="absolute inset-0 rounded-[20px] pointer-events-none opacity-70"
          style={{
            background:
              item.accent === 'gold'
                ? 'radial-gradient(circle at 100% 0%, rgba(196, 18, 28, 0.2), transparent 55%)'
                : 'radial-gradient(circle at 100% 0%, rgba(255, 42, 54, 0.2), transparent 55%)',
          }}
          aria-hidden="true"
        />
      )}
      <SplatterSideEdge className="absolute left-0 top-0 bottom-0 w-3 h-full opacity-75 z-[1]" />
      <CardScratchMark className="absolute top-1.5 right-1.5 w-10 h-10 opacity-60 z-[1]" />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3 mb-6">
          <div className="flex flex-col">
            <span className="font-mono-label text-[26px] sm:text-[28px] font-bold text-[#ECE6D8]/25 group-hover:text-[#E02530]/80 transition-colors leading-none tabular-nums">
              {item.number}
            </span>
            {item.badge && (
              <span
                className={`mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-mono-label text-[9px] font-semibold ${badgeClasses}`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#E02530]" />
                {item.badge}
              </span>
            )}
          </div>

          <div
            className={`w-12 h-12 rounded-2xl bg-gradient-to-br border flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-105 ${iconBoxClasses}`}
          >
            <IconComponent className="w-5 h-5" />
          </div>
        </div>

        <h3 className="font-body font-semibold text-[18px] text-[#ECE6D8] leading-[1.35] mb-3">
          {item.title}
        </h3>

        <p className="font-body text-[14px] leading-[1.6] text-[#A8A398]">
          {item.description}
        </p>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <ul className="mt-4 pt-4 border-t border-[rgba(255,255,255,0.08)] space-y-2.5">
                {item.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 font-body text-[13px] text-[#ECE6D8] leading-snug"
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${bulletDotColor}`}
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="relative z-10 mt-6 pt-4 border-t border-[rgba(255,255,255,0.08)] flex items-center justify-between gap-2 flex-wrap">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          data-cursor-hover="true"
          className="min-h-[44px] inline-flex items-center gap-1.5 font-mono-label text-[11px] font-medium text-[#ECE6D8] hover:text-[#E02530] transition-colors cursor-pointer"
        >
          <span>{expanded ? 'SHOW LESS' : 'LEARN MORE'}</span>
          {expanded ? (
            <Minus className="w-3.5 h-3.5 text-[#E02530]" />
          ) : (
            <Plus className="w-3.5 h-3.5 text-[#E02530]" />
          )}
        </button>

        <div className="flex items-center gap-3">
          {item.number === '08' && (
            <a
              href="/ai-voice-agents-for-business"
              onClick={(e) => {
                e.preventDefault();
                navigate('/ai-voice-agents-for-business');
              }}
              data-cursor-hover="true"
              className="min-h-[44px] inline-flex items-center gap-1 font-mono-label text-[10.5px] font-semibold text-[#E02530] hover:underline"
            >
              <span>FULL PAGE</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          {item.number === '05' && (
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#projects', -20);
              }}
              data-cursor-hover="true"
              className="min-h-[44px] inline-flex items-center gap-1 font-mono-label text-[10.5px] font-semibold text-[#E02530] hover:underline"
            >
              <span>VIEW WORK</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          <a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#pricing', -20);
            }}
            data-cursor-hover="true"
            className="min-h-[44px] inline-flex items-center gap-1 font-mono-label text-[10.5px] font-semibold text-[#E02530] hover:text-[#ECE6D8] transition-colors"
          >
            <span>View package</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function ServicesSection({ walkthrough = false }: { walkthrough?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();

  useHorrorReveal(sectionRef);

  const handleBookConsultation = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    scrollTo('#contact', -20);
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="horror-section-spotlight relative z-10 py-[100px] md:py-[132px]"
    >
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
        {/* Section Headline & Intro */}
        <div className="mb-12 md:mb-14">
          <SectionHeading
            eyebrow="02 / SERVICES"
            firstLine="WHAT WE"
            secondLine="CREATE."
            subtitle="From first impression to automated enquiry, everything your brand needs in one studio."
          />
        </div>

        {/* Sticky Split "WHAT WE DO" Interactive Skull Stage */}
        <ErrorBoundary fallback={null}>
          <StickySplitServicesShowcase walkthrough={walkthrough} />
        </ErrorBoundary>

        {/* Full 8 Service Cards Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
        >
          {SERVICES_DATA.map((service) => (
            <ServiceCard key={service.number} item={service} />
          ))}
        </div>

        {/* Spatial Interfaces & Design Systems Showcase Card */}
        <div
          data-reveal
          className="orion-card-lift mt-12 md:mt-14 relative rounded-[24px] overflow-hidden border border-[#C4121C]/35 bg-[#070709] shadow-[0_24px_70px_rgba(0,0,0,0.94),inset_0_0_28px_rgba(196,18,28,0.12)]"
        >
          <SplatterSideEdge className="absolute left-0 top-0 bottom-0 w-3.5 h-full opacity-75 z-[1]" />
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 p-8 md:p-12 relative z-10">
              <span className="font-mono-label text-[10px] tracking-wider text-[#E02530] uppercase block mb-3">
                APPLE-INSPIRED PRECISION
              </span>
              <h3 className="font-display text-[24px] sm:text-[30px] uppercase text-[#ECE6D8] tracking-tight leading-tight horror-title-glow">
                3D Interactive Digital Architectures
              </h3>
              <p className="mt-4 font-body text-[14.5px] leading-relaxed text-[#A8A398]">
                We engineer glassmorphic spatial interfaces with WebGL, smooth GPU acceleration,
                and micro-interactions calibrated to the millisecond. Every layout is calibrated
                for luxury brand presentation.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5 text-[11px] font-mono-label text-[#ECE6D8]">
                <span className="px-3 py-1 rounded-full bg-[#141417] border border-[rgba(255,255,255,0.08)]">
                  Three.js &amp; WebGL
                </span>
                <span className="px-3 py-1 rounded-full bg-[#141417] border border-[rgba(255,255,255,0.08)]">
                  GSAP Motion Curves
                </span>
                <span className="px-3 py-1 rounded-full bg-[#141417] border border-[rgba(255,255,255,0.08)]">
                  Adaptive 60fps Tier
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 relative h-[260px] sm:h-[340px] lg:h-[400px] overflow-hidden group/device">
              <SafeImage
                src="/images/glass-device-showcase.webp"
                fallbackSrc="/images/glass-device-showcase.png"
                alt="Apple-level Frosted Glass 3D Device Interfaces Floating in Dark Space"
                width={800}
                height={500}
                placeholderGradient="linear-gradient(135deg, #0D0D0F 0%, #141417 50%, #3B080D 100%)"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/device:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0F] via-transparent to-transparent pointer-events-none hidden lg:block" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F] via-transparent to-transparent pointer-events-none lg:hidden" />
            </div>
          </div>
        </div>

        {/* Final Wide CTA Strip Below Grid */}
        <div
          ref={ctaRef}
          data-reveal
          className="mt-12 md:mt-14 orion-glass-card p-8 md:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-[#B3121B]/45"
        >
          <div>
            <span className="font-mono-label text-[10px] text-[#E02530] block mb-2">
              TAILORED DIGITAL STRATEGY
            </span>
            <h3 className="font-display text-[22px] sm:text-[26px] uppercase text-[#ECE6D8] tracking-tight horror-title-glow">
              Not sure what you need?
            </h3>
            <p className="font-body text-[14px] sm:text-[15px] text-[#A8A398] mt-1">
              Let&apos;s map out the exact website, brand system, or AI automation workflow for your
              firm.
            </p>
          </div>

          <PillButton
            variant="primary"
            size="lg"
            href="#contact"
            onClick={handleBookConsultation}
          >
            BOOK A FREE CONSULTATION
          </PillButton>
        </div>
      </div>
    </section>
  );
}
