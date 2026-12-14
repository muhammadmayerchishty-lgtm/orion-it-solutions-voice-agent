import { useRef, useState } from 'react';
import {
  Check,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Layers,
  Bot,
  Cpu,
  Crown,
  FileText,
  Clock,
  Zap,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { useSmoothScroll } from '../components/SmoothScrollProvider';
import { useHorrorReveal } from '../lib/useHorrorReveal';
import { CardScratchMark, SplatterSideEdge } from '../components/horror/HorrorTextures';

export interface PricingTier {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  pkr: string;
  aed: string;
  flagship?: boolean;
  accent: 'blue' | 'purple' | 'green' | 'gold';
  icon: typeof Layers;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'digital-presence',
    number: '01',
    name: 'ORION Digital Presence',
    subtitle: 'Foundation Website & Visual Identity',
    pkr: 'PKR 55,000',
    aed: 'AED 1,500',
    accent: 'blue',
    icon: Layers,
    features: [
      'Up to 5 custom-designed pages',
      'Mobile-responsive website',
      'Services and portfolio showcase',
      'Contact form & WhatsApp integration',
      'Basic on-page SEO architecture',
      'Deployment and handover',
    ],
  },
  {
    id: 'intelligent-reception',
    number: '02',
    name: 'ORION Intelligent Reception',
    subtitle: '24/7 AI Customer Assistant',
    pkr: 'PKR 95,000',
    aed: 'AED 2,500',
    accent: 'purple',
    icon: Bot,
    features: [
      'AI inquiry assistant (website or voice, as scoped)',
      'Business FAQs knowledge training',
      'Lead information collection',
      'Inquiry notifications & dispatch',
      'One agreed integration',
      'Testing and handover',
    ],
  },
  {
    id: 'business-automation',
    number: '03',
    name: 'ORION Business Automation',
    subtitle: 'Streamlined Lead & Booking Pipelines',
    pkr: 'PKR 125,000',
    aed: 'AED 3,000',
    accent: 'green',
    icon: Cpu,
    features: [
      'Full CRM setup & configuration',
      'Lead capture workflow',
      'Automated client notifications',
      'Automated follow-up workflow',
      'One booking or calendar integration',
      'Basic analytics reporting',
    ],
  },
  {
    id: 'complete-business-system',
    number: '04',
    name: 'ORION Complete Business System',
    subtitle: 'End-to-End Enterprise Growth Engine',
    pkr: 'PKR 225,000',
    aed: 'AED 5,000',
    flagship: true,
    accent: 'gold',
    icon: Crown,
    features: [
      'Premium custom website experience',
      'Autonomous AI inquiry assistant',
      'Comprehensive lead qualification',
      'Full CRM pipeline integration',
      'Consultation booking workflow',
      'Automated multi-step follow-ups',
      'Deployment, handover & team training',
    ],
  },
];

export const MONTHLY_CARE_PLANS = [
  { name: 'Website Care', pkr: 'PKR 5,000 / mo', aed: 'AED 150 / mo', desc: 'Updates, uptime monitoring, security & minor improvements' },
  { name: 'AI System Care', pkr: 'PKR 12,000 / mo', aed: 'AED 350 / mo', desc: 'Prompt tuning, model optimization, intent tweaks & logs' },
  { name: 'Automation Care', pkr: 'PKR 15,000 / mo', aed: 'AED 450 / mo', desc: 'Webhook maintenance, CRM sync, error handling & alerts' },
  { name: 'Managed Business System', pkr: 'PKR 25,000 / mo', aed: 'AED 700 / mo', desc: 'Full-suite proactive support across web, AI & automations' },
];

export const WORK_STEPS = [
  { num: '01', title: '50% Advance', desc: 'Work begins once scope is agreed and 50% advance is received.' },
  { num: '02', title: 'Build & Review', desc: 'We design and engineer to scope with structured revision rounds.' },
  { num: '03', title: 'Final 50% & Handover', desc: 'The remaining 50% is paid before production deployment & handover.' },
];

interface PricingSectionProps {
  sectionId?: string;
  eyebrow?: string;
}

export function PricingSection({
  sectionId = 'pricing',
  eyebrow = '08 / INVESTMENT & TIERS',
}: PricingSectionProps = {}) {
  const [currency, setCurrency] = useState<'PKR' | 'AED'>('PKR');
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  useHorrorReveal(sectionRef);

  const getAccentColors = (accent: PricingTier['accent'], flagship?: boolean) => {
    if (flagship) {
      return {
        badgeBg: 'bg-[#C4121C] border-[#FF2A36]/65 text-[#F1EBDD]',
        border: 'border-[#FF2A36]/65 hover:border-[#FF2A36] shadow-[0_24px_75px_rgba(196,18,28,0.34)]',
        glow: 'from-[#C4121C]/40 via-[#5C060B]/22 to-transparent',
        iconBox: 'bg-[#C4121C]/22 text-[#FF2A36] border-[#FF2A36]/55',
        check: 'text-[#FF2A36]',
        priceColor: 'text-[#F1EBDD]',
      };
    }
    switch (accent) {
      case 'blue':
      case 'purple':
      case 'green':
      default:
        return {
          badgeBg: 'bg-[#C4121C]/18 border-[#FF2A36]/45 text-[#F1EBDD]',
          border: 'border-[#C4121C]/26 hover:border-[#FF2A36]/68 shadow-[0_22px_56px_rgba(0,0,0,0.92)]',
          glow: 'from-[#C4121C]/25 via-transparent to-transparent',
          iconBox: 'bg-[#C4121C]/18 text-[#FF2A36] border-[#C4121C]/50',
          check: 'text-[#FF2A36]',
          priceColor: 'text-[#F1EBDD]',
        };
    }
  };

  return (
    <section
      id={sectionId}
      ref={sectionRef}
      className="horror-section-spotlight relative z-10 py-[120px] md:py-[140px]"
    >
      <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Section Header & Currency Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 md:mb-16">
          <SectionHeading
            eyebrow={eyebrow}
            firstLine="SERVICE PACKAGES"
            secondLine="& PRICING."
            accentColor="gold"
            subtitle="Four transparent packages built to grow with your business. Same high-standard inclusions apply across Pakistan and the UAE."
          />

          {/* Currency Toggle (PKR / AED) */}
          <div className="flex items-center gap-3 p-1.5 rounded-full bg-[#0D0D0F] border border-[rgba(255,255,255,0.1)] backdrop-blur-xl shrink-0 self-start lg:self-end">
            <span className="font-mono-label text-[10px] text-[#A8A398] px-3">
              MARKET CURRENCY:
            </span>
            <button
              type="button"
              onClick={() => setCurrency('PKR')}
              data-cursor-hover="true"
              className={`px-4 py-2 rounded-full font-mono-label text-[11px] font-bold transition-all cursor-pointer ${
                currency === 'PKR'
                  ? 'bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] text-[#ECE6D8] shadow-[0_0_20px_rgba(179,18,27,0.5)]'
                  : 'text-[#A8A398] hover:text-[#ECE6D8]'
              }`}
            >
              ðŸ‡µðŸ‡° PKR (Pakistan)
            </button>
            <button
              type="button"
              onClick={() => setCurrency('AED')}
              data-cursor-hover="true"
              className={`px-4 py-2 rounded-full font-mono-label text-[11px] font-bold transition-all cursor-pointer ${
                currency === 'AED'
                  ? 'bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] text-[#ECE6D8] shadow-[0_0_20px_rgba(179,18,27,0.5)]'
                  : 'text-[#A8A398] hover:text-[#ECE6D8]'
              }`}
            >
              ðŸ‡¦ðŸ‡ª AED (UAE)
            </button>
          </div>
        </div>

        {/* 4 Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const styles = getAccentColors(tier.accent, tier.flagship);
            const IconComponent = tier.icon;
            const price = currency === 'PKR' ? tier.pkr : tier.aed;
            const altPrice = currency === 'PKR' ? tier.aed : tier.pkr;

            return (
              <div
                key={tier.id}
                data-reveal
                className={`orion-card-lift group relative rounded-[24px] bg-[#070709]/96 backdrop-blur-2xl border p-7 sm:p-8 flex flex-col justify-between overflow-hidden ${styles.border}`}
              >
                <SplatterSideEdge className="absolute left-0 top-0 h-full w-3 opacity-55" />
                <CardScratchMark className="absolute -top-1 -right-1 w-16 h-16 opacity-35" />

                {/* Torn Crimson Top Header Slash on Flagship System */}
                {tier.flagship && (
                  <div
                    className="horror-torn-strip absolute top-0 inset-x-0 h-3 bg-gradient-to-r from-[#5C060B] via-[#FF2A36] to-[#5C060B] pointer-events-none"
                    aria-hidden="true"
                  />
                )}

                {/* Ambient Top Glow */}
                <div
                  className={`absolute top-0 inset-x-0 h-40 rounded-t-[24px] bg-gradient-to-b ${styles.glow} pointer-events-none opacity-65`}
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  {/* Tier Number & Flagship Badge */}
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span className="font-mono-label text-[13px] font-bold text-[#A8A398] tabular-nums">
                      TIER {tier.number}
                    </span>

                    {tier.flagship ? (
                      <span className="px-3 py-1 rounded-full bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] text-[#ECE6D8] font-mono-label text-[9.5px] font-semibold tracking-wider shadow-[0_0_16px_rgba(179,18,27,0.6)]">
                        â˜… FLAGSHIP SYSTEM
                      </span>
                    ) : (
                      <span className={`px-2.5 py-0.5 rounded-full border font-mono-label text-[9px] ${styles.badgeBg}`}>
                        ONE-TIME
                      </span>
                    )}
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${styles.iconBox}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-[17px] text-[#ECE6D8] leading-snug">
                        {tier.name}
                      </h3>
                    </div>
                  </div>

                  <p className="font-body text-[13px] text-[#A8A398] leading-relaxed mb-6">
                    {tier.subtitle}
                  </p>

                  {/* Price Tag */}
                  <div className="p-4 rounded-2xl bg-[#141417] border border-[rgba(255,255,255,0.08)] mb-6">
                    <div className="font-display text-[24px] sm:text-[28px] tracking-tight text-[#ECE6D8]">
                      {price}
                    </div>
                    <div className="flex items-center justify-between mt-1 font-mono-label text-[10px] text-[#A8A398]">
                      <span>One-time implementation</span>
                      <span className="text-[#A8A398]/85">({altPrice})</span>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 pt-2">
                    <span className="font-mono-label text-[10px] text-[#A8A398] uppercase block mb-3">
                      INCLUDED IN SCOPE
                    </span>
                    {tier.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-2.5 text-[13px] font-body text-[#ECE6D8]/90 leading-tight">
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${styles.check}`} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Action Button & View Package Link */}
                <div className="relative z-10 mt-8 pt-5 border-t border-[rgba(255,255,255,0.08)] flex flex-col gap-3">
                  <a
                    href={`https://wa.me/923164338095?text=Hello%20ORION%20IT%20SOLUTIONS%2C%20I%20am%20interested%20in%20the%20${encodeURIComponent(tier.name)}%20package.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-hover="true"
                    className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full font-mono-label text-[11px] font-semibold px-5 py-3 transition-all duration-200 ${
                      tier.flagship
                        ? 'bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] text-[#ECE6D8] border border-[#E02530]/60 shadow-[0_0_26px_rgba(179,18,27,0.5)] hover:shadow-[0_0_36px_rgba(224,37,48,0.75)]'
                        : 'bg-[#141417] text-[#ECE6D8] border border-[#B3121B]/55 hover:border-[#E02530] hover:bg-[#B3121B]/16'
                    }`}
                  >
                    <span>SELECT PACKAGE</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#contact', -20);
                    }}
                    data-cursor-hover="true"
                    className="inline-flex items-center justify-center gap-1.5 font-mono-label text-[10.5px] font-semibold text-[#E02530] hover:text-[#ECE6D8] transition-colors py-1"
                  >
                    <span>View package</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mandatory Footnote */}
        <div
          data-reveal
          className="mt-8 p-4 sm:p-5 rounded-2xl bg-[#0D0D0F]/90 border border-[rgba(255,255,255,0.08)] flex items-center justify-between flex-wrap gap-3 font-mono-label text-[11.5px] text-[#A8A398]"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E02530]" />
            <span>
              <strong className="text-[#ECE6D8]">Note:</strong> AI usage, telephony, and monthly care plans are charged separately.
            </span>
          </div>
          <span className="text-[#A8A398]/85">
            Introductory launch pricing for both markets Â· Larger scopes quoted on request
          </span>
        </div>

        {/* Monthly Care Plans Table */}
        <div
          data-reveal
          className="mt-14 p-6 sm:p-8 rounded-[32px] bg-[#0D0D0F]/90 border border-[rgba(255,255,255,0.08)] backdrop-blur-xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-[rgba(255,255,255,0.08)]">
            <div>
              <span className="font-mono-label text-[10px] text-[#E02530] uppercase block mb-1">
                POST-LAUNCH MAINTENANCE
              </span>
              <h3 className="font-display text-[18px] sm:text-[20px] uppercase text-[#ECE6D8]">
                Optional Monthly Care Plans
              </h3>
            </div>
            <span className="font-mono-label text-[10.5px] text-[#A8A398]">
              SUPPORT Â· MONITORING Â· CONTINUOUS IMPROVEMENTS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {MONTHLY_CARE_PLANS.map((plan) => (
              <div
                key={plan.name}
                data-reveal
                className="orion-card-lift p-5 rounded-2xl bg-[#141417] border border-[rgba(255,255,255,0.08)] flex flex-col justify-between"
              >
                <div>
                  <h4 className="font-display text-[15px] text-[#ECE6D8] mb-1">
                    {plan.name}
                  </h4>
                  <p className="font-body text-[12px] text-[#A8A398] leading-relaxed mb-4">
                    {plan.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-[rgba(255,255,255,0.08)] font-mono-label text-[12px] font-bold text-[#E02530]">
                  {currency === 'PKR' ? plan.pkr : plan.aed}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How We Work 3-Step Milestone Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {WORK_STEPS.map((step) => (
            <div
              key={step.num}
              data-reveal
              className="orion-card-lift p-6 rounded-[24px] bg-[#0D0D0F]/90 border border-[rgba(255,255,255,0.08)] flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-[#B3121B]/18 border border-[#E02530]/45 font-mono-label font-bold text-[14px] text-[#E02530] flex items-center justify-center shrink-0">
                {step.num}
              </div>
              <div>
                <h4 className="font-display text-[15px] uppercase text-[#ECE6D8] mb-1">
                  {step.title}
                </h4>
                <p className="font-body text-[13px] text-[#A8A398] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CALL TO ACTION BLOCK: 'Grow Your Brand' + Animated WhatsApp Button */}
        <div
          data-reveal
          className="mt-16 text-center rounded-[28px] bg-gradient-to-b from-[#120709] via-[#070709] to-[#030304] border border-[#FF2A36]/45 p-8 sm:p-12 lg:p-16 shadow-[0_28px_90px_rgba(196,18,28,0.32)] relative overflow-hidden"
        >
          <SplatterSideEdge className="absolute left-0 top-0 h-full w-4 opacity-60" />
          <CardScratchMark className="absolute -top-2 -right-2 w-20 h-20 opacity-45" />

          {/* Torn Blood-Crimson Top Ribbon */}
          <div
            className="horror-torn-strip absolute top-0 inset-x-0 h-4 bg-gradient-to-r from-[#5C060B] via-[#FF2A36] to-[#5C060B] opacity-85 pointer-events-none"
            aria-hidden="true"
          />

          {/* Conical Spotlight + Crimson Glow */}
          <div
            className="absolute inset-0 pointer-events-none opacity-55"
            style={{
              background:
                'radial-gradient(circle at 50% 24%, rgba(224,37,48,0.28) 0%, rgba(110,10,16,0.2) 45%, transparent 72%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <span className="font-mono-label text-[11px] font-semibold tracking-[0.2em] uppercase text-[#ECE6D8] mb-4 px-4 py-1.5 rounded-full bg-[#B3121B]/18 border border-[#E02530]/40">
              LET&apos;S BUILD YOUR SYSTEM
            </span>

            {/* Exact Tagline in Bold Attractive Typography */}
            <h3
              className="font-display uppercase tracking-tight text-[#ECE6D8] leading-none mb-6 horror-title-glow"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                textWrap: 'balance',
              }}
            >
              Grow Your <span className="text-signature-gradient">Brand.</span>
            </h3>

            <p className="font-body text-[16px] sm:text-[18px] text-[#A8A398] leading-relaxed mb-8 max-w-xl">
              Book a short discovery call with Muhammad Mayer Chishty. We discuss your exact project scope, timeline, and automation goals.
            </p>

            {/* Engaging Animated WhatsApp Button */}
            <a
              href="https://wa.me/923164338095?text=Hello%20ORION%20IT%20SOLUTIONS%2C%20I%20am%20ready%20to%20grow%20my%20brand.%20Let%27s%20discuss%20pricing%20and%20implementation."
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover="true"
              className="group relative inline-flex items-center gap-3.5 px-8 sm:px-10 py-4 sm:py-4.5 rounded-full bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] text-[#ECE6D8] border border-[#E02530]/60 font-mono-label font-semibold text-[13px] sm:text-[14px] tracking-wide transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_35px_rgba(179,18,27,0.65)] hover:shadow-[0_0_55px_rgba(224,37,48,0.9)] overflow-hidden"
            >
              {/* Pulsing ring animation */}
              <span className="absolute inset-0 rounded-full bg-white/15 animate-ping opacity-25 pointer-events-none" />

              {/* WhatsApp Icon */}
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="transition-transform duration-300 group-hover:rotate-12 shrink-0"
                aria-hidden="true"
              >
                <path d="M12.031 0C5.394 0 0 5.394 0 12.031c0 2.12.553 4.19 1.603 6.009L.068 23.932l6.064-1.589a12.012 12.012 0 005.899 1.545h.005c6.632 0 12.026-5.394 12.026-12.031C24.062 5.394 18.663 0 12.031 0zm0 22.029h-.004a9.98 9.98 0 01-5.086-1.39l-.365-.216-3.778.99.1-3.684-.237-.377A9.976 9.976 0 012.026 12.03C2.026 6.516 6.517 2.026 12.031 2.026c2.673 0 5.186 1.042 7.078 2.934a9.948 9.948 0 012.929 7.071c0 5.515-4.49 10.005-10.007 10.005zm5.485-7.483c-.3-.15-1.776-.877-2.052-.977-.275-.1-.475-.15-.675.15-.2.3-.775.976-.95 1.176-.175.2-.35.225-.65.075-.3-.15-1.267-.467-2.413-1.49-.893-.797-1.496-1.782-1.671-2.083-.175-.3-.019-.462.131-.611.135-.135.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.675-1.626-.925-2.228-.243-.585-.49-.506-.675-.515-.175-.009-.375-.011-.575-.011-.2 0-.525.075-.8.375-.275.3-1.05 1.026-1.05 2.502 0 1.476 1.075 2.899 1.225 3.1.15.2 2.115 3.23 5.123 4.53 3.008 1.3 3.008.867 3.558.817.55-.05 1.776-.726 2.026-1.427.25-.7.25-1.301.175-1.427-.075-.125-.275-.2-.575-.35z" />
              </svg>
              <span>CHAT ON WHATSAPP (+92 316 4338095)</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>

            <div className="mt-4 font-mono-label text-[11px] text-[#A8A398]">
              Typically replies in minutes Â· Direct communication with Mayer
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
