export interface VoiceAgentPersona {
  id: string;
  name: string;
  badge: string;
  sector: string;
  description: string;
  footerLabel: string;
  statusLabel: string;
  image: string;
  fallbackImage: string;
  alt: string;
  accentHex: string;
  borderClass: string;
  hoverBorderClass: string;
  badgeClass: string;
  liveDemoUrl?: string;
}

export const VOICE_AGENTS_SHOWCASE: VoiceAgentPersona[] = [
  {
    id: 'glow-theory',
    name: 'Glow Theory',
    badge: 'CLINIC SPECIALIST',
    sector: 'Aesthetic Clinics & Medspas',
    description:
      'Specialized for aesthetic medicine. Answers treatment FAQs, qualifies patient skin concerns, and books consultation slots.',
    footerLabel: 'SPECIALIZED MEDICAL AI',
    statusLabel: 'â— LIVE ACTIVE',
    image: '/images/agent-glow-theory.webp',
    fallbackImage: '/images/agent-glow-theory.png',
    alt: 'Glow Theory AI Voice Agent for aesthetic clinics and medspas',
    accentHex: '#E02530',
    borderClass: 'border-[rgba(255,255,255,0.08)]',
    hoverBorderClass: 'hover:border-[#E02530]/60',
    badgeClass: 'bg-[#B3121B]/20 border-[#E02530]/45 text-[#ECE6D8]',
  },
  {
    id: 'ivy',
    name: 'Ivy',
    badge: 'REAL ESTATE AGENT',
    sector: 'Prime Luxury Real Estate',
    description:
      'Trained on high-ticket property catalogs. Qualifies buyer budgets, provides area amenities breakdown, and arranges private viewings.',
    footerLabel: 'HIGH-NET-WORTH CONCIERGE',
    statusLabel: 'â— LIVE ACTIVE',
    image: '/images/agent-ivy.webp',
    fallbackImage: '/images/agent-ivy.png',
    alt: 'Ivy AI Voice Agent for luxury real estate property inquiries',
    accentHex: '#B3121B',
    borderClass: 'border-[rgba(255,255,255,0.08)]',
    hoverBorderClass: 'hover:border-[#E02530]/60',
    badgeClass: 'bg-[#B3121B]/20 border-[#E02530]/45 text-[#ECE6D8]',
    liveDemoUrl: 'https://orion-ivy-realestate-3d.vercel.app/',
  },
  {
    id: 'livi',
    name: 'Livi',
    badge: 'DEVELOPER AGENT',
    sector: 'Property Developers & Builders',
    description:
      'Specialized for large development projects. Explains masterplans, multi-unit availability, and coordinates investor briefs directly.',
    footerLabel: 'INVESTOR PIPELINE',
    statusLabel: 'â— LIVE ACTIVE',
    image: '/images/agent-livi.webp',
    fallbackImage: '/images/agent-livi.png',
    alt: 'Livi AI Voice Agent for property developers and builders',
    accentHex: '#E02530',
    borderClass: 'border-[rgba(255,255,255,0.08)]',
    hoverBorderClass: 'hover:border-[#E02530]/60',
    badgeClass: 'bg-[#B3121B]/20 border-[#E02530]/45 text-[#ECE6D8]',
    liveDemoUrl: 'https://livi-developers-sm8p.vercel.app/',
  },
  {
    id: 'hazel',
    name: 'Hazel',
    badge: 'CORE ASSISTANT',
    sector: 'ORION Studio Ambassador',
    description:
      'The primary voice receptionist for ORION IT SOLUTIONS. Explains web design packages, 3D WebGL solutions, and schedules project discovery calls.',
    footerLabel: 'INTERACTIVE ON-SITE',
    statusLabel: 'â— VOICE ACTIVE',
    image: '/images/hazel-mascot-face.webp',
    fallbackImage: '/images/hazel-mascot-face.png',
    alt: 'Hazel Core Voice Receptionist for ORION IT SOLUTIONS',
    accentHex: '#E02530',
    borderClass: 'border-[#B3121B]/55',
    hoverBorderClass: 'hover:border-[#E02530]',
    badgeClass: 'bg-[#E02530]/20 border-[#E02530]/60 text-[#ECE6D8]',
  },
  {
    id: 'bakebrief',
    name: 'BakeBrief Phone Agent',
    badge: 'PHONE AGENT',
    sector: 'Bakery & Food Catering',
    description:
      'Never misses an order during morning baking rushes. Collects custom cake themes, event dates, and sends instant WhatsApp summaries.',
    footerLabel: 'TELEPHONY & DISPATCH',
    statusLabel: 'â— LIVE ACTIVE',
    image: '/images/agent-bakebrief.webp',
    fallbackImage: '/images/agent-bakebrief.png',
    alt: 'BakeBrief Phone Agent for bakery and catering order intake',
    accentHex: '#B3121B',
    borderClass: 'border-[rgba(255,255,255,0.08)]',
    hoverBorderClass: 'hover:border-[#E02530]/60',
    badgeClass: 'bg-[#B3121B]/20 border-[#E02530]/45 text-[#ECE6D8]',
  },
  {
    id: 'riley',
    name: 'Riley',
    badge: 'ENTERPRISE INTAKE',
    sector: 'B2B & Corporate Intake',
    description:
      'Structured client qualification specialist. Asks targeted requirement questions, scores lead readiness, and routes tickets to CRM.',
    footerLabel: 'LEAD SCORING AI',
    statusLabel: 'â— LIVE ACTIVE',
    image: '/images/agent-riley.webp',
    fallbackImage: '/images/agent-riley.png',
    alt: 'Riley AI Voice Agent for B2B and corporate lead qualification',
    accentHex: '#E02530',
    borderClass: 'border-[rgba(255,255,255,0.08)]',
    hoverBorderClass: 'hover:border-[#E02530]/60',
    badgeClass: 'bg-[#B3121B]/20 border-[#E02530]/45 text-[#ECE6D8]',
  },
  {
    id: 'new-assistant',
    name: 'New Assistant',
    badge: 'BESPOKE PERSONA',
    sector: 'Tailored to Your Industry',
    description:
      'We build custom voice assistants for your unique operations. Custom voice tone, custom system prompt, and deep API integrations.',
    footerLabel: 'MODULAR ARCHITECTURE',
    statusLabel: 'â— READY TO DEPLOY',
    image: '/images/agent-new-assistant.webp',
    fallbackImage: '/images/agent-new-assistant.png',
    alt: 'Nova Custom Voice Assistant tailored to bespoke business workflows',
    accentHex: '#B3121B',
    borderClass: 'border-[rgba(255,255,255,0.08)]',
    hoverBorderClass: 'hover:border-[#E02530]/60',
    badgeClass: 'bg-[#B3121B]/20 border-[#E02530]/45 text-[#ECE6D8]',
  },
];
