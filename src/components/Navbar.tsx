import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { OrionLogo } from './OrionLogo';
import { useSmoothScroll } from './SmoothScrollProvider';
import { useRouter } from '../lib/router';
import { ROOMS } from '../haunted/rooms';
import { ScrambleText } from './ScrambleText';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'services', label: 'SERVICES', href: '#services' },
  { id: 'ai', label: 'AI AUTOMATION', href: '#ai' },
  { id: 'projects', label: 'PROJECTS', href: '#projects' },
  { id: 'founder', label: 'MAYER', href: '#founder' },
  { id: 'certifications', label: 'CREDENTIALS', href: '#certifications' },
  { id: 'pricing', label: 'PRICING', href: '#pricing' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

export function Navbar({ haunted = false }: { haunted?: boolean }) {
  const [activeId, setActiveId] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState<boolean>(false);
  const { scrollTo } = useSmoothScroll();
  const { pathname, navigate } = useRouter();

  useEffect(() => {
    let rafId: number | null = null;

    const updateOnScroll = () => {
      rafId = null;
      const y = window.scrollY;
      const nextScrolled = y > 48;
      setIsScrolled((prev) => (prev !== nextScrolled ? nextScrolled : prev));

      if (pathname === '/ai-voice-agents-for-business') {
        setActiveId('ai-voice-agents');
        return;
      }

      if (haunted) {
        const activeRoom = document.querySelector<HTMLElement>('[data-active-room]')?.dataset.activeRoom;
        const room = ROOMS.find(({ id }) => id === activeRoom);
        if (room) setActiveId((previous) => room.sectionIds.some((id) => id === previous)
          ? previous : room.sectionIds[0]);
        return;
      }

      const viewportMiddle = y + window.innerHeight * 0.35;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const item = NAV_ITEMS[i];
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= viewportMiddle) {
          setActiveId((prev) => (prev !== item.id ? item.id : prev));
          break;
        }
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateOnScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateOnScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [pathname, haunted]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    e.preventDefault();
    setActiveId(item.id);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    if (pathname !== '/') {
      navigate(`/${item.href === '#home' ? '' : item.href}`);
    } else {
      scrollTo(item.href, -20);
    }
  };

  const handleVoicePageClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    navigate('/ai-voice-agents-for-business');
  };

  return (
    <>
      <header className={'fixed top-4 md:top-6 inset-x-0 z-50 flex justify-center px-4 pointer-events-none' + (haunted ? ' haunted-nav' : '')}>
        <motion.nav
          aria-label="Primary Navigation"
          initial={{ y: -24, opacity: 0 }}
          animate={{
            y: 0,
            opacity: 1,
            scale: isScrolled ? 0.965 : 1,
          }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-auto w-full max-w-[1260px] rounded-full border border-[rgba(255,255,255,0.09)] border-b border-b-[#B3121B]/75 bg-[rgba(3,3,4,0.88)] backdrop-blur-2xl shadow-[0_22px_54px_rgba(0,0,0,0.94),0_2px_22px_rgba(179,18,27,0.22),inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-300 ${
            isScrolled ? 'py-2 px-4 md:px-5' : 'py-2.5 md:py-3 px-4 md:px-6'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            {/* Left: Ring Mark + Wordmark "ORION" / "IT SOLUTIONS" */}
            <a
              href="/"
              onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E02530] rounded-full pr-2 shrink-0"
              data-cursor-hover="true"
            >
              <OrionLogo size={isScrolled ? 34 : 38} showWordmark={true} />
            </a>

            {/* Center Links (Desktop) */}
            <div className="hidden xl:flex items-center gap-0.5 rounded-full bg-[#0D0D0F]/85 p-1 border border-[rgba(255,255,255,0.08)]">
              {NAV_ITEMS.map((item) => {
                const isServices = item.id === 'services';
                const isActive =
                  activeId === item.id ||
                  (isServices && pathname === '/ai-voice-agents-for-business');

                if (isServices) {
                  return (
                    <div
                      key={item.id}
                      className="relative"
                      onMouseEnter={() => setServicesDropdownOpen(true)}
                      onMouseLeave={() => setServicesDropdownOpen(false)}
                    >
                      <a
                        href={pathname === '/' ? item.href : `/${item.href}`}
                        onClick={(e) => handleNavClick(e, item)}
                        aria-haspopup="true"
                        aria-expanded={servicesDropdownOpen}
                        data-cursor-hover="true"
                        className={`relative px-3.5 py-2 rounded-full font-mono-label text-[10.5px] font-medium whitespace-nowrap transition-colors duration-200 inline-flex items-center gap-1 ${
                          isActive ? 'text-[#ECE6D8]' : 'text-[#A8A398] hover:text-[#E02530]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="navbar-active-pill"
                            className="absolute inset-0 rounded-full bg-gradient-to-r from-[#B3121B]/35 to-[#6E0A10]/45 border border-[#E02530]/60 shadow-[0_0_20px_rgba(179,18,27,0.38)]"
                            transition={{
                              type: 'spring',
                              stiffness: 380,
                              damping: 32,
                            }}
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-1">
                          <ScrambleText
                            text={item.label}
                            trigger="hover"
                            hoverMsPerChar={20}
                          />
                          <ChevronDown className="w-3 h-3 opacity-80" aria-hidden="true" />
                        </span>
                      </a>

                      <AnimatePresence>
                        {servicesDropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.96 }}
                            transition={{ duration: 0.18 }}
                            className="absolute left-0 top-full pt-2.5 w-72 z-50"
                          >
                            <div className="rounded-2xl bg-[#0D0D0F]/95 border border-[rgba(255,255,255,0.08)] border-b-[#B3121B]/55 backdrop-blur-2xl shadow-[0_24px_60px_rgba(0,0,0,0.92)] p-2 space-y-1">
                              <a
                                href={pathname === '/' ? '#services' : '/#services'}
                                onClick={(e) => handleNavClick(e, item)}
                                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-[#B3121B]/12 font-mono-label text-[10.5px] text-[#ECE6D8] transition-colors"
                              >
                                <span>ALL STUDIO SERVICES</span>
                                <ArrowUpRight className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
                              </a>
                              <a
                                href="/ai-voice-agents-for-business"
                                onClick={handleVoicePageClick}
                                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#B3121B]/15 border border-[#E02530]/40 hover:bg-[#B3121B]/25 font-mono-label text-[10.5px] text-[#ECE6D8] transition-colors"
                              >
                                <span className="flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#E02530]" aria-hidden="true" />
                                  AI VOICE AGENTS FOR BUSINESS
                                </span>
                                <ArrowUpRight className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
                              </a>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <a
                    key={item.id}
                    href={pathname === '/' ? item.href : `/${item.href === '#home' ? '' : item.href}`}
                    onClick={(e) => handleNavClick(e, item)}
                    data-cursor-hover="true"
                    className={`relative px-3.5 py-2 rounded-full font-mono-label text-[10.5px] font-medium whitespace-nowrap transition-colors duration-200 ${
                      isActive ? 'text-[#ECE6D8]' : 'text-[#A8A398] hover:text-[#E02530]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#B3121B]/35 to-[#6E0A10]/45 border border-[#E02530]/60 shadow-[0_0_20px_rgba(179,18,27,0.38)]"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      {item.id === 'ai' && (
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#E02530] shadow-[0_0_8px_#E02530]"
                          aria-hidden="true"
                        />
                      )}
                      <ScrambleText
                        text={item.label}
                        trigger="hover"
                        hoverMsPerChar={20}
                      />
                    </span>
                  </a>
                );
              })}
            </div>

            {/* Right: BOOK APPOINTMENT Pill Button & Mobile Hamburger */}
            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href="https://wa.me/923164338095?text=Hello%20ORION%20IT%20SOLUTIONS%2C%20I%20would%20like%20to%20book%20an%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover="true"
                className={`hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] text-[#ECE6D8] font-mono-label font-medium text-[11px] border border-[#E02530]/55 shadow-[0_0_24px_rgba(179,18,27,0.5)] hover:shadow-[0_0_32px_rgba(224,37,48,0.72)] transition-all duration-200 whitespace-nowrap group ${
                  isScrolled ? 'px-4 py-2' : 'px-5 py-2.5'
                }`}
              >
                <span>BOOK APPOINTMENT</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              {/* Mobile / Tablet Hamburger Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                data-cursor-hover="true"
                className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[rgba(255,255,255,0.1)] bg-[#0D0D0F]/90 text-[#ECE6D8] hover:border-[#E02530]/60 transition-colors"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Full-Screen Dark Obsidian Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(24px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#050506]/95 backdrop-blur-2xl flex flex-col justify-between px-6 pt-24 pb-8 overflow-y-auto xl:hidden"
          >
            <div className="max-w-md w-full mx-auto flex flex-col gap-2 my-auto">
              <div className="font-mono-label text-[10px] text-[#A8A398] mb-2 px-4">
                NAVIGATION CONSTELLATION
              </div>

              {NAV_ITEMS.map((item, idx) => {
                const isActive = pathname === '/' && activeId === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={pathname === '/' ? item.href : `/${item.href === '#home' ? '' : item.href}`}
                    onClick={(e) => handleNavClick(e, item)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{
                      duration: 0.3,
                      delay: idx * 0.03,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`relative min-h-[44px] flex items-center justify-between px-5 py-3 rounded-full font-display text-[17px] sm:text-[19px] tracking-wider uppercase transition-all ${
                      isActive
                        ? 'text-[#ECE6D8] bg-gradient-to-r from-[#B3121B]/35 to-[#6E0A10]/30 border border-[#E02530]/60 shadow-[0_0_24px_rgba(179,18,27,0.3)]'
                        : 'text-[#A8A398] hover:text-[#ECE6D8] border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono-label text-[11px] text-[#E02530]">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                      {item.id === 'ai' && (
                        <span className="w-2 h-2 rounded-full bg-[#E02530] shadow-[0_0_8px_#E02530]" />
                      )}
                    </span>
                    <ArrowUpRight className="w-4 h-4 opacity-70" />
                  </motion.a>
                );
              })}

              {/* Dedicated AI Voice Agents Landing Page Link in Mobile Drawer */}
              <a
                href="/ai-voice-agents-for-business"
                onClick={handleVoicePageClick}
                className={`min-h-[48px] mt-1 flex items-center justify-between px-5 py-3 rounded-full font-mono-label text-[12px] font-semibold uppercase transition-all ${
                  pathname === '/ai-voice-agents-for-business'
                    ? 'bg-[#B3121B]/25 border border-[#E02530]/65 text-[#ECE6D8]'
                    : 'bg-[#B3121B]/12 border border-[#B3121B]/45 text-[#ECE6D8]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#E02530] shadow-[0_0_8px_#E02530]" />
                  <span>AI VOICE AGENTS FOR BUSINESS</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#E02530]" />
              </a>
            </div>

            <div className="max-w-md w-full mx-auto pt-5 mt-4 border-t border-[rgba(255,255,255,0.08)] flex flex-col gap-4">
              <a
                href="https://wa.me/923164338095?text=Hello%20ORION%20IT%20SOLUTIONS%2C%20I%20would%20like%20to%20book%20an%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] text-[#ECE6D8] font-mono-label font-medium text-[12px] py-3.5 px-6 border border-[#E02530]/55 shadow-[0_0_28px_rgba(179,18,27,0.5)]"
              >
                <span>BOOK APPOINTMENT</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <div className="flex items-center justify-between font-mono-label text-[10px] text-[#A8A398] px-2">
                <span>LAHORE, PAKISTAN</span>
                <span>WHERE BRANDS BECOME STARS</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
