import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Braces,
  GitBranch,
  MessageCircle,
  Mail,
  CheckCircle2,
  Terminal,
  Laptop,
  Sparkles,
  ChevronDown,
  ArrowUpRight,
  Mic,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { GlassCard } from '../components/GlassCard';
import { PillButton } from '../components/PillButton';
import { SafeImage } from '../components/SafeImage';
import { useSmoothScroll } from '../components/SmoothScrollProvider';
import { useRouter } from '../lib/router';
import { useHorrorReveal } from '../lib/useHorrorReveal';
import { CardScratchMark, InkHandprintMark, SplatterSideEdge } from '../components/horror/HorrorTextures';
import {
  FLOW_NODES,
  AI_FEATURE_CHIPS,
  SAMPLE_JSON_LINES,
  AUTOMATION_WORKFLOWS,
  type AutomationWorkflowItem,
} from '../data/automations';

function LiveJsonLeadCard() {
  const fullText = SAMPLE_JSON_LINES.join('\n');
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setCharCount(fullText.length);
      return;
    }

    let timeoutId: number;
    const tick = () => {
      setCharCount((prev) => {
        if (prev >= fullText.length) {
          timeoutId = window.setTimeout(() => {
            setCharCount(0);
          }, 3200);
          return prev;
        }
        return prev + 2;
      });
    };

    const intervalId = window.setInterval(tick, 32);
    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(timeoutId);
    };
  }, [fullText]);

  const displayedText = fullText.slice(0, charCount);

  return (
    <GlassCard className="p-6 sm:p-7 border-[#B3121B]/40 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[rgba(255,255,255,0.08)]">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#E02530]" aria-hidden="true" />
            <span className="font-mono-label text-[11px] font-semibold text-[#F0EAE0]">
              LIVE LEAD PAYLOAD
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#B3121B]/18 border border-[#E02530]/45 font-mono-label text-[9.5px] font-semibold text-[#F0EAE0]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E02530] animate-pulse" aria-hidden="true" />
            SAMPLE DATA
          </span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#050506]/95 border border-[rgba(255,255,255,0.08)] font-mono text-[12px] sm:text-[12.5px] leading-[1.7] text-[#F0EAE0] overflow-x-auto min-h-[212px]">
          <pre className="m-0 whitespace-pre-wrap break-words">
            <code>
              {displayedText}
              <span className="inline-block w-2 h-4 align-middle bg-[#E02530] ml-0.5 animate-pulse" />
            </code>
          </pre>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[rgba(255,255,255,0.08)] flex items-center justify-between font-mono-label text-[10px] text-[#ABA59A]">
        <span>WEBHOOK STATUS: 200 OK</span>
        <span className="text-[#E02530]">ROUTED TO WHATSAPP &amp; GMAIL</span>
      </div>
    </GlassCard>
  );
}

function WorkflowExpandedDrawer({
  workflow,
  onOpenHazel,
  onOpenGuide,
}: {
  workflow: AutomationWorkflowItem;
  onOpenHazel: () => void;
  onOpenGuide: (e: React.MouseEvent<HTMLElement>) => void;
}) {
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="overflow-hidden border-t border-[rgba(255,255,255,0.08)] bg-[#050506]/95"
    >
      <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Thumbnail / Visual Preview */}
        <div className="lg:col-span-4">
          <div className="relative rounded-xl overflow-hidden border border-[#B3121B]/40 bg-[#08080A] aspect-[16/10] shadow-[0_18px_44px_rgba(0,0,0,0.85)]">
            <SafeImage
              src={workflow.image}
              fallbackSrc={workflow.fallbackImage}
              fallbackTitle={workflow.name}
              alt={workflow.alt}
              width={640}
              height={400}
              className={`w-full h-full ${
                workflow.kind === 'pipeline' ? 'object-cover' : 'object-cover object-top'
              }`}
            />
            <div className="absolute inset-x-0 bottom-0 px-3.5 py-2 bg-[#030304]/88 border-t border-[rgba(255,255,255,0.08)] flex items-center justify-between font-mono-label text-[9.5px]">
              <span className="text-[#ABA59A]">{workflow.footerLabel}</span>
              <span className="text-[#E02530]">{workflow.statusLabel}</span>
            </div>
          </div>
        </div>

        {/* Full Description, Tools & Actions */}
        <div className="lg:col-span-8 flex flex-col justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="px-2.5 py-0.5 rounded bg-[#B3121B]/20 border border-[#E02530]/45 font-mono-label text-[9.5px] font-semibold text-[#F0EAE0]">
                {workflow.badge}
              </span>
              <span className="font-mono-label text-[10px] text-[#ABA59A]">
                TRIGGER: {workflow.trigger}
              </span>
            </div>

            <p className="font-body text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#F0EAE0]/90">
              {workflow.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {workflow.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-2.5 py-1 rounded bg-[#111115] border border-[rgba(255,255,255,0.09)] font-mono-label text-[10px] text-[#ABA59A]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {workflow.voiceAgentId === 'hazel' && (
              <button
                type="button"
                onClick={onOpenHazel}
                data-cursor-hover="true"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] text-[#F0EAE0] border border-[#E02530]/60 font-mono-label text-[10.5px] font-semibold shadow-[0_0_22px_rgba(179,18,27,0.48)] hover:shadow-[0_0_30px_rgba(224,37,48,0.72)] transition-all cursor-pointer"
              >
                <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                <span>TALK TO HAZEL LIVE</span>
              </button>
            )}

            {workflow.liveDemoUrl && (
              <a
                href={workflow.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover="true"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111115] border border-[#B3121B]/55 hover:border-[#E02530] hover:bg-[#B3121B]/16 text-[#F0EAE0] font-mono-label text-[10.5px] font-semibold transition-all"
              >
                <span>OPEN LIVE DEMO</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
              </a>
            )}

            <a
              href="/ai-voice-agents-for-business"
              onClick={onOpenGuide}
              data-cursor-hover="true"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111115] border border-[rgba(255,255,255,0.1)] hover:border-[#E02530]/60 text-[#ABA59A] hover:text-[#F0EAE0] font-mono-label text-[10.5px] font-semibold transition-all"
            >
              <span>AI VOICE AGENTS GUIDE</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function AiSection() {
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [makeImgFailed, setMakeImgFailed] = useState(false);
  const [expandedWorkflowNum, setExpandedWorkflowNum] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const { navigate } = useRouter();

  useHorrorReveal(sectionRef);

  const activeNode = FLOW_NODES.find((n) => n.id === hoveredNodeId) || null;

  const handleBookDemo = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    scrollTo('#contact', -20);
  };

  const handleOpenVoicePage = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    navigate('/ai-voice-agents-for-business');
  };

  const handleOpenHazelPanel = () => {
    const btn = document.querySelector<HTMLButtonElement>(
      'button[aria-label="Talk to Hazel, our AI receptionist"]'
    );
    if (btn) {
      btn.click();
    } else {
      scrollTo('#contact', -20);
    }
  };

  const toggleWorkflowRow = (num: string) => {
    setExpandedWorkflowNum((prev) => (prev === num ? null : num));
  };

  return (
    <section
      id="ai"
      ref={sectionRef}
      className="horror-section-spotlight relative z-10 py-[100px] md:py-[132px]"
    >
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10 relative">
        <InkHandprintMark className="pointer-events-none hidden lg:block absolute right-6 top-6 w-[140px] opacity-25 -rotate-[12deg] z-0" />
        {/* Section Headline */}
        <div className="mb-12 md:mb-14">
          <SectionHeading
            eyebrow="05 / FLAGSHIP AI"
            firstLine="AUTOMATION THAT"
            secondLine="NEVER SLEEPS."
            accentColor="ai"
            subtitle="An AI voice receptionist answers every enquiry, captures the details and notifies you instantly on WhatsApp and Email."
          />
          <div
            className="mt-5 w-28 h-[3px] bg-gradient-to-r from-[#E02530] via-[#B3121B] to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Interactive Make.com Node-Flow Diagram */}
        <div data-reveal>
          <GlassCard
            interactive={false}
            className="p-6 sm:p-8 lg:p-10 border-[#B3121B]/45 shadow-[0_0_50px_rgba(179,18,27,0.14)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[rgba(255,255,255,0.08)]">
              <div className="flex items-center gap-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E02530] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#E02530] shadow-[0_0_10px_#E02530]" />
                </span>
                <span className="font-mono-label text-[11px] sm:text-[12px] font-semibold text-[#F0EAE0]">
                  ACTIVE SCENARIO Â· AI VOICE RECEPTIONIST TO WHATSAPP &amp; GMAIL
                </span>
              </div>

              <span className="font-mono-label text-[10px] text-[#F0EAE0] px-3 py-1 rounded bg-[#B3121B]/18 border border-[#E02530]/45">
                HOVER ANY NODE TO INSPECT STEP
              </span>
            </div>

            <div className="relative w-full overflow-x-auto">
              <div className="min-w-[680px] w-full">
                <svg
                  viewBox="0 0 820 340"
                  className="w-full h-auto select-none overflow-visible"
                  role="img"
                  aria-label="Make.com AI automation scenario diagram: Call Received to Parse JSON to Router splitting into WhatsApp and Email"
                >
                  <defs>
                    <pattern id="makeDotGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                      <circle cx="2" cy="2" r="1" fill="rgba(255,255,255,0.08)" />
                    </pattern>

                    <linearGradient id="linePurpleToPurple" x1="95" y1="170" x2="285" y2="170" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#6E0A10" />
                      <stop offset="100%" stopColor="#E02530" />
                    </linearGradient>

                    <linearGradient id="linePurpleToGreen" x1="285" y1="170" x2="475" y2="170" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#E02530" />
                      <stop offset="100%" stopColor="#F0EAE0" />
                    </linearGradient>

                    <linearGradient id="lineRouterToWhatsApp" x1="475" y1="170" x2="695" y2="92" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#F0EAE0" />
                      <stop offset="100%" stopColor="#E02530" />
                    </linearGradient>

                    <linearGradient id="lineRouterToEmail" x1="475" y1="170" x2="695" y2="248" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#F0EAE0" />
                      <stop offset="100%" stopColor="#B3121B" />
                    </linearGradient>

                    <filter id="pulseGlow" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="4" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  <rect x="0" y="0" width="820" height="340" rx="24" fill="rgba(5, 5, 6, 0.85)" />
                  <rect x="0" y="0" width="820" height="340" rx="24" fill="url(#makeDotGrid)" />

                  <line
                    x1="95"
                    y1="170"
                    x2="285"
                    y2="170"
                    stroke="url(#linePurpleToPurple)"
                    strokeWidth="3"
                    strokeDasharray="6 8"
                    strokeOpacity="0.65"
                  />
                  <motion.circle
                    r="5.5"
                    fill="#E02530"
                    filter="url(#pulseGlow)"
                    animate={{ cx: [95, 285], cy: [170, 170], opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                  />

                  <line
                    x1="285"
                    y1="170"
                    x2="475"
                    y2="170"
                    stroke="url(#linePurpleToGreen)"
                    strokeWidth="3"
                    strokeDasharray="6 8"
                    strokeOpacity="0.65"
                  />
                  <motion.circle
                    r="5.5"
                    fill="#F0EAE0"
                    filter="url(#pulseGlow)"
                    animate={{ cx: [285, 475], cy: [170, 170], opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 1.8, delay: 0.6, repeat: Infinity, ease: 'linear' }}
                  />

                  <path
                    d="M 475 170 C 565 170, 595 92, 695 92"
                    fill="none"
                    stroke="url(#lineRouterToWhatsApp)"
                    strokeWidth="3"
                    strokeDasharray="6 8"
                    strokeOpacity="0.75"
                  />
                  <motion.circle
                    r="5.5"
                    fill="#E02530"
                    filter="url(#pulseGlow)"
                    animate={{ cx: [475, 545, 615, 695], cy: [170, 155, 106, 92], opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 1.8, delay: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                  />

                  <path
                    d="M 475 170 C 565 170, 595 248, 695 248"
                    fill="none"
                    stroke="url(#lineRouterToEmail)"
                    strokeWidth="3"
                    strokeDasharray="6 8"
                    strokeOpacity="0.75"
                  />
                  <motion.circle
                    r="5.5"
                    fill="#B3121B"
                    filter="url(#pulseGlow)"
                    animate={{ cx: [475, 545, 615, 695], cy: [170, 185, 234, 248], opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 1.8, delay: 1.35, repeat: Infinity, ease: 'easeInOut' }}
                  />

                  <g transform="translate(576, 114)">
                    <rect x="-18" y="-10" width="36" height="20" rx="10" fill="#08080A" stroke="#E02530" strokeWidth="1" />
                    <text x="0" y="3.5" textAnchor="middle" fill="#F0EAE0" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                      1ST
                    </text>
                  </g>

                  <g transform="translate(576, 226)">
                    <rect x="-18" y="-10" width="36" height="20" rx="10" fill="#08080A" stroke="#B3121B" strokeWidth="1" />
                    <text x="0" y="3.5" textAnchor="middle" fill="#F0EAE0" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                      2ND
                    </text>
                  </g>

                  {FLOW_NODES.map((node) => {
                    const isHovered = hoveredNodeId === node.id;
                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.x}, ${node.y})`}
                        onMouseEnter={() => setHoveredNodeId(node.id)}
                        onMouseLeave={() => setHoveredNodeId(null)}
                        onClick={() => setHoveredNodeId((prev) => (prev === node.id ? null : node.id))}
                        className="cursor-pointer"
                      >
                        <circle
                          r={isHovered ? 50 : 42}
                          fill={node.color}
                          fillOpacity={isHovered ? 0.28 : 0.14}
                          style={{ transition: 'all 0.25s ease' }}
                        />
                        <circle
                          r={isHovered ? 36 : 32}
                          fill="#08080A"
                          stroke={node.color}
                          strokeWidth={isHovered ? 3 : 2.2}
                          style={{ transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)' }}
                        />
                        <circle
                          r={isHovered ? 26 : 23}
                          fill={node.color}
                          fillOpacity="0.22"
                          style={{ transition: 'all 0.25s ease' }}
                        />

                        {node.iconType === 'json' && (
                          <text x="0" y="6" textAnchor="middle" fill="#F0EAE0" fontSize="17" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                            {'{ }'}
                          </text>
                        )}

                        {node.iconType === 'router' && (
                          <g stroke="#F0EAE0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
                            <path d="M-9 0 H2 M2 0 L8 -7 M2 0 L8 7" />
                            <polyline points="5 -8 9 -7 8 -3" />
                            <polyline points="5 8 9 7 8 3" />
                          </g>
                        )}

                        {node.iconType === 'whatsapp' && (
                          <path
                            transform="translate(-10, -10) scale(0.85)"
                            fill="#F0EAE0"
                            d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.359 5.016L2 22l5.156-1.359c1.484.813 3.172 1.25 4.875 1.25 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2z"
                          />
                        )}

                        {node.iconType === 'email' && (
                          <g stroke="#F0EAE0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
                            <rect x="-10" y="-7" width="20" height="14" rx="2.5" />
                            <path d="M-9 -6 L0 1 L9 -6" />
                          </g>
                        )}

                        <g transform="translate(22, -22)">
                          <circle r="10" fill="#050506" stroke={node.color} strokeWidth="1.5" />
                          <text x="0" y="3" textAnchor="middle" fill="#F0EAE0" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                            {node.stepNumber}
                          </text>
                        </g>

                        <text x="0" y="54" textAnchor="middle" fill="#F0EAE0" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700" letterSpacing="0.08em">
                          {node.title}
                        </text>
                        <text x="0" y="70" textAnchor="middle" fill="#ABA59A" fontSize="10" fontFamily="Inter, sans-serif">
                          {node.caption}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            <div className="mt-5 min-h-[54px] p-4 rounded-2xl bg-[#050506]/90 border border-[rgba(255,255,255,0.08)] flex items-center justify-between gap-4">
              <AnimatePresence mode="wait">
                {activeNode ? (
                  <motion.div
                    key={activeNode.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="flex flex-wrap items-center gap-3 text-[13.5px]"
                  >
                    <span className="px-2.5 py-0.5 rounded font-mono-label text-[10px] font-bold bg-[#B3121B] text-[#F0EAE0] border border-[#E02530]/45">
                      NODE {activeNode.stepNumber} Â· {activeNode.title}
                    </span>
                    <span className="font-body text-[#F0EAE0]/90">{activeNode.tooltip}</span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="default-hint"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2.5 font-body text-[13.5px] text-[#ABA59A]"
                  >
                    <Sparkles className="w-4 h-4 text-[#E02530] shrink-0" aria-hidden="true" />
                    <span>
                      Hover or tap any node above to inspect how voice calls are parsed and routed in
                      real time.
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </GlassCard>
        </div>

        {/* Below Diagram: 3D Neural Voice Sphere + Live JSON Lead Card + Make.com Proof */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div
              data-reveal
              className="orion-card-lift group relative rounded-[24px] overflow-hidden border border-[#B3121B]/45 bg-[#08080A] shadow-[0_20px_50px_rgba(0,0,0,0.88)]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <SafeImage
                  src="/images/ai-voice-neural-sphere.webp"
                  fallbackSrc="/images/ai-voice-neural-sphere.png"
                  fallbackTitle="Hazel 3D Neural Audio Core"
                  alt="Autonomous AI Neural Voice Sphere 3D Visual"
                  width={800}
                  height={450}
                  placeholderGradient="linear-gradient(135deg, #08080A 0%, #111115 50%, #3B080D 100%)"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-transparent to-transparent opacity-85 pointer-events-none" />
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded bg-[#08080A]/85 backdrop-blur-md border border-[#E02530]/45 font-mono-label text-[10px] text-[#F0EAE0]">
                  <span className="w-2 h-2 rounded-full bg-[#E02530] animate-ping" aria-hidden="true" />
                  <span>HAZEL 3D NEURAL AUDIO CORE</span>
                </div>
              </div>
              <div className="p-4 sm:p-5 bg-[#08080A]/95 backdrop-blur-md border-t border-[rgba(255,255,255,0.08)] flex items-center justify-between text-xs font-mono-label text-[#ABA59A]">
                <span>STREAMING LATENCY: &lt; 380MS</span>
                <span className="text-[#E02530]">VAPI DUAL-SPEECH ACTIVE</span>
              </div>
            </div>

            <div data-reveal>
              <LiveJsonLeadCard />
            </div>
          </div>

          <div data-reveal className="lg:col-span-6">
            <GlassCard className="p-6 sm:p-7 border-[#B3121B]/40 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-[rgba(255,255,255,0.08)]">
                  <div className="flex items-center gap-2">
                    <Laptop className="w-4 h-4 text-[#E02530]" aria-hidden="true" />
                    <span className="font-mono-label text-[11px] font-semibold text-[#F0EAE0]">
                      PRODUCTION SCENARIO PROOF
                    </span>
                  </div>
                  <span className="font-mono-label text-[10px] text-[#E02530]">
                    BUILT WITH MAKE.COM
                  </span>
                </div>

                <div className="group/make relative rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.1)] bg-[#050506] aspect-[16/9]">
                  <div className="h-7 px-3 bg-[#111115] border-b border-[rgba(255,255,255,0.08)] flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
                      <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
                      <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
                    </div>
                    <span className="font-mono-label text-[9px] text-[#ABA59A] lowercase">
                      eu2.make.com/orion-ai-voice-pipeline
                    </span>
                    <span className="w-6" />
                  </div>

                  <div className="relative w-full h-[calc(100%-1.75rem)] overflow-hidden">
                    {!makeImgFailed ? (
                      <SafeImage
                        src="/images/automation-make.webp"
                        fallbackSrc="/images/automation-make.png"
                        fallbackTitle="Built with Make.com â€” ORION AI Voice Receptionist Scenario"
                        alt="Built with Make.com â€” ORION AI Voice Receptionist Scenario"
                        width={640}
                        height={360}
                        onError={() => setMakeImgFailed(true)}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/make:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#050506] via-[#111115] to-[#2E070B] flex flex-col items-center justify-center p-6 transition-transform duration-700 ease-out group-hover/make:scale-110 relative">
                        <div className="flex items-center gap-4 sm:gap-6">
                          <div className="w-12 h-12 rounded-full bg-[#B3121B]/25 border-2 border-[#B3121B] flex items-center justify-center text-[#F0EAE0] shadow-[0_0_20px_rgba(179,18,27,0.5)]">
                            <Braces className="w-5 h-5" />
                          </div>
                          <div className="w-8 h-0.5 border-t-2 border-dashed border-[#E02530]" />
                          <div className="w-12 h-12 rounded-full bg-[#E02530]/25 border-2 border-[#E02530] flex items-center justify-center text-[#F0EAE0] shadow-[0_0_20px_rgba(224,37,48,0.5)]">
                            <Braces className="w-5 h-5" />
                          </div>
                          <div className="w-8 h-0.5 border-t-2 border-dashed border-[#F0EAE0]" />
                          <div className="w-12 h-12 rounded-full bg-[#F0EAE0]/15 border-2 border-[#F0EAE0] flex items-center justify-center text-[#F0EAE0] shadow-[0_0_20px_rgba(236,230,216,0.3)]">
                            <GitBranch className="w-5 h-5" />
                          </div>
                          <div className="flex flex-col gap-3">
                            <div className="w-10 h-10 rounded-full bg-[#E02530]/25 border-2 border-[#E02530] flex items-center justify-center text-[#F0EAE0]">
                              <MessageCircle className="w-4 h-4" />
                            </div>
                            <div className="w-10 h-10 rounded-full bg-[#B3121B]/25 border-2 border-[#B3121B] flex items-center justify-center text-[#F0EAE0]">
                              <Mail className="w-4 h-4" />
                            </div>
                          </div>
                        </div>
                        <span className="mt-4 font-mono-label text-[10px] text-[#F0EAE0]/90 px-3 py-1 rounded bg-black/50 border border-white/10">
                          Built with Make.com Â· ElevenLabs + WhatsApp + Gmail
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[rgba(255,255,255,0.08)] flex items-center justify-between font-mono-label text-[10px] text-[#ABA59A]">
                <span>VERIFIED WORKFLOW ARCHITECTURE</span>
                <span className="text-[#E02530]">hover to zoom</span>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* 6 Feature Chips */}
        <div data-reveal className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {AI_FEATURE_CHIPS.map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#08080A] border border-[#B3121B]/45 font-mono-label text-[11px] text-[#F0EAE0] shadow-[0_0_20px_rgba(179,18,27,0.14)]"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#E02530] shrink-0" aria-hidden="true" />
              {chip}
            </span>
          ))}
        </div>

        {/* AUTOMATION & AI VOICE WORKFLOWS â€” DARK TABLE PANEL */}
        <div className="mt-20 pt-14 border-t border-[rgba(255,255,255,0.08)]">
          <div data-reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#B3121B]/18 border border-[#E02530]/45 font-mono-label text-[10.5px] text-[#F0EAE0] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E02530] shadow-[0_0_8px_#E02530]" aria-hidden="true" />
                CUSTOM DIGITAL ASSISTANTS &amp; PIPELINES
              </div>
              <h3 className="font-display text-[28px] sm:text-[38px] uppercase text-[#F0EAE0] tracking-tight leading-tight horror-title-glow">
                Automation &amp; <span className="text-signature-gradient">Workflows.</span>
              </h3>
              <div
                className="mt-3 w-24 h-[3px] bg-gradient-to-r from-[#E02530] via-[#B3121B] to-transparent"
                aria-hidden="true"
              />
              <p className="mt-4 font-body text-[15px] sm:text-[16px] text-[#ABA59A] max-w-2xl">
                Trained on domain intelligence, custom conversational scripts, and real-time CRM appointment scheduling.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-[#08080A]/95 border border-[#B3121B]/50">
                <span className="w-2 h-2 rounded-full bg-[#E02530]" aria-hidden="true" />
                <span className="font-mono-label text-[11px] font-semibold text-[#F0EAE0]">
                  {AUTOMATION_WORKFLOWS.length} Workflows
                </span>
              </div>

              <a
                href="/ai-voice-agents-for-business"
                onClick={handleOpenVoicePage}
                data-cursor-hover="true"
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#111115] border border-[#B3121B]/55 hover:bg-[#B3121B]/18 hover:border-[#E02530] font-mono-label text-[10.5px] font-semibold text-[#F0EAE0] transition-all"
              >
                <span>AI VOICE AGENTS FOR BUSINESS GUIDE</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* DESKTOP DARK TABLE PANEL (md+) */}
          <div
            className="horror-table-panel hidden md:block relative rounded-2xl overflow-hidden border border-[#C4121C]/35 bg-[#060608]/98 backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.96),inset_0_0_32px_rgba(196,18,28,0.12)]"
          >
            <SplatterSideEdge className="absolute left-0 top-12 bottom-0 w-3 h-[calc(100%-3rem)] opacity-75 z-[1]" />
            <CardScratchMark className="absolute bottom-2 right-2 w-12 h-12 opacity-45 z-[1]" />

            {/* Blood-Red Header Row */}
            <div
              className="relative z-10 grid grid-cols-12 items-center gap-4 px-6 py-3.5 border-b border-[#FF2A36]/55 font-mono-label text-[11px] font-semibold text-[#F1EBDD] tracking-[0.14em]"
              style={{
                background: 'linear-gradient(90deg, #5C060B 0%, #C4121C 52%, #5C060B 100%)',
              }}
              role="row"
            >
              <div className="col-span-1">NO.</div>
              <div className="col-span-3">WORKFLOW</div>
              <div className="col-span-3">TRIGGER</div>
              <div className="col-span-2">TOOLS</div>
              <div className="col-span-3">OUTCOME</div>
            </div>

            <div className="divide-y divide-[rgba(255,255,255,0.08)]">
              {AUTOMATION_WORKFLOWS.map((workflow) => {
                const isExpanded = expandedWorkflowNum === workflow.number;
                const drawerId = `workflow-drawer-${workflow.number}`;

                return (
                  <div
                    key={workflow.number}
                    className={`horror-table-row transition-all duration-200 ${
                      isExpanded
                        ? 'bg-[#B3121B]/[0.08] shadow-[inset_0_0_32px_rgba(179,18,27,0.18)]'
                        : 'hover:bg-[#B3121B]/[0.07] hover:shadow-[inset_0_0_28px_rgba(179,18,27,0.16)]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleWorkflowRow(workflow.number)}
                      aria-expanded={isExpanded}
                      aria-controls={drawerId}
                      data-cursor-hover="true"
                      className="w-full grid grid-cols-12 items-center gap-4 px-6 py-4 text-left min-h-[56px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E02530]"
                    >
                      {/* NO. */}
                      <span className="col-span-1 font-mono-label text-[14px] font-bold text-[#E02530] tabular-nums">
                        {workflow.number}
                      </span>

                      {/* WORKFLOW */}
                      <span className="col-span-3 flex items-center gap-2 min-w-0 pr-2">
                        <span className="min-w-0">
                          <span className="font-display text-[16px] lg:text-[17px] uppercase text-[#F0EAE0] tracking-tight block truncate">
                            {workflow.name}
                          </span>
                          <span className="font-mono-label text-[9.5px] text-[#E02530] block">
                            {workflow.badge}
                          </span>
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#E02530] shrink-0 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>

                      {/* TRIGGER */}
                      <span className="col-span-3 font-body text-[13.5px] text-[#ABA59A] pr-2">
                        {workflow.trigger}
                      </span>

                      {/* TOOLS */}
                      <span className="col-span-2 flex flex-wrap gap-1 pr-2">
                        {workflow.tools.slice(0, 2).map((tool) => (
                          <span
                            key={tool}
                            className="px-2 py-0.5 rounded bg-[#111115] border border-[rgba(255,255,255,0.09)] font-mono-label text-[9px] text-[#F0EAE0]/90"
                          >
                            {tool}
                          </span>
                        ))}
                        {workflow.tools.length > 2 && (
                          <span className="px-1.5 py-0.5 rounded bg-[#111115] border border-[rgba(255,255,255,0.08)] font-mono-label text-[9px] text-[#ABA59A]">
                            +{workflow.tools.length - 2}
                          </span>
                        )}
                      </span>

                      {/* OUTCOME */}
                      <span className="col-span-3 font-body text-[13px] text-[#F0EAE0]/85 leading-snug">
                        {workflow.outcome}
                      </span>
                    </button>

                    <div id={drawerId}>
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <WorkflowExpandedDrawer
                            workflow={workflow}
                            onOpenHazel={handleOpenHazelPanel}
                            onOpenGuide={handleOpenVoicePage}
                          />
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* MOBILE STACKED DARK CARDS (< md) */}
          <div className="md:hidden space-y-4">
            {AUTOMATION_WORKFLOWS.map((workflow) => {
              const isExpanded = expandedWorkflowNum === workflow.number;
              const mobileDrawerId = `workflow-mobile-drawer-${workflow.number}`;

              return (
                <div
                  key={workflow.number}
                  className={`horror-table-row rounded-2xl overflow-hidden border transition-colors bg-[#08080A]/96 ${
                    isExpanded
                      ? 'border-[#E02530]/60 shadow-[0_0_28px_rgba(179,18,27,0.22)]'
                      : 'border-[rgba(255,255,255,0.09)]'
                  }`}
                >
                  <div
                    className="h-1 w-full bg-gradient-to-r from-[#6E0A10] via-[#E02530] to-[#6E0A10]"
                    aria-hidden="true"
                  />

                  <button
                    type="button"
                    onClick={() => toggleWorkflowRow(workflow.number)}
                    aria-expanded={isExpanded}
                    aria-controls={mobileDrawerId}
                    className="w-full p-5 text-left cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-baseline gap-3 min-w-0">
                        <span className="font-mono-label text-[15px] font-bold text-[#E02530] tabular-nums shrink-0">
                          {workflow.number}
                        </span>
                        <div className="min-w-0">
                          <h4 className="font-display text-[19px] uppercase text-[#F0EAE0] tracking-tight leading-snug">
                            {workflow.name}
                          </h4>
                          <span className="font-mono-label text-[9.5px] text-[#E02530] block mt-0.5">
                            {workflow.badge}
                          </span>
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#E02530] shrink-0 mt-1 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="space-y-2.5 pt-3 border-t border-[rgba(255,255,255,0.07)]">
                      <div>
                        <span className="font-mono-label text-[9.5px] text-[#E02530] block">
                          TRIGGER
                        </span>
                        <span className="font-body text-[13px] text-[#ABA59A]">
                          {workflow.trigger}
                        </span>
                      </div>

                      <div>
                        <span className="font-mono-label text-[9.5px] text-[#E02530] block mb-1">
                          TOOLS
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {workflow.tools.map((tool) => (
                            <span
                              key={tool}
                              className="px-2 py-0.5 rounded bg-[#111115] border border-[rgba(255,255,255,0.08)] font-mono-label text-[9.5px] text-[#F0EAE0]/90"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="font-mono-label text-[9.5px] text-[#E02530] block">
                          OUTCOME
                        </span>
                        <span className="font-body text-[13px] text-[#F0EAE0]/90">
                          {workflow.outcome}
                        </span>
                      </div>
                    </div>
                  </button>

                  <div id={mobileDrawerId}>
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <WorkflowExpandedDrawer
                          workflow={workflow}
                          onOpenHazel={handleOpenHazelPanel}
                          onOpenGuide={handleOpenVoicePage}
                        />
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section Bottom CTA */}
        <div
          data-reveal
          className="mt-12 orion-glass-card p-8 md:p-10 border-[#B3121B]/45 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-[0_0_45px_rgba(179,18,27,0.16)]"
        >
          <div>
            <span className="font-mono-label text-[10px] text-[#E02530] block mb-2">
              ZERO-TOUCH LEAD CAPTURE
            </span>
            <h3 className="font-display text-[20px] sm:text-[24px] uppercase text-[#F0EAE0] tracking-tight horror-title-glow">
              WANT THIS FOR YOUR BUSINESS?
            </h3>
            <p className="font-body text-[14px] sm:text-[15px] text-[#ABA59A] mt-1">
              Deploy a 24/7 AI voice receptionist that qualifies callers and sends instant WhatsApp
              &amp; Email summaries.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <PillButton
              variant="secondary"
              size="lg"
              href="/ai-voice-agents-for-business"
              onClick={handleOpenVoicePage}
            >
              EXPLORE AI VOICE AGENTS
            </PillButton>
            <PillButton
              variant="primary"
              size="lg"
              href="#contact"
              onClick={handleBookDemo}
            >
              BOOK AN AI DEMO
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
