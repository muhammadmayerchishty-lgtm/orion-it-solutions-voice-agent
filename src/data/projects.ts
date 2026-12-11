export interface ProjectItem {
  number: string;
  name: string;
  domain: string;
  description: string;
  tags: string[];
  skills: string[];
  link?: string;
  screenshot: string;
  screenshotFallback: string;
  accentGradient: string;
  accentColor: string;
  caseStudy: {
    challenge: string;
    solution: string;
    highlights: string[];
  };
}

export const PROJECTS_LIST: ProjectItem[] = [
  {
    number: '01',
    name: 'DECORIUM ZONE',
    domain: 'decoriumzone.com',
    description:
      'Real client website for a premier interior architecture & bespoke decor studio. Luxury portfolio gallery and client booking funnel.',
    tags: ['Real Client', 'Interior Architecture', 'E-Commerce'],
    skills: ['React & Next.js', 'Spatial UI/UX', 'Custom Catalog', 'SEO Architecture', 'Appointment Booking'],
    link: 'https://www.decoriumzone.com/',
    screenshot: '/images/decorium-zone.webp',
    screenshotFallback: '/images/decorium-zone.png',
    accentGradient: 'linear-gradient(135deg, #0D0D0F 0%, #141417 50%, #3B080D 100%)',
    accentColor: '#E02530',
    caseStudy: {
      challenge:
        'Deliver a commercial-grade digital storefront for an interior decor house showcasing bespoke furniture lines, materials, and architectural consultation bookings.',
      solution:
        'Architected a luxury, high-conversion web platform with refined typographic grid layouts, high-res visual galleries, and instant WhatsApp booking integration.',
      highlights: [
        'Live commercial production site running for Decorium Zone',
        'Spatial room monograph & material detail lookbook',
        'Direct inquiry funnel with high conversion rate',
      ],
    },
  },
  {
    number: '02',
    name: 'SHAFIQUE PROPERTIES DHA',
    domain: 'shafique-properties-dha.vercel.app',
    description:
      'High-end real estate portal for premium DHA Lahore commercial & residential properties with interactive listings.',
    tags: ['Real Estate', 'DHA Lahore', 'Property Portal'],
    skills: ['React', 'TypeScript', 'Property Filtering', 'DHA Sector Maps', 'Direct Agent Connect'],
    link: 'https://shafique-properties-dha.vercel.app/',
    screenshot: '/images/shafique-properties-dha.webp',
    screenshotFallback: '/images/shafique-properties-dha.png',
    accentGradient: 'linear-gradient(135deg, #0D0D0F 0%, #1B0D10 50%, #4A0810 100%)',
    accentColor: '#B3121B',
    caseStudy: {
      challenge:
        'DHA Lahore real estate buyers require verified listing data, high-resolution plot walkthroughs, and fast agent response times.',
      solution:
        'Engineered an authoritative property portal featuring phase-by-phase DHA listing filters, investment ROI calculators, and one-tap consultation booking.',
      highlights: [
        'Comprehensive DHA Lahore property inventory & phase breakdown',
        'Mobile-first inquiry capture routing straight to sales executives',
        'Clean, trustworthy luxury interface built for high-ticket buyers',
      ],
    },
  },
  {
    number: '03',
    name: 'MARWA REAL ESTATE',
    domain: 'marwa-real-estate-orion.vercel.app',
    description:
      'Modern property portfolio & prime real estate agency showcase crafted for investors and luxury homebuyers.',
    tags: ['Real Estate', 'Investment', 'Modern Web'],
    skills: ['Next-Gen Web Design', 'Interactive Catalog', 'Investment Calculator', 'Lead Routing'],
    link: 'https://marwa-real-estate-orion.vercel.app/',
    screenshot: '/images/marwa-real-estate.webp',
    screenshotFallback: '/images/marwa-real-estate.png',
    accentGradient: 'linear-gradient(135deg, #0D0D0F 0%, #141417 50%, #3E0910 100%)',
    accentColor: '#E02530',
    caseStudy: {
      challenge:
        'Elevate Marwa Real Estate from traditional property brokers to a modern digital agency attracting overseas investors.',
      solution:
        'Crafted an emerald-accented luxury property monograph highlighting residential towers, commercial plots, and verified developmental timelines.',
      highlights: [
        'Streamlined investor portfolio showcase with yield projections',
        'Fast sub-second page transitions across property tiers',
        'Direct WhatsApp consultation link with pre-filled property IDs',
      ],
    },
  },
  {
    number: '04',
    name: 'ORION IVY REAL ESTATE 3D',
    domain: 'orion-ivy-realestate-3d.vercel.app',
    description:
      'Spatial 3D real estate experience powered by the autonomous Ivy AI Voice Agent for real-time client calls.',
    tags: ['3D WebGL', 'Ivy AI Voice Agent', 'Luxury Estates'],
    skills: ['Three.js & WebGL', 'Vapi AI Voice Integration', 'Spatial 3D Model', 'Real-Time Telephony'],
    link: 'https://orion-ivy-realestate-3d.vercel.app/',
    screenshot: '/images/orion-ivy-realestate-3d.webp',
    screenshotFallback: '/images/orion-ivy-realestate-3d.png',
    accentGradient: 'linear-gradient(135deg, #0D0D0F 0%, #24090E 50%, #520A12 100%)',
    accentColor: '#B3121B',
    caseStudy: {
      challenge:
        'Eliminate manual lead intake delays by pairing an interactive 3D architectural viewer with an AI agent capable of answering voice inquiries in real time.',
      solution:
        'Integrated Three.js architectural rendering with Ivy AI â€” an autonomous voice agent that speaks naturally, qualifies buyers, and schedules private viewings 24/7.',
      highlights: [
        'Interactive 3D building exploration with smooth orbit controls',
        'Live autonomous Ivy AI Voice Assistant answering calls on site',
        'Instant client budget qualification and calendar sync',
      ],
    },
  },
  {
    number: '05',
    name: 'LIVI DEVELOPERS',
    domain: 'livi-developers-sm8p.vercel.app',
    description:
      'Architectural developer portal featuring masterplan visualizers and the autonomous Livi AI Voice Agent.',
    tags: ['Property Developer', 'Livi AI Voice Agent', 'Architecture'],
    skills: ['Developer Portal', 'AI Calling Agent', 'Masterplan Visualizer', 'Enterprise Lead Pipeline'],
    link: 'https://livi-developers-sm8p.vercel.app/',
    screenshot: '/images/livi-developers.webp',
    screenshotFallback: '/images/livi-developers.png',
    accentGradient: 'linear-gradient(135deg, #0D0D0F 0%, #141417 50%, #44090F 100%)',
    accentColor: '#E02530',
    caseStudy: {
      challenge:
        'Large-scale property developers receive hundreds of repetitive investor inquiries across time zones that overwhelm human receptionists.',
      solution:
        'Deployed Livi Developers web hub with Livi AI voice agent embedded directly into the frontend, taking calls, explaining floor plans, and sending summaries.',
      highlights: [
        '24/7 autonomous Livi AI voice receptionist handling buyer queries',
        'Interactive floor plans and developmental milestone trackers',
        'Automatic email and WhatsApp lead dispatch with call transcripts',
      ],
    },
  },
  {
    number: '06',
    name: 'LIVA LUXURY CLOTHING STORE',
    domain: 'liva-luxury-clothing-store.vercel.app',
    description:
      'High-fashion digital atelier & luxury e-commerce experience with tactile product storytelling and smooth animations.',
    tags: ['Fashion & Apparel', 'Luxury E-Commerce', 'Editorial UI/UX'],
    skills: ['Haute Couture Editorial', 'Micro-Interactions', 'Smooth Checkout Flow', 'Lookbook Gallery'],
    link: 'https://liva-luxury-clothing-store.vercel.app/',
    screenshot: '/images/liva-luxury-clothing.webp',
    screenshotFallback: '/images/liva-luxury-clothing.png',
    accentGradient: 'linear-gradient(135deg, #14080A 0%, #320B10 50%, #581016 100%)',
    accentColor: '#E02530',
    caseStudy: {
      challenge:
        'Capture the tactile elegance of high-end fabrics and bespoke tailoring in a digital storefront that rivals European luxury houses.',
      solution:
        'Designed an editorial lookbook storefront with smooth image pan choreography, fabric detail zoom, and frictionless bespoke sizing guides.',
      highlights: [
        'Editorial runway lookbook with atmospheric typography',
        'Sensory product cards with fluid hover transitions',
        'Conversion-optimized mobile shopping experience',
      ],
    },
  },
  {
    number: '07',
    name: 'EMPIRE CORE',
    domain: 'empire-core-z1bq.vercel.app',
    description:
      'Futuristic urban footwear and performance sneaker experience engineered with dynamic dark aesthetics.',
    tags: ['Streetwear', 'Footwear E-Commerce', 'Dark Theme'],
    skills: ['Urban Streetwear UI', 'Dynamic Product Lab', '360 Sneaker Spin', 'Next-Gen Motion'],
    link: 'https://empire-core-z1bq.vercel.app/',
    screenshot: '/images/empire-core.webp',
    screenshotFallback: '/images/empire-core.png',
    accentGradient: 'linear-gradient(135deg, #0D0D0F 0%, #141417 50%, #380A0F 100%)',
    accentColor: '#B3121B',
    caseStudy: {
      challenge:
        'Create a bold, high-octane sneaker drop site that energizes Gen-Z streetwear enthusiasts and collectors.',
      solution:
        'Engineered an industrial obsidian interface featuring limited-edition drop countdowns, dynamic sneaker spec breakdowns, and rapid cart checkout.',
      highlights: [
        'High-energy urban dark aesthetic with neon blue accents',
        'Interactive sneaker specification and material breakdown',
        'Sub-second cart and checkout journey built for drops',
      ],
    },
  },
  {
    number: '08',
    name: 'SAFA 3D EXPERIENCE',
    domain: 'safa-3d-experience.vercel.app',
    description:
      'Luxury Haute Parfumerie website featuring real-time 3D interactive flacon bottles and olfactory note notes.',
    tags: ['Haute Parfumerie', '3D WebGL', 'Luxury Brand'],
    skills: ['Three.js Flacon Glass', 'Olfactory Pyramids', 'Sensory Motion', 'VIP Order Funnel'],
    link: 'https://safa-3d-experience.vercel.app/',
    screenshot: '/images/safa-3d-experience.webp',
    screenshotFallback: '/images/safa-3d-experience.png',
    accentGradient: 'linear-gradient(135deg, #140B0C 0%, #2B0B0F 50%, #4C0D12 100%)',
    accentColor: '#E02530',
    caseStudy: {
      challenge:
        'Translate the intangible luxury of niche perfumery and precious oud oils into an immersive 3D digital art piece.',
      solution:
        'Created a WebGL flacon showcase with interactive glass refraction, dynamic scent pyramid breakdowns, and private VIP sample order routing.',
      highlights: [
        'Real-time 3D glass perfume bottle with reflection & caustics',
        'Interactive top, heart, and base olfactory note visualizer',
        'Prestigious Middle Eastern luxury aesthetic tailored for UAE clients',
      ],
    },
  },
  {
    number: '09',
    name: 'VERITAS SMARTWATCH',
    domain: 'veritas-smartwatch.vercel.app',
    description:
      'Next-generation wearable technology website showcasing biometric sensors and hardware engineering.',
    tags: ['Wearable Tech', 'Hardware Showcase', 'Apple Aesthetic'],
    skills: ['Precision Hardware UI', 'Interactive Sensor Demos', 'Titanium Casing 3D', 'Tech Specs Grid'],
    link: 'https://veritas-smartwatch.vercel.app/',
    screenshot: '/images/veritas-smartwatch.webp',
    screenshotFallback: '/images/veritas-smartwatch.png',
    accentGradient: 'linear-gradient(135deg, #0D0D0F 0%, #141417 50%, #3E080E 100%)',
    accentColor: '#B3121B',
    caseStudy: {
      challenge:
        'Present cutting-edge smartwatch hardware and biometric health software with Apple-caliber precision and clarity.',
      solution:
        'Built a cinematic hardware product page with micro-interaction sensor demos, battery life comparisons, and responsive spec tables.',
      highlights: [
        'Apple-level precision typography and dark titanium aesthetic',
        'Interactive health sensor metrics and display modes',
        'Global pre-order and reservation pipeline with zero friction',
      ],
    },
  },
  {
    number: '10',
    name: '360 Renter',
    domain: '',
    description: 'Security hardening & handover',
    tags: ['Security hardening & handover', 'Delivered'],
    skills: ['Security hardening & handover'],
    screenshot: '',
    screenshotFallback: '',
    accentGradient: 'linear-gradient(135deg, #0D0D0F 0%, #141417 50%, #3B080D 100%)',
    accentColor: '#E02530',
    caseStudy: {
      challenge: '',
      solution: '',
      highlights: [
        'Private GitHub backup and security audit of the Lovable app',
        'Database lockdown with row-level security and secure admin authentication',
        'Custom domain, SSL and Cloudflare protection',
        '2FA guidance and live admin dashboard walkthrough',
      ],
    },
  },
];

export const PROJECTS_COMING_SOON = {
  status: 'IN PROGRESS',
  badge: 'CONFIDENTIAL BUILD IN LAB',
  title: 'COMING SOON',
  description: 'Another project is on its way.',
} as const;
