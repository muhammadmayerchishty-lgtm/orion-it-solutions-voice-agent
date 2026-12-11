import { SEO_FAQS } from '../data/seo-content';
﻿import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Bot,
  Building2,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Cpu,
  GitBranch,
  Layers,
  Mail,
  MessageCircle,
  Mic,
  PhoneCall,
  Plus,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Utensils,
  Briefcase,
  Workflow,
  Zap,
} from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { PillButton } from '../components/PillButton';
import { SafeImage } from '../components/SafeImage';
import { SectionHeading } from '../components/SectionHeading';
import { useSmoothScroll } from '../components/SmoothScrollProvider';
import { VOICE_AGENTS_SHOWCASE } from '../data/voiceAgents';
import { useRouter } from '../lib/router';
import { WHATSAPP_APPOINTMENT_URL } from '../sections/ContactSection';
import { PricingSection } from '../sections/PricingSection';
import { PROJECTS_LIST } from '../data/projects';
import {
  CardScratchMark,
  HeroClawHands,
  SplatterSideEdge,
} from '../components/horror/HorrorTextures';

const BENEFITS = [
  {
    number: '01',
    title: '24/7 Instant Answering',
    description:
      'Every inbound voice inquiry is answered in real time across evenings, weekends, and peak hoursâ€”never sent to hold music or voicemail.',
    accent: '#E02530',
    icon: Clock,
  },
  {
    number: '02',
    title: 'Structured Lead Capture',
    description:
      'Callers are guided through calm questions that capture their name, phone number, project requirement, and preferred booking window.',
    accent: '#B3121B',
    icon: Zap,
  },
  {
    number: '03',
    title: 'End-to-End Automation',
    description:
      'Finished calls parse into structured JSON automatically via Make.com to notify your team on WhatsApp Business Cloud and Gmail.',
    accent: '#E02530',
    icon: Workflow,
  },
  {
    number: '04',
    title: 'Never Miss a Customer Call',
    description:
      'During busy afternoons or simultaneous enquiries, your digital receptionist handles parallel conversations consistently with zero drop-off.',
    accent: '#B3121B',
    icon: PhoneCall,
  },
];

const CORE_FEATURES = [
  {
    title: 'Appointment & Viewing Booking',
    description:
      'Captures preferred dates, consultation types, and caller availability so your team confirms bookings immediately or connects calendar workflows on request.',
    bullets: [
      'Collects preferred day, slot, and enquiry type',
      'Confirms next steps clearly before ending the call',
      'Calendar integrations available on request',
    ],
    icon: CalendarCheck2,
    accent: '#E02530',
  },
  {
    title: 'Domain-Trained Lead Qualification',
    description:
      'Trained on your real service catalog, property portfolios, or clinic FAQs to answer buyer questions accurately and flag high-intent leads early.',
    bullets: [
      'Natural turn-taking with ultra-low latency',
      'Custom prompts aligned to your brand tone',
      'Prioritizes urgent requests cleanly',
    ],
    icon: Bot,
    accent: '#B3121B',
  },
  {
    title: 'Structured CRM & Pipeline Hand-Off',
    description:
      'Turns spoken conversations into clean JSON recordsâ€”caller name, contact details, urgency, and full transcriptâ€”ready for executive follow-up.',
    bullets: [
      'Standardized payload passed via webhooks',
      'Organized transcripts for warm follow-up',
      'CRM connectors available on request',
    ],
    icon: Cpu,
    accent: '#E02530',
  },
  {
    title: 'Instant WhatsApp & Email Dispatch',
    description:
      'Routes validated caller summaries directly into WhatsApp Business Cloud alerts and Gmail notifications seconds after a customer finishes speaking.',
    bullets: [
      'Dual-branch automation via Make.com router',
      'Mobile-ready WhatsApp alerts for teams',
      'Audit-ready Gmail lead logs with full context',
    ],
    icon: MessageCircle,
    accent: '#B3121B',
  },
];

const INDUSTRIES = [
  {
    name: 'Real Estate & Property Developers',
    relevance:
      'Qualify buyer budgets, answer DHA or masterplan project questions, and schedule private property viewings around the clock using personas like Ivy and Livi.',
    agentRef: 'Featured Personas: Ivy & Livi',
    icon: Building2,
    accent: '#E02530',
  },
  {
    name: 'Aesthetic Clinics & Medspas',
    relevance:
      'Answer treatment FAQs discreetly, collect skin and aesthetic consultation goals, and organize patient intake slots smoothly with clinic agents like Glow Theory.',
    agentRef: 'Featured Persona: Glow Theory',
    icon: Stethoscope,
    accent: '#B3121B',
  },
  {
    name: 'Restaurants, Bakeries & Catering',
    relevance:
      'Capture custom cake requests, table reservations, and event catering enquiries during service rushes without pulling kitchen or front-desk staff away from guests.',
    agentRef: 'Featured Persona: BakeBrief Phone Agent',
    icon: Utensils,
    accent: '#E02530',
  },
  {
    name: 'Creative Studios & Service Agencies',
    relevance:
      'Greet prospective brand clients professionally, explain core web or design retainers, score project readiness, and route qualified briefs straight to the team.',
    agentRef: 'Featured Personas: Hazel & Riley',
    icon: Briefcase,
    accent: '#B3121B',
  },
];

const INTEGRATIONS = [
  {
    name: 'Vapi',
    role: 'Live Voice Agent Runtime',
    status: 'IMPLEMENTED IN PRODUCTION',
    statusColor: '#E02530',
    description:
      'Powers Hazelâ€™s live voice session orchestration with responsive turn detection and low-latency dialogue.',
    icon: Mic,
  },
  {
    name: 'ElevenLabs',
    role: 'Voice Synthesis Stack',
    status: 'SUPPORTED WORKFLOW STACK',
    statusColor: '#E02530',
    description:
      'Delivers warm neural speech and voice webhook triggers paired with ORIONâ€™s structured JSON extraction pipeline.',
    icon: Sparkles,
  },
  {
    name: 'Make.com',
    role: 'Automation Router',
    status: 'IMPLEMENTED ARCHITECTURE',
    statusColor: '#E02530',
    description:
      'Parses finished call payloads into JSON and routes multi-branch alerts to WhatsApp Business Cloud and email.',
    icon: GitBranch,
  },
  {
    name: 'Gmail',
    role: 'Executive Email Summaries',
    status: 'IMPLEMENTED VIA MAKE.COM',
    statusColor: '#E02530',
    description:
      'Delivers formatted enquiry briefs with caller details, requested date, and conversation transcript straight to your inbox.',
    icon: Mail,
  },
  {
    name: 'CRM & Calendar Extensions',
    role: 'Extended Business Connectors',
    status: 'AVAILABLE ON REQUEST',
    statusColor: '#A8A398',
    description:
      'Two-way calendar sync, custom CRM connectors, or regional telephony trunks for Pakistan and UAE are available on request.',
    icon: Layers,
  },
];

const IMPLEMENTATION_STEPS = [
  {
    step: '01',
    title: 'Discovery & Call Mapping',
    description:
      'We audit your common customer questions, booking rules, and lead qualification criteria to design a tailored conversation flow.',
  },
  {
    step: '02',
    title: 'Persona & Knowledge Setup',
    description:
      'We configure the voice persona, greeting tone, guardrails, and verified business FAQs so every answer stays accurate.',
  },
  {
    step: '03',
    title: 'WhatsApp & Email Wiring',
    description:
      'We connect Make.com webhooks, JSON parsing, WhatsApp alerts, and Gmail summariesâ€”plus CRM or calendar extensions on request.',
  },
  {
    step: '04',
    title: 'Testing & Handover',
    description:
      'We test latency, accents, and edge cases with your team before launch, backed by clear documentation and optional monthly care.',
  },
];

const VOICE_AGENT_FAQS = SEO_FAQS;

const CASE_STUDY_DOMAINS = [
  { domain: 'decoriumzone.com', label: 'Live Client Project' },
  { domain: 'orion-ivy-realestate-3d.vercel.app', label: 'Interactive Demo Â· Ivy AI Voice Agent' },
  { domain: 'livi-developers-sm8p.vercel.app', label: 'Interactive Demo Â· Livi AI Voice Agent' },
  { domain: 'shafique-properties-dha.vercel.app', label: 'Showcase Demo Â· Real Estate Portal' },
  { domain: 'marwa-real-estate-orion.vercel.app', label: 'Showcase Demo Â· Property Portfolio' },
];

export function AiVoiceAgentsPage() {
  const { navigate } = useRouter();
  const { scrollTo } = useSmoothScroll();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const featuredAgents = useMemo(() => {
    const order = ['hazel', 'ivy', 'livi', 'glow-theory'];
    return order
      .map((id) => VOICE_AGENTS_SHOWCASE.find((item) => item.id === id))
      .filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, []);

  const featuredProjects = useMemo(() => {
    return CASE_STUDY_DOMAINS.map((meta) => {
      const project = PROJECTS_LIST.find((p) => p.domain === meta.domain);
      return project ? { ...project, statusBadge: meta.label } : null;
    }).filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, []);

  const handleOpenHazelPanel = () => {
    const btn = document.querySelector<HTMLButtonElement>(
      'button[aria-label="Talk to Hazel, our AI receptionist"]'
    );
    if (btn) {
      btn.click();
    } else {
      navigate('/#ai');
    }
  };

  return (
    <div className="relative z-10 overflow-x-hidden">
      {/* a. HERO SECTION */}
      <section
        id="voice-hero"
        className="horror-section-spotlight relative pt-[128px] md:pt-[152px] pb-[72px] md:pb-[96px]"
      >
        <HeroClawHands />
        <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10">
          {/* Breadcrumb / Back to Hub */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              data-cursor-hover="true"
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D0D0F] border border-[rgba(255,255,255,0.1)] hover:border-[#E02530]/60 font-mono-label text-[10.5px] text-[#A8A398] hover:text-[#ECE6D8] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
              <span>BACK TO ORION STUDIO HOME</span>
            </a>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#B3121B]/18 border border-[#E02530]/45 font-mono-label text-[10.5px] text-[#ECE6D8]">
              <span className="w-2 h-2 rounded-full bg-[#E02530] animate-pulse" aria-hidden="true" />
              <span>24/7 CONVERSATIONAL VOICE ARCHITECTURE</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="inline-flex items-center gap-2.5 mb-5">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#E02530] shadow-[0_0_10px_#E02530]"
                  aria-hidden="true"
                />
                <span className="font-mono-label text-[11px] md:text-[12px] text-[#A8A398] font-medium">
                  DEDICATED SOLUTION Â· PAKISTAN &amp; UAE
                </span>
              </div>

              {/* Page's Single H1 */}
              <h1
                className="horror-distressed-title font-display uppercase tracking-[-0.025em] leading-[1.05] text-[#F1EBDD] horror-title-glow"
                style={{
                  fontSize: 'clamp(1.95rem, 4.3vw, 3.85rem)',
                  textWrap: 'balance',
                }}
              >
                AI Voice Agents for Business That{' '}
                <span className="text-[#FF2A36] pr-1">
                  Never Miss a Customer Call
                </span>
              </h1>

              <p className="mt-6 font-body text-[17px] md:text-[19px] leading-[1.65] text-[#A8A398] max-w-2xl">
                Turn missed enquiries into qualified consultations. ORION IT SOLUTIONS builds
                natural-sounding AI voice receptionists that answer customer calls 24/7, qualify
                project requirements, capture appointments, and dispatch instant summaries to your
                WhatsApp and Gmail.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <PillButton
                  variant="primary"
                  size="lg"
                  href="/#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/#contact');
                  }}
                >
                  Book a Free Consultation
                </PillButton>

                <PillButton
                  variant="secondary"
                  size="lg"
                  href="#live-demos"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#live-demos', -24);
                  }}
                >
                  Explore Live Demos
                </PillButton>
              </div>

              {/* Compact Trust & Architecture Strip */}
              <div className="mt-9 pt-7 border-t border-[rgba(255,255,255,0.08)] w-full grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-[#0D0D0F]/95 border border-[rgba(255,255,255,0.08)]">
                  <div className="font-mono-label text-[10px] text-[#E02530]">AVAILABILITY</div>
                  <div className="font-display text-[18px] text-[#ECE6D8] mt-1">
                    24/7 Reception
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-[#0D0D0F]/95 border border-[rgba(255,255,255,0.08)]">
                  <div className="font-mono-label text-[10px] text-[#E02530]">WORKFLOW DISPATCH</div>
                  <div className="font-display text-[18px] text-[#ECE6D8] mt-1">
                    WhatsApp &amp; Email
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-[#0D0D0F]/95 border border-[rgba(255,255,255,0.08)]">
                  <div className="font-mono-label text-[10px] text-[#E02530]">MARKETS SERVED</div>
                  <div className="font-display text-[18px] text-[#ECE6D8] mt-1">
                    Pakistan &amp; UAE
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Right Visual Frame (priority eager-loaded) */}
            <div className="lg:col-span-5">
              <GlassCard className="p-4 sm:p-5 border-[#B3121B]/45 shadow-[0_24px_70px_rgba(179,18,27,0.18)]">
                <div className="relative rounded-[24px] overflow-hidden border border-[rgba(255,255,255,0.08)] bg-[#050506] aspect-[16/11]">
                  <SafeImage
                    src="/images/ai-voice-neural-sphere.webp"
                    fallbackSrc="/images/ai-voice-neural-sphere.png"
                    alt="ORION Neural AI Voice Agent Architecture Sphere for 24/7 Business Call Handling"
                    width={800}
                    height={550}
                    priority
                    placeholderGradient="linear-gradient(135deg, #0D0D0F 0%, #141417 50%, #3B080D 100%)"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-transparent to-transparent opacity-85 pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                    <div>
                      <span className="font-mono-label text-[9.5px] text-[#E02530] block">
                        LIVE ON-SITE RECEPTIONIST
                      </span>
                      <span className="font-display text-[15px] text-[#ECE6D8]">
                        HAZEL Â· VAPI VOICE ENGINE
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleOpenHazelPanel}
                      data-cursor-hover="true"
                      className="min-h-[44px] px-4 py-2 rounded-full bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] text-[#ECE6D8] border border-[#E02530]/60 font-mono-label text-[10.5px] font-semibold shadow-[0_0_22px_rgba(179,18,27,0.5)] hover:shadow-[0_0_30px_rgba(224,37,48,0.75)] transition-all cursor-pointer shrink-0"
                    >
                      TALK TO HAZEL
                    </button>
                  </div>
                </div>

                <div className="mt-4 px-2 flex flex-wrap items-center justify-between gap-2 font-mono-label text-[10px] text-[#A8A398]">
                  <span>NATURAL TURN DETECTION</span>
                  <span className="text-[#E02530]">â— READY FOR ENQUIRIES</span>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* b. INTRODUCTION SECTION */}
      <section id="introduction" className="horror-section-spotlight relative py-[88px] md:py-[112px]">
        <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="01 / INTRODUCTION"
                firstLine="WHAT AN AI VOICE"
                secondLine="AGENT ACTUALLY IS."
              />

              <div className="mt-7 space-y-5 font-body text-[16px] md:text-[17px] leading-[1.75] text-[#A8A398]">
                <p>
                  Too many businesses still lose qualified prospects to unanswered rings, busy
                  reception desks, or rigid keypad menus. When a buyer checks a DHA Lahore listing,
                  compares aesthetic clinic treatments in Dubai, or books after hours, immediate
                  response wins the client.
                </p>
                <p>
                  An <strong className="text-[#ECE6D8]">AI voice agent for business</strong> replaces
                  voicemail with a conversational receptionist that listens naturally, answers
                  follow-up questions in real time, and captures complete booking details cleanly.
                </p>
                <p>
                  ORION builds each voice assistant around a fast three-stage loop: low-latency
                  speech recognition, domain-trained reasoning using your business knowledge, and
                  automated Make.com dispatch to WhatsApp and Gmail.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <GlassCard className="p-6 sm:p-8 border-[#B3121B]/40">
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.08)] mb-6">
                  <SafeImage
                    src="/images/glass-device-showcase.webp"
                    fallbackSrc="/images/glass-device-showcase.png"
                    alt="ORION multi-device AI voice agent web and mobile enquiry interface showcase"
                    width={800}
                    height={500}
                    placeholderGradient="linear-gradient(135deg, #0D0D0F 0%, #141417 50%, #3B080D 100%)"
                    className="w-full h-full object-cover"
                  />
                </div>

                <span className="font-mono-label text-[10px] text-[#E02530] block mb-3">
                  HOW EVERY CALL MOVES IN REAL TIME
                </span>
                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-[#141417] border border-[rgba(255,255,255,0.08)]">
                    <div className="font-mono-label text-[10.5px] text-[#ECE6D8]">
                      1. SPEECH RECOGNITION
                    </div>
                    <p className="font-body text-[13px] text-[#A8A398] mt-1">
                      Listens naturally to customer questions without forcing rigid menu choices.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#141417] border border-[rgba(255,255,255,0.08)]">
                    <div className="font-mono-label text-[10.5px] text-[#ECE6D8]">
                      2. DOMAIN REASONING &amp; VOICE REPLY
                    </div>
                    <p className="font-body text-[13px] text-[#A8A398] mt-1">
                      Answers using your verified service knowledge and captures qualification fields.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#141417] border border-[rgba(255,255,255,0.08)]">
                    <div className="font-mono-label text-[10.5px] text-[#E02530]">
                      3. STRUCTURED ACTION DISPATCH
                    </div>
                    <p className="font-body text-[13px] text-[#A8A398] mt-1">
                      Sends organized JSON transcripts and lead details to WhatsApp and Gmail.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* c. BENEFITS SECTION */}
      <section id="benefits" className="horror-section-spotlight relative py-[88px] md:py-[112px]">
        <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="mb-12 md:mb-14">
            <SectionHeading
              eyebrow="02 / COMMERCIAL IMPACT"
              firstLine="BUILT SO NO"
              secondLine="LEAD GOES COLD."
              accentColor="ai"
              subtitle="Practical operational advantages for busy service teams, clinics, developers, and studio teams."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <GlassCard key={item.number} className="p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono-label text-[24px] font-bold text-[#ECE6D8]/25">
                        {item.number}
                      </span>
                      <div
                        className="w-11 h-11 rounded-2xl border flex items-center justify-center"
                        style={{
                          backgroundColor: `${item.accent}1F`,
                          borderColor: `${item.accent}66`,
                          color: item.accent,
                        }}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="font-display text-[18px] uppercase text-[#ECE6D8] mb-3 leading-snug">
                      {item.title}
                    </h3>
                    <p className="font-body text-[14.5px] leading-[1.68] text-[#A8A398]">
                      {item.description}
                    </p>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* d. FEATURES SECTION */}
      <section id="features" className="horror-section-spotlight relative py-[88px] md:py-[112px]">
        <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-14">
            <SectionHeading
              eyebrow="03 / CORE CAPABILITIES"
              firstLine="CONVERSATION TO"
              secondLine="CLEAN WORKFLOW."
              subtitle="From initial voice greeting to structured lead dispatch, every capability is engineered for reliability."
            />

            <a
              href="/#ai"
              onClick={(e) => {
                e.preventDefault();
                navigate('/#ai');
              }}
              data-cursor-hover="true"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141417] border border-[#B3121B]/55 hover:border-[#E02530] hover:bg-[#B3121B]/16 font-mono-label text-[11px] text-[#ECE6D8] transition-colors self-start lg:self-end shrink-0"
            >
              <span>INSPECT INTERACTIVE NODE FLOW</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {CORE_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <GlassCard key={feat.title} className="p-7 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-4 mb-5">
                      <div
                        className="w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: `${feat.accent}1A`,
                          borderColor: `${feat.accent}55`,
                          color: feat.accent,
                        }}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-[19px] sm:text-[21px] uppercase text-[#ECE6D8] leading-tight">
                        {feat.title}
                      </h3>
                    </div>

                    <p className="font-body text-[15px] leading-[1.7] text-[#A8A398] mb-5">
                      {feat.description}
                    </p>

                    <ul className="space-y-2.5 pt-4 border-t border-[rgba(255,255,255,0.08)]">
                      {feat.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 font-body text-[13.5px] text-[#ECE6D8]/90 leading-snug"
                        >
                          <CheckCircle2
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: feat.accent }}
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* e. INDUSTRIES SECTION */}
      <section id="industries" className="horror-section-spotlight relative py-[88px] md:py-[112px]">
        <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="mb-12 md:mb-14">
            <SectionHeading
              eyebrow="04 / SECTOR SPECIALISATION"
              firstLine="TAILORED FOR"
              secondLine="HIGH-INQUIRY TEAMS."
              accentColor="gold"
              subtitle="Configured with industry-specific scripts, terminology, and qualification flows across Pakistan and the UAE."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              return (
                <GlassCard key={ind.name} className="p-7 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3.5">
                        <div
                          className="w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: `${ind.accent}1F`,
                            borderColor: `${ind.accent}66`,
                            color: ind.accent,
                          }}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <h3 className="font-display text-[18px] sm:text-[20px] uppercase text-[#ECE6D8]">
                          {ind.name}
                        </h3>
                      </div>
                    </div>

                    <p className="font-body text-[15px] leading-[1.7] text-[#A8A398]">
                      {ind.relevance}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[rgba(255,255,255,0.08)] flex items-center justify-between font-mono-label text-[10.5px]">
                    <span style={{ color: ind.accent }}>{ind.agentRef}</span>
                    <a
                      href="#live-demos"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo('#live-demos', -24);
                      }}
                      className="text-[#A8A398] hover:text-[#ECE6D8] transition-colors"
                    >
                      SEE DEMO â†“
                    </a>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* f. LIVE DEMONSTRATIONS SECTION */}
      <section id="live-demos" className="horror-section-spotlight relative py-[88px] md:py-[112px]">
        <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-14">
            <SectionHeading
              eyebrow="05 / LIVE DEMONSTRATIONS"
              firstLine="EXPERIENCE OUR"
              secondLine="VOICE ASSISTANTS."
              accentColor="ai"
              subtitle="Test Hazel directly inside this browser or explore ORIONâ€™s specialized real estate and clinic voice assistants."
            />

            <a
              href="/#ai"
              onClick={(e) => {
                e.preventDefault();
                navigate('/#ai');
              }}
              data-cursor-hover="true"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141417] border border-[#B3121B]/55 hover:border-[#E02530] hover:bg-[#B3121B]/16 font-mono-label text-[10.5px] font-semibold text-[#ECE6D8] transition-all self-start lg:self-end shrink-0"
            >
              <span>VIEW ALL 7 PERSONAS ON HOMEPAGE</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {featuredAgents.map((agent) => (
              <div
                key={agent.id}
                className={`orion-card-lift relative overflow-hidden rounded-[30px] bg-[#070709]/96 border ${agent.borderClass} ${agent.hoverBorderClass} p-7 sm:p-8 flex flex-col justify-between transition-all shadow-[0_24px_60px_rgba(0,0,0,0.92)]`}
              >
                <SplatterSideEdge className="absolute left-0 top-0 h-full w-3 opacity-55" />
                <CardScratchMark className="absolute -top-1 -right-1 w-16 h-16 opacity-35" />
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-4">
                      <div
                        className="relative w-16 h-16 rounded-2xl overflow-hidden border bg-[#141417] shrink-0"
                        style={{ borderColor: `${agent.accentHex}66` }}
                      >
                        <SafeImage
                          src={agent.image}
                          fallbackSrc={agent.fallbackImage}
                          alt={agent.alt}
                          width={120}
                          height={120}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full border font-mono-label text-[9.5px] font-semibold mb-1.5 ${agent.badgeClass}`}
                        >
                          {agent.badge}
                        </span>
                        <h3 className="font-display text-[20px] uppercase text-[#ECE6D8] leading-tight">
                          {agent.name}
                        </h3>
                      </div>
                    </div>

                    <span className="font-mono-label text-[10px] text-[#E02530] shrink-0">
                      {agent.statusLabel}
                    </span>
                  </div>

                  <div
                    className="font-mono-label text-[11px] mb-3"
                    style={{ color: agent.accentHex }}
                  >
                    {agent.sector}
                  </div>

                  <p className="font-body text-[15px] leading-[1.7] text-[#A8A398]">
                    {agent.description}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[rgba(255,255,255,0.08)] flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono-label text-[10px] text-[#A8A398]">
                    {agent.footerLabel}
                  </span>

                  {agent.id === 'hazel' ? (
                    <button
                      type="button"
                      onClick={handleOpenHazelPanel}
                      data-cursor-hover="true"
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] text-[#ECE6D8] border border-[#E02530]/60 font-mono-label text-[11px] font-semibold shadow-[0_0_24px_rgba(179,18,27,0.48)] hover:shadow-[0_0_32px_rgba(224,37,48,0.72)] transition-all cursor-pointer"
                    >
                      <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>TALK TO HAZEL LIVE</span>
                    </button>
                  ) : agent.liveDemoUrl ? (
                    <a
                      href={agent.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-hover="true"
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141417] border border-[#B3121B]/55 hover:border-[#E02530] hover:bg-[#B3121B]/16 text-[#ECE6D8] font-mono-label text-[11px] font-semibold transition-all"
                    >
                      <span>OPEN INTERACTIVE DEMO</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
                    </a>
                  ) : (
                    <a
                      href="/#ai"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate('/#ai');
                      }}
                      data-cursor-hover="true"
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141417] border border-[#B3121B]/55 hover:border-[#E02530] hover:bg-[#B3121B]/16 text-[#ECE6D8] font-mono-label text-[11px] font-semibold transition-all"
                    >
                      <span>INSPECT SHOWCASE CARD</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* g. INTEGRATIONS SECTION */}
      <section id="integrations" className="horror-section-spotlight relative py-[88px] md:py-[112px]">
        <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="mb-12 md:mb-14">
            <SectionHeading
              eyebrow="06 / TECHNICAL ECOSYSTEM"
              firstLine="PROVEN STACK &"
              secondLine="INTEGRATIONS."
              subtitle="Built on battle-tested conversational AI and automation orchestration, with custom business connectors available on request."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INTEGRATIONS.map((intItem) => {
              const Icon = intItem.icon;
              return (
                <GlassCard key={intItem.name} className="p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="w-11 h-11 rounded-2xl bg-[#B3121B]/18 border border-[#E02530]/45 flex items-center justify-center text-[#E02530]">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span
                        className="px-2.5 py-1 rounded-full font-mono-label text-[9px] font-semibold border"
                        style={{
                          color: intItem.statusColor,
                          borderColor: `${intItem.statusColor}55`,
                          backgroundColor: `${intItem.statusColor}1A`,
                        }}
                      >
                        {intItem.status}
                      </span>
                    </div>
                    <h3 className="font-display text-[19px] uppercase text-[#ECE6D8]">
                      {intItem.name}
                    </h3>
                    <div className="font-mono-label text-[10.5px] text-[#E02530] mt-1 mb-3">
                      {intItem.role}
                    </div>
                    <p className="font-body text-[14.5px] leading-[1.68] text-[#A8A398]">
                      {intItem.description}
                    </p>
                  </div>
                </GlassCard>
              );
            })}

            {/* Make.com Proof Visual Card */}
            <GlassCard className="p-6 flex flex-col justify-between border-[#B3121B]/40">
              <div>
                <div className="font-mono-label text-[10px] text-[#E02530] mb-3">
                  VERIFIED AUTOMATION PIPELINE
                </div>
                <div className="relative rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.08)] aspect-[16/9] bg-[#050506]">
                  <SafeImage
                    src="/images/automation-make.webp"
                    fallbackSrc="/images/automation-make.png"
                    alt="ORION Make.com automation scenario routing ElevenLabs voice webhooks into WhatsApp and Gmail"
                    width={640}
                    height={360}
                    placeholderGradient="linear-gradient(135deg, #0D0D0F 0%, #141417 50%, #3B080D 100%)"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-4 font-body text-[13.5px] text-[#A8A398] leading-relaxed">
                Every voice call parses cleanly into JSON before splitting to WhatsApp Business Cloud
                and Gmail alerts.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* h. IMPLEMENTATION SECTION */}
      <section id="implementation" className="horror-section-spotlight relative py-[88px] md:py-[112px]">
        <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="mb-12 md:mb-14">
            <SectionHeading
              eyebrow="07 / DEPLOYMENT PROCESS"
              firstLine="HOW ORION DEPLOYS"
              secondLine="YOUR VOICE AGENT."
              accentColor="gold"
              subtitle="A structured, independent rollout engineered to take your voice receptionist from brief to live operation smoothly."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {IMPLEMENTATION_STEPS.map((item) => (
              <GlassCard key={item.step} className="p-7 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#B3121B]/18 border border-[#E02530]/45 font-mono-label text-[14px] font-bold text-[#E02530] mb-5">
                    {item.step}
                  </span>
                  <h3 className="font-display text-[18px] uppercase text-[#ECE6D8] mb-3 leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-body text-[14.5px] leading-[1.68] text-[#A8A398]">
                    {item.description}
                  </p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* i. PRICING SECTION (Reused Existing PricingSection Component & Data) */}
      <PricingSection sectionId="pricing" eyebrow="08 / PRICING & PACKAGES" />

      {/* j. CASE STUDIES & DEMOS SECTION */}
      <section id="case-studies" className="horror-section-spotlight relative py-[88px] md:py-[112px]">
        <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-14">
            <SectionHeading
              eyebrow="09 / CASE STUDIES & DEMOS"
              firstLine="REAL CLIENT WORK"
              secondLine="& INTERACTIVE DEMOS."
              subtitle="Explore live commercial work alongside interactive 3D and AI voice-agent showcase environments."
            />

            <a
              href="/#projects"
              onClick={(e) => {
                e.preventDefault();
                navigate('/#projects');
              }}
              data-cursor-hover="true"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141417] border border-[#B3121B]/55 hover:border-[#E02530] hover:bg-[#B3121B]/16 font-mono-label text-[11px] text-[#ECE6D8] transition-colors self-start lg:self-end shrink-0"
            >
              <span>VIEW ALL 9 PROJECTS ON HOME</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <div
                key={project.domain}
                className="group rounded-[30px] bg-[#0D0D0F]/95 border border-[rgba(255,255,255,0.08)] hover:border-[#E02530]/55 p-6 flex flex-col justify-between transition-all shadow-[0_24px_60px_rgba(0,0,0,0.88)]"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.08)] mb-5 bg-[#050506]">
                    <SafeImage
                      src={project.screenshot}
                      alt={`${project.name} â€” ${project.statusBadge} web interface preview`}
                      width={800}
                      height={500}
                      placeholderGradient={project.accentGradient}
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-mono-label text-[10px] px-3 py-1 rounded-full bg-[#B3121B]/18 border border-[#E02530]/45 text-[#ECE6D8]">
                      {project.statusBadge}
                    </span>
                    <span className="font-mono-label text-[10px] text-[#A8A398]">
                      {project.domain}
                    </span>
                  </div>

                  <h3 className="font-display text-[19px] uppercase text-[#ECE6D8] mb-2">
                    {project.name}
                  </h3>
                  <p className="font-body text-[14px] leading-[1.65] text-[#A8A398]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[rgba(255,255,255,0.08)] flex items-center justify-between gap-3">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-hover="true"
                    className="min-h-[44px] inline-flex items-center gap-2 font-mono-label text-[11px] font-semibold text-[#E02530] hover:text-[#ECE6D8] transition-colors"
                  >
                    <span>VISIT LIVE PROJECT</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="/#projects"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/#projects');
                    }}
                    className="min-h-[44px] inline-flex items-center font-mono-label text-[10px] text-[#A8A398] hover:text-[#ECE6D8] transition-colors"
                  >
                    CASE STUDY â†’
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* k. FAQ SECTION */}
      <section id="faq" className="horror-section-spotlight relative py-[88px] md:py-[112px]">
        <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="10 / FREQUENTLY ASKED QUESTIONS"
                firstLine="AI VOICE AGENT"
                secondLine="ANSWERS."
                subtitle="Clear explanations covering architecture, receptionist comparisons, integrations, and scoping."
              />
            </div>

            <div className="lg:col-span-7 space-y-4">
              {VOICE_AGENT_FAQS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={item.question}
                    className={`rounded-[26px] border transition-colors duration-200 overflow-hidden backdrop-blur-xl ${
                      isOpen
                        ? 'bg-[#141417]/95 border-[#B3121B]/55 shadow-[0_0_32px_rgba(179,18,27,0.18)]'
                        : 'bg-[#0D0D0F]/90 border-[rgba(255,255,255,0.08)] hover:border-[#B3121B]/40'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      data-cursor-hover="true"
                      className="w-full min-h-[48px] px-6 py-5 sm:px-7 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-body font-semibold text-[16px] sm:text-[17px] text-[#ECE6D8] leading-snug">
                        {item.question}
                      </span>
                      <span
                        className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isOpen
                            ? 'bg-[#B3121B] border-[#E02530] text-[#ECE6D8] rotate-45'
                            : 'bg-[#141417] border-[rgba(255,255,255,0.1)] text-[#A8A398]'
                        }`}
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="faq-body"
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

      {/* l. FINAL CTA SECTION */}
      <section id="final-cta" className="horror-section-spotlight relative pt-8 pb-[112px] md:pb-[136px]">
        <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="rounded-[36px] bg-gradient-to-b from-[#120709] via-[#070709] to-[#030304] border border-[#FF2A36]/45 p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden shadow-[0_28px_90px_rgba(196,18,28,0.3)]">
            <SplatterSideEdge className="absolute left-0 top-0 h-full w-4 opacity-60" />
            <CardScratchMark className="absolute -top-2 -right-2 w-20 h-20 opacity-45" />
            <div
              className="horror-torn-strip absolute top-0 inset-x-0 h-4 bg-gradient-to-r from-[#5C060B] via-[#FF2A36] to-[#5C060B] opacity-85 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 pointer-events-none opacity-45"
              style={{
                background:
                  'radial-gradient(circle at 50% 25%, rgba(224,37,48,0.22) 0%, rgba(110,10,16,0.18) 45%, transparent 72%)',
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#B3121B]/18 border border-[#E02530]/45 font-mono-label text-[10.5px] text-[#ECE6D8] mb-5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
                <span>DIRECT PROJECT DISCOVERY CALL</span>
              </div>

              <h2
                className="font-display uppercase tracking-tight text-[#ECE6D8] leading-[1.08] horror-title-glow"
                style={{ fontSize: 'clamp(1.85rem, 4vw, 3.25rem)', textWrap: 'balance' }}
              >
                Book a Free AI Voice-Agent{' '}
                <span className="text-signature-gradient">Consultation.</span>
              </h2>

              <p className="mt-5 font-body text-[16px] sm:text-[17px] text-[#A8A398] leading-relaxed">
                Speak directly with Muhammad Mayer Chishty about your customer call volume,
                WhatsApp &amp; email workflows, and deployment timeline for Pakistan or UAE markets.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={WHATSAPP_APPOINTMENT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover="true"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] text-[#ECE6D8] border border-[#E02530]/60 font-mono-label font-semibold text-[12px] tracking-wide shadow-[0_0_32px_rgba(179,18,27,0.55)] hover:shadow-[0_0_44px_rgba(224,37,48,0.8)] transition-all"
                >
                  <span>BOOK ON WHATSAPP (+92 316 4338095)</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <PillButton
                  variant="secondary"
                  size="lg"
                  href="/#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/#contact');
                  }}
                >
                  OPEN CONTACT BRIEF FORM
                </PillButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AiVoiceAgentsPage;
