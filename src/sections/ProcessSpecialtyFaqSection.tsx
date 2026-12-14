import { SEO_FAQS } from '../data/seo-content';
﻿import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Building2, Layers, Sparkles, Plus, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeading } from '../components/SectionHeading';
import { GlassCard } from '../components/GlassCard';
import { SafeImage } from '../components/SafeImage';
import { useHorrorReveal } from '../lib/useHorrorReveal';
import { CardScratchMark, SplatterSideEdge } from '../components/horror/HorrorTextures';

gsap.registerPlugin(ScrollTrigger);

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'We learn your brand, audience and goals.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'UI/UX, brand look and interactive prototypes.',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Fast, responsive build with 3D and motion.',
  },
  {
    number: '04',
    title: 'Launch & Automate',
    description: 'Go live with AI enquiry handling and support.',
  },
];

const SPECIALTY_FEATURES = [
  {
    title: 'Immersive Project Showcases',
    description: 'Full-screen spatial galleries engineered to honour architectural photography and material detail.',
    icon: Building2,
  },
  {
    title: 'Interactive Digital Portfolios',
    description: 'Smooth-scroll monographs and filterable typologies that elevate your studio presentation.',
    icon: Layers,
  },
  {
    title: 'AI-Powered Enquiry Experience',
    description: 'Instant 24/7 voice and WhatsApp consultation capture so no high-value client brief is missed.',
    icon: Sparkles,
  },
];

const FAQ_ITEMS = SEO_FAQS;

export function ProcessSpecialtyFaqSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const processContainerRef = useRef<HTMLDivElement>(null);
  const desktopLineFillRef = useRef<HTMLDivElement>(null);
  const mobileLineFillRef = useRef<HTMLDivElement>(null);
  const [reachedStep, setReachedStep] = useState<number>(1);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useHorrorReveal(wrapperRef);

  useEffect(() => {
    const el = processContainerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setReachedStep(4);
      if (desktopLineFillRef.current) desktopLineFillRef.current.style.width = '100%';
      if (mobileLineFillRef.current) mobileLineFillRef.current.style.height = '100%';
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 78%',
        end: 'bottom 42%',
        scrub: 0.4,
        onUpdate: (self) => {
          const pct = Math.min(1, Math.max(0, self.progress));
          if (desktopLineFillRef.current) {
            desktopLineFillRef.current.style.width = `${(pct * 100).toFixed(1)}%`;
          }
          if (mobileLineFillRef.current) {
            mobileLineFillRef.current.style.height = `${(pct * 100).toFixed(1)}%`;
          }
          const activeCount = Math.max(1, Math.min(4, Math.ceil(pct * 4)));
          setReachedStep((prev) => (prev !== activeCount ? activeCount : prev));
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapperRef} className="relative z-10">
      {/* BLOCK A: HOW WE WORK (#process) */}
      <section id="process" className="horror-section-spotlight py-[120px] md:py-[140px]">
        <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="mb-14 md:mb-20">
            <SectionHeading
              eyebrow="06 / PROCESS"
              firstLine="FROM IDEA TO"
              secondLine="ORBIT."
            />
          </div>

          <div ref={processContainerRef} className="relative">
            {/* Desktop Horizontal Glowing Line */}
            <div
              className="hidden lg:block absolute top-[28px] left-[8%] right-[8%] h-[2px] bg-[rgba(255,255,255,0.08)] rounded-full overflow-hidden"
              aria-hidden="true"
            >
              <div
                ref={desktopLineFillRef}
                className="h-full w-0 rounded-full shadow-[0_0_20px_#E02530]"
                style={{
                  background: 'linear-gradient(90deg, #6E0A10 0%, #B3121B 50%, #E02530 100%)',
                }}
              />
            </div>

            {/* Mobile Vertical Glowing Line */}
            <div
              className="lg:hidden absolute top-6 bottom-6 left-[27px] w-[2px] bg-[rgba(255,255,255,0.08)] rounded-full overflow-hidden"
              aria-hidden="true"
            >
              <div
                ref={mobileLineFillRef}
                className="w-full h-0 rounded-full shadow-[0_0_20px_#E02530]"
                style={{
                  background: 'linear-gradient(180deg, #6E0A10 0%, #B3121B 50%, #E02530 100%)',
                }}
              />
            </div>

            {/* 4 Steps Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
              {PROCESS_STEPS.map((step, index) => {
                const isLit = index < reachedStep;
                return (
                  <div
                    key={step.number}
                    data-reveal
                    className="relative flex lg:flex-col items-start gap-5 lg:gap-6"
                  >
                    {/* Star Node that lights up blood-red when reached */}
                    <div className="relative z-10 lg:mx-auto shrink-0">
                      <div
                        className={`w-14 h-14 rounded-full flex items-center justify-center border transition-all duration-500 ${
                          isLit
                            ? 'bg-[#141417] border-[#E02530] shadow-[0_0_28px_rgba(224,37,48,0.55)] scale-105'
                            : 'bg-[#0D0D0F] border-[rgba(255,255,255,0.1)]'
                        }`}
                      >
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill={isLit ? '#E02530' : 'none'}
                          stroke={isLit ? '#E02530' : '#A8A398'}
                          strokeWidth="1.8"
                          className="transition-all duration-500"
                          aria-hidden="true"
                        >
                          <path d="M12 2L14.8 8.8L22 9.6L16.6 14.4L18.2 21.5L12 17.8L5.8 21.5L7.4 14.4L2 9.6L9.2 8.8L12 2Z" />
                        </svg>
                      </div>
                    </div>

                    {/* Step Card */}
                    <GlassCard
                      className={`flex-1 w-full p-6 sm:p-7 lg:text-center transition-colors duration-500 ${
                        isLit ? 'border-[#E02530]/45' : ''
                      }`}
                    >
                      <span
                        className={`font-mono-label text-[11px] font-bold block mb-2 ${
                          isLit ? 'text-[#E02530]' : 'text-[#A8A398]'
                        }`}
                      >
                        STEP {step.number}
                      </span>
                      <h3 className="font-display text-[18px] sm:text-[20px] uppercase text-[#ECE6D8] tracking-tight mb-2.5">
                        {step.title}
                      </h3>
                      <p className="font-body text-[14.5px] leading-[1.6] text-[#A8A398]">
                        {step.description}
                      </p>
                    </GlassCard>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK B: ARCHITECTURE & INTERIOR SPECIALITY */}
      <section className="horror-section-spotlight py-[60px] md:py-[80px]">
        <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10">
          <div
            data-reveal
            className="relative rounded-[40px] overflow-hidden border border-[#C4121C]/50 bg-[#070709]/96 shadow-[0_32px_90px_rgba(0,0,0,0.96),inset_0_0_48px_rgba(196,18,28,0.16)] p-8 sm:p-12 lg:p-16"
          >
            <SplatterSideEdge className="absolute left-0 top-0 h-full w-4 opacity-55 z-[1]" />
            <CardScratchMark className="absolute -top-2 -right-2 w-20 h-20 opacity-45 z-[1]" />

            {/* Gradient Mesh Background */}
            <div
              className="absolute inset-0 pointer-events-none opacity-85"
              style={{
                background:
                  'radial-gradient(circle at 15% 20%, rgba(196, 18, 28, 0.24) 0%, transparent 50%), radial-gradient(circle at 85% 30%, rgba(92, 6, 11, 0.24) 0%, transparent 48%), radial-gradient(circle at 55% 85%, rgba(255, 42, 54, 0.16) 0%, transparent 55%)',
              }}
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#B3121B]/18 border border-[#E02530]/45 mb-6">
                    <span className="w-2 h-2 rounded-full bg-[#E02530] shadow-[0_0_8px_#E02530]" />
                    <span className="font-mono-label text-[10px] sm:text-[11px] font-semibold text-[#ECE6D8]">
                      BUSINESSES WORLDWIDE
                    </span>
                  </div>

                  <h2
                    className="font-display text-[26px] sm:text-[36px] lg:text-[42px] uppercase text-[#ECE6D8] tracking-[-0.02em] leading-[1.1] max-w-2xl horror-title-glow"
                    style={{ textWrap: 'balance' }}
                  >
                    BUILT FOR BUILT FOR{' '}
                    <span className="text-signature-gradient pr-2">
                      EVERY BUSINESS.
                    </span>
                  </h2>

                  <p className="mt-5 font-body text-[16px] md:text-[17px] leading-[1.68] text-[#A8A398] max-w-2xl">
                    Your projects deserve more than a static gallery grid. We build cinematic project
                    showcases, interactive spatial portfolios, and AI-powered enquiry experiences that turn
                    visitors into high-value clients.
                  </p>

                  {/* Three Feature Mini-Cards */}
                  <div className="mt-8 space-y-3.5">
                    {SPECIALTY_FEATURES.map((feat) => {
                      const Icon = feat.icon;
                      return (
                        <div
                          key={feat.title}
                          className="p-4 sm:p-5 rounded-[20px] bg-[#141417]/85 border border-[rgba(255,255,255,0.08)] hover:border-[#E02530]/45 transition-colors backdrop-blur-xl flex items-start gap-4"
                        >
                          <div className="w-10 h-10 rounded-xl bg-[#B3121B]/18 border border-[#E02530]/40 flex items-center justify-center text-[#E02530] shrink-0 mt-0.5">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="font-body font-semibold text-[15px] sm:text-[16px] text-[#ECE6D8] mb-1">
                              {feat.title}
                            </h3>
                            <p className="font-body text-[13px] sm:text-[13.5px] leading-[1.55] text-[#A8A398]">
                              {feat.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Action Button: SEE ARC STUDIO DEMO */}
                  <div className="mt-8">
                    <a
                      href="https://arc-studio-websitem-ndkv.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-hover="true"
                      className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] text-[#ECE6D8] border border-[#E02530]/55 shadow-[0_0_28px_rgba(179,18,27,0.5)] hover:shadow-[0_0_38px_rgba(224,37,48,0.75)] px-7 py-3.5 font-mono-label text-[12px] font-medium transition-all duration-200"
                    >
                      <span>SEE ARC STUDIO DEMO</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>

                {/* Right Column: 3D Spatial Architectural Showcase Image Container */}
                <div className="lg:col-span-5 relative">
                  <div className="orion-card-lift group relative rounded-[28px] overflow-hidden border border-[rgba(255,255,255,0.1)] bg-[#050506] shadow-[0_24px_60px_rgba(0,0,0,0.9)]">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <SafeImage
                        src="/images/architecture-spatial-showcase.webp"
                        fallbackSrc="/images/architecture-spatial-showcase.png"
                        alt="Spatial Architecture Luxury Pavilion 3D Showcase"
                        width={800}
                        height={600}
                        placeholderGradient="linear-gradient(135deg, #0D0D0F 0%, #141417 50%, #3B080D 100%)"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-transparent to-transparent opacity-75 pointer-events-none" />
                    </div>

                    {/* Interactive Glassmorphism Overlay */}
                    <div className="p-5 bg-[#0D0D0F]/95 backdrop-blur-md border-t border-[rgba(255,255,255,0.08)] flex items-center justify-between gap-4">
                      <div>
                        <span className="font-mono-label text-[10px] text-[#E02530] uppercase tracking-wider block">
                          CASE PREVIEW
                        </span>
                        <span className="font-display text-[14px] text-[#ECE6D8]">
                          ARC STUDIO Â· SPATIAL MONOGRAPH
                        </span>
                      </div>
                      <span className="font-mono-label text-[10px] px-2.5 py-1 rounded-full bg-[#141417] border border-[rgba(255,255,255,0.1)] text-[#A8A398]">
                        3D WEBP
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK C: FAQ ACCORDION */}
      <section id="faq" className="horror-section-spotlight py-[100px] md:py-[120px]">
        <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="FREQUENTLY ASKED QUESTIONS"
                firstLine="CLEAR"
                secondLine="ANSWERS."
                subtitle="Everything you need to know about working with ORION IT SOLUTIONS."
              />
            </div>

            <div className="lg:col-span-7 space-y-4">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    data-reveal
                    className={`relative rounded-[26px] border transition-colors duration-200 overflow-hidden backdrop-blur-xl ${
                      isOpen
                        ? 'bg-[#0F0F13]/96 border-[#FF2A36]/60 shadow-[0_0_36px_rgba(196,18,28,0.28),inset_0_0_24px_rgba(196,18,28,0.14)]'
                        : 'bg-[#070709]/92 border-[#C4121C]/26 hover:border-[#FF2A36]/55'
                    }`}
                  >
                    <SplatterSideEdge className="absolute left-0 top-0 h-full w-2.5 opacity-55" />
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      data-cursor-hover="true"
                      className="w-full px-6 py-5 sm:px-7 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-body font-semibold text-[16px] sm:text-[17px] text-[#F1EBDD] leading-snug">
                        {item.question}
                      </span>
                      <span
                        className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isOpen
                            ? 'bg-[#C4121C] border-[#FF2A36] text-[#F1EBDD] rotate-45 shadow-[0_0_16px_rgba(255,42,54,0.6)]'
                            : 'bg-[#0F0F13] border-[#C4121C]/40 text-[#ABA59A]'
                        }`}
                      >
                        <Plus className="w-4 h-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-1 font-body text-[15px] leading-[1.7] text-[#A8A398] border-t border-[rgba(255,255,255,0.08)]">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
