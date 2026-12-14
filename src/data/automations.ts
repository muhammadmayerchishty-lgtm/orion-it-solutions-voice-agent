export interface FlowNodeData {
  id: string;
  stepNumber: string;
  title: string;
  caption: string;
  tooltip: string;
  color: string;
  glow: string;
  x: number;
  y: number;
  iconType: 'json' | 'router' | 'whatsapp' | 'email';
}

export interface AutomationWorkflowItem {
  number: string;
  name: string;
  badge: string;
  trigger: string;
  tools: string[];
  outcome: string;
  description: string;
  footerLabel: string;
  statusLabel: string;
  image: string;
  fallbackImage: string;
  alt: string;
  liveDemoUrl?: string;
  kind: 'pipeline' | 'voice-agent';
  voiceAgentId?: string;
}

export const FLOW_NODES: FlowNodeData[] = [
  {
    id: 'call-received',
    stepNumber: '01',
    title: 'CALL RECEIVED',
    caption: 'ElevenLabs Voice Agent',
    tooltip:
      'Conversational AI receptionist answers incoming calls 24/7, speaks naturally, and records the caller enquiry.',
    color: '#B3121B',
    glow: 'rgba(179, 18, 27, 0.6)',
    x: 95,
    y: 170,
    iconType: 'json',
  },
  {
    id: 'parse-json',
    stepNumber: '02',
    title: 'PARSE JSON',
    caption: 'Structured lead data',
    tooltip:
      'Extracts structured JSON fields: customer_name, contact_number, urgency_status, appointment_time, and transcript.',
    color: '#E02530',
    glow: 'rgba(224, 37, 48, 0.6)',
    x: 285,
    y: 170,
    iconType: 'json',
  },
  {
    id: 'router',
    stepNumber: '03',
    title: 'ROUTER',
    caption: 'Smart routing',
    tooltip:
      'Make.com router splits the validated lead payload simultaneously into instant WhatsApp and Gmail alert branches.',
    color: '#ECE6D8',
    glow: 'rgba(236, 230, 216, 0.45)',
    x: 475,
    y: 170,
    iconType: 'router',
  },
  {
    id: 'whatsapp',
    stepNumber: '04',
    title: 'WHATSAPP',
    caption: 'WhatsApp Business Cloud: Send a Message',
    tooltip:
      'Dispatches an instant formatted lead notification directly to WhatsApp Business Cloud.',
    color: '#E02530',
    glow: 'rgba(224, 37, 48, 0.6)',
    x: 695,
    y: 92,
    iconType: 'whatsapp',
  },
  {
    id: 'email',
    stepNumber: '05',
    title: 'EMAIL',
    caption: 'Gmail: Send an email',
    tooltip:
      'Sends a structured executive email summary and call transcript via Gmail.',
    color: '#B3121B',
    glow: 'rgba(179, 18, 27, 0.6)',
    x: 695,
    y: 248,
    iconType: 'email',
  },
];

export const AI_FEATURE_CHIPS = [
  '24/7 Voice Answering',
  'Lead Qualification',
  'Instant WhatsApp Alert',
  'Email Summary',
  'Appointment Capture',
  'Zero-Touch Workflow',
];

export const SAMPLE_JSON_LINES = [
  '{',
  '  "customer_name": "Tariq Mahmood",',
  '  "contact_number": "+92 300 1234567",',
  '  "urgency_status": "HIGH_PRIORITY",',
  '  "appointment_time": "Tomorrow, 04:00 PM PKT",',
  '  "transcript": "I need a consultation for a business website.",',
  '  "source": "ElevenLabs"',
  '}',
];

export const AUTOMATION_WORKFLOWS: AutomationWorkflowItem[] = [
  {
    number: '01',
    name: 'AI Voice Receptionist to WhatsApp & Gmail',
    badge: 'ACTIVE SCENARIO',
    trigger: 'ElevenLabs Voice Agent Call Received',
    tools: ['ElevenLabs', 'Make.com', 'WhatsApp Business Cloud', 'Gmail'],
    outcome: 'Structured JSON lead dispatch to WhatsApp & Gmail',
    description:
      'An AI voice receptionist answers every enquiry, extracts structured JSON fields (customer_name, contact_number, urgency_status, appointment_time, transcript), and routes instant WhatsApp Business Cloud and Gmail alerts via Make.com.',
    footerLabel: 'BUILT WITH MAKE.COM',
    statusLabel: 'â— WEBHOOK 200 OK',
    image: '/images/automation-make.webp',
    fallbackImage: '/images/automation-make.png',
    alt: 'Built with Make.com â€” ORION AI Voice Receptionist Scenario',
    kind: 'pipeline',
  },
  {
    number: '02',
    name: 'Hazel',
    badge: 'CORE ASSISTANT',
    trigger: 'ORION Studio Ambassador Call',
    tools: ['Vapi'],
    outcome: 'Explains web & 3D packages and schedules discovery calls',
    description:
      'The primary voice receptionist for ORION IT SOLUTIONS. Explains web design packages, 3D WebGL solutions, and schedules project discovery calls.',
    footerLabel: 'INTERACTIVE ON-SITE',
    statusLabel: 'â— VOICE ACTIVE',
    image: '/images/hazel-mascot-face.webp',
    fallbackImage: '/images/hazel-mascot-face.png',
    alt: 'Hazel Core Voice Receptionist for ORION IT SOLUTIONS',
    kind: 'voice-agent',
    voiceAgentId: 'hazel',
  },
  {
    number: '03',
    name: 'Glow Theory',
    badge: 'CLINIC SPECIALIST',
    trigger: 'Aesthetic Clinics & Medspas Enquiry',
    tools: ['Specialized Medical AI'],
    outcome: 'Qualifies patient skin concerns and books consultation slots',
    description:
      'Specialized for aesthetic medicine. Answers treatment FAQs, qualifies patient skin concerns, and books consultation slots.',
    footerLabel: 'SPECIALIZED MEDICAL AI',
    statusLabel: 'â— LIVE ACTIVE',
    image: '/images/agent-glow-theory.webp',
    fallbackImage: '/images/agent-glow-theory.png',
    alt: 'Glow Theory AI Voice Agent for aesthetic clinics and medspas',
    kind: 'voice-agent',
    voiceAgentId: 'glow-theory',
  },
  {
    number: '04',
    name: 'Ivy',
    badge: 'REAL ESTATE AGENT',
    trigger: 'Prime Luxury Real Estate Call',
    tools: ['Vapi', 'Three.js & WebGL'],
    outcome: 'Qualifies buyer budgets and arranges private viewings',
    description:
      'Trained on high-ticket property catalogs. Qualifies buyer budgets, provides area amenities breakdown, and arranges private viewings.',
    footerLabel: 'HIGH-NET-WORTH CONCIERGE',
    statusLabel: 'â— LIVE ACTIVE',
    image: '/images/agent-ivy.webp',
    fallbackImage: '/images/agent-ivy.png',
    alt: 'Ivy AI Voice Agent for luxury real estate property inquiries',
    liveDemoUrl: 'https://orion-ivy-realestate-3d.vercel.app/',
    kind: 'voice-agent',
    voiceAgentId: 'ivy',
  },
  {
    number: '05',
    name: 'Livi',
    badge: 'DEVELOPER AGENT',
    trigger: 'Property Developers & Builders Inquiry',
    tools: ['WhatsApp', 'Email'],
    outcome: 'Explains masterplans and coordinates investor briefs',
    description:
      'Specialized for large development projects. Explains masterplans, multi-unit availability, and coordinates investor briefs directly.',
    footerLabel: 'INVESTOR PIPELINE',
    statusLabel: 'â— LIVE ACTIVE',
    image: '/images/agent-livi.webp',
    fallbackImage: '/images/agent-livi.png',
    alt: 'Livi AI Voice Agent for property developers and builders',
    liveDemoUrl: 'https://livi-developers-sm8p.vercel.app/',
    kind: 'voice-agent',
    voiceAgentId: 'livi',
  },
  {
    number: '06',
    name: 'BakeBrief Phone Agent',
    badge: 'PHONE AGENT',
    trigger: 'Bakery & Food Catering Phone Call',
    tools: ['WhatsApp'],
    outcome: 'Collects cake themes, dates & sends WhatsApp summaries',
    description:
      'Never misses an order during morning baking rushes. Collects custom cake themes, event dates, and sends instant WhatsApp summaries.',
    footerLabel: 'TELEPHONY & DISPATCH',
    statusLabel: 'â— LIVE ACTIVE',
    image: '/images/agent-bakebrief.webp',
    fallbackImage: '/images/agent-bakebrief.png',
    alt: 'BakeBrief Phone Agent for bakery and catering order intake',
    kind: 'voice-agent',
    voiceAgentId: 'bakebrief',
  },
  {
    number: '07',
    name: 'Riley',
    badge: 'ENTERPRISE INTAKE',
    trigger: 'B2B & Corporate Intake Call',
    tools: ['CRM'],
    outcome: 'Scores lead readiness and routes tickets to CRM',
    description:
      'Structured client qualification specialist. Asks targeted requirement questions, scores lead readiness, and routes tickets to CRM.',
    footerLabel: 'LEAD SCORING AI',
    statusLabel: 'â— LIVE ACTIVE',
    image: '/images/agent-riley.webp',
    fallbackImage: '/images/agent-riley.png',
    alt: 'Riley AI Voice Agent for B2B and corporate lead qualification',
    kind: 'voice-agent',
    voiceAgentId: 'riley',
  },
  {
    number: '08',
    name: 'New Assistant',
    badge: 'BESPOKE PERSONA',
    trigger: 'Tailored to Your Industry',
    tools: ['API Integrations'],
    outcome: 'Custom voice assistants built for your unique operations',
    description:
      'We build custom voice assistants for your unique operations. Custom voice tone, custom system prompt, and deep API integrations.',
    footerLabel: 'MODULAR ARCHITECTURE',
    statusLabel: 'â— READY TO DEPLOY',
    image: '/images/agent-new-assistant.webp',
    fallbackImage: '/images/agent-new-assistant.png',
    alt: 'Nova Custom Voice Assistant tailored to bespoke business workflows',
    kind: 'voice-agent',
    voiceAgentId: 'new-assistant',
  },
];
