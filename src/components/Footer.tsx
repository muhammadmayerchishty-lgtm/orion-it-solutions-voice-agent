import React, { useRef } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { OrionLogo } from './OrionLogo';
import { NAV_ITEMS } from './Navbar';
import { useSmoothScroll } from './SmoothScrollProvider';
import { useRouter } from '../lib/router';
import { WHATSAPP_APPOINTMENT_URL } from '../sections/ContactSection';
import { useHorrorReveal } from '../lib/useHorrorReveal';
import { HorrorFooterStrip } from './horror/HorrorFooterStrip';

const FOOTER_SERVICES = [
  { label: 'Website Design & Development', to: '/#services' },
  { label: 'UI/UX Design', to: '/#services' },
  { label: 'Graphic Design & Brand Identity', to: '/#services' },
  { label: 'Business Websites', to: '/#projects' },
  { label: 'AI Automation & Workflows', to: '/#ai' },
  { label: 'AI Voice Agents for Business', to: '/ai-voice-agents-for-business' },
];

const FOOTER_SOCIALS = [
  {
    label: 'WhatsApp (+92 316 4338095)',
    href: WHATSAPP_APPOINTMENT_URL,
    icon: MessageCircle,
    external: true,
  },
  {
    label: 'Email (muhammadmayerchishty@gmail.com)',
    href: 'mailto:muhammadmayerchishty@gmail.com',
    icon: Mail,
    external: false,
  },
  {
    label: 'Instagram (@mayeroutreach_1)',
    href: 'https://www.instagram.com/mayeroutreach_1',
    icon: Instagram,
    external: true,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/muhammad-mayer-chishty-8b269341a/',
    icon: Linkedin,
    external: true,
  },
  {
    label: 'Mayer Portfolio',
    href: 'https://muhammad-mayer-portfolio.vercel.app/',
    icon: Globe,
    external: true,
  },
];

export function Footer() {
  const { scrollTo } = useSmoothScroll();
  const { pathname, navigate } = useRouter();
  const footerRef = useRef<HTMLElement>(null);

  useHorrorReveal(footerRef);

  const handleInternalLink = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    if (target.startsWith('/#') || target.startsWith('#')) {
      const hash = target.startsWith('/#') ? target.slice(1) : target;
      if (pathname !== '/') {
        navigate(`/${hash === '#home' ? '' : hash}`);
      } else {
        scrollTo(hash, -20);
      }
      return;
    }
    navigate(target);
  };

  const handleFaqClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (pathname === '/ai-voice-agents-for-business') {
      scrollTo('#faq', -20);
      return;
    }
    if (pathname !== '/') {
      navigate('/#faq');
    } else {
      scrollTo('#faq', -20);
    }
  };

  const handleBackToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (pathname === '/') {
      scrollTo('#home', 0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="horror-section-spotlight relative z-10 border-t border-[#C4121C]/45 bg-[#030304] overflow-hidden"
    >
      {/* Top Crimson Overhead Glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-52"
        style={{
          background:
            'radial-gradient(ellipse 68% 100% at 50% 0%, rgba(196, 18, 28, 0.2) 0%, transparent 74%)',
        }}
        aria-hidden="true"
      />

      {/* Top Row: Existing OrionLogo on Left + Quick Links, Contact Details & Social Icons */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-10 pt-16 md:pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-[rgba(255,255,255,0.08)]">
          {/* Brand Column (4 Cols) */}
          <div data-reveal className="lg:col-span-4 flex flex-col items-start">
            <OrionLogo size={42} showWordmark={true} />
            <p className="mt-4 font-body font-medium text-[16px] text-[#F1EBDD]">
              Where Brands Become Stars.
            </p>
            <p className="mt-2 font-body text-[14px] text-[#ABA59A] max-w-sm leading-relaxed">
              Independent digital studio in Lahore, Pakistan crafting premium websites, brand
              identities, and AI-powered enquiry experiences.
            </p>

            {/* Social Icons Row */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {FOOTER_SOCIALS.map((item) => {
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
                    className="w-10 h-10 rounded-full bg-[#09090B] border border-[#C4121C]/45 flex items-center justify-center text-[#ABA59A] hover:text-[#F1EBDD] hover:border-[#FF2A36] hover:bg-[#C4121C]/25 hover:shadow-[0_0_20px_rgba(196,18,28,0.5)] transition-all duration-200"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 1: Quick Links (2 Cols) */}
          <div data-reveal className="lg:col-span-2">
            <div className="font-mono-label text-[11px] font-semibold text-[#FF2A36] mb-4">
              QUICK LINKS
            </div>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={pathname === '/' ? item.href : `/${item.href === '#home' ? '' : item.href}`}
                    onClick={(e) => handleInternalLink(e, item.href)}
                    data-cursor-hover="true"
                    className="font-body text-[14px] text-[#ABA59A] hover:text-[#F1EBDD] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Services (3 Cols) */}
          <div data-reveal className="lg:col-span-3">
            <div className="font-mono-label text-[11px] font-semibold text-[#FF2A36] mb-4">
              SERVICES
            </div>
            <ul className="space-y-2.5">
              {FOOTER_SERVICES.map((srv) => (
                <li key={srv.label}>
                  <a
                    href={srv.to}
                    onClick={(e) => handleInternalLink(e, srv.to)}
                    data-cursor-hover="true"
                    className={`font-body text-[14px] transition-colors ${
                      srv.to === '/ai-voice-agents-for-business'
                        ? 'text-[#FF2A36] hover:text-[#F1EBDD] font-medium'
                        : 'text-[#ABA59A] hover:text-[#F1EBDD]'
                    }`}
                  >
                    {srv.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Details (3 Cols) */}
          <div data-reveal className="lg:col-span-3">
            <div className="font-mono-label text-[11px] font-semibold text-[#FF2A36] mb-4">
              CONTACT
            </div>
            <ul className="space-y-3">
              <li>
                <a
                  href={WHATSAPP_APPOINTMENT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover="true"
                  className="inline-flex items-center gap-2 font-body text-[14px] text-[#F1EBDD] hover:text-[#FF2A36] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#FF2A36] shrink-0" aria-hidden="true" />
                  <span>+92 316 4338095</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-75 shrink-0" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:muhammadmayerchishty@gmail.com"
                  data-cursor-hover="true"
                  className="inline-flex items-center gap-2 font-body text-[14px] text-[#ABA59A] hover:text-[#F1EBDD] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#FF2A36] shrink-0" aria-hidden="true" />
                  <span className="truncate max-w-[230px]">muhammadmayerchishty@gmail.com</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2 font-body text-[14px] text-[#ABA59A]">
                <MapPin className="w-3.5 h-3.5 text-[#FF2A36] shrink-0" aria-hidden="true" />
                <span>Lahore, Pakistan</span>
              </li>
              <li>
                <a
                  href="https://muhammad-mayer-portfolio.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover="true"
                  className="inline-flex items-center gap-1.5 font-mono-label text-[11px] text-[#FF2A36] hover:text-[#F1EBDD] transition-colors pt-1"
                >
                  <span>MAYER PORTFOLIO</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Full-Width Code-Built Graveyard Horror Illustration Strip */}
      <HorrorFooterStrip />

      {/* Solid Crimson #C4121C Bottom Bar with High-Contrast #F1EBDD Text */}
      <div className="relative z-20 w-full bg-[#C4121C] border-t border-[#FF2A36]/70 text-[#F1EBDD]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10 py-3.5 flex items-center justify-between gap-4">
          {/* Left: FAQs Link (Privacy Policy omitted because site has no Privacy Policy page) */}
          <div className="flex items-center gap-5 min-w-[72px]">
            <a
              href="#faq"
              onClick={handleFaqClick}
              data-cursor-hover="true"
              className="min-h-[44px] inline-flex items-center font-mono-label text-[11px] sm:text-[12px] font-semibold text-[#F1EBDD] hover:text-white underline-offset-4 hover:underline transition-colors"
            >
              FAQs
            </a>
          </div>

          {/* Center: ORION IT SOLUTIONS */}
          <div className="font-display uppercase tracking-[0.14em] text-[15px] sm:text-[18px] text-[#F1EBDD] text-center leading-none">
            ORION IT SOLUTIONS
          </div>

          {/* Right: Round Red Back-to-Top Button (kept clear of sticky right-6 floating assistant/WhatsApp buttons) */}
          <div className="flex items-center justify-end mr-16 sm:mr-20 lg:mr-16 shrink-0">
            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              title="Back to top"
              data-cursor-hover="true"
              className="group w-11 h-11 rounded-full bg-[#5C060B] border border-[#F1EBDD]/60 hover:bg-[#FF2A36] hover:border-[#F1EBDD] text-[#F1EBDD] shadow-[0_6px_18px_rgba(3,3,4,0.55)] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <ArrowUp className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

