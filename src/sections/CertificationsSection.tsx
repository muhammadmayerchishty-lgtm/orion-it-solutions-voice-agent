import { createPortal } from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  ChevronDown,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Download,
  CheckCircle2,
  FileText,
  Eye,
  X,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { SafeImage } from '../components/SafeImage';
import { useHorrorReveal } from '../lib/useHorrorReveal';
import { CERTIFICATIONS_LIST, type CertificationItem } from '../data/certifications';
import { CardScratchMark, SplatterSideEdge } from '../components/horror/HorrorTextures';

function CertificationExpandedDrawer({
  cert,
  onEnlarge,
}: {
  cert: CertificationItem;
  onEnlarge: () => void;
}) {
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="overflow-hidden border-t border-[rgba(255,255,255,0.08)] bg-[#050506]/95"
    >
      <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
        {/* Certificate Preview Image */}
        <div className="lg:col-span-6">
          <div
            onClick={onEnlarge}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onEnlarge();
              }
            }}
            className="group/cert relative rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.1)] bg-[#111115] shadow-[0_24px_60px_rgba(0,0,0,0.88)] cursor-pointer"
            data-cursor-hover="true"
            aria-label={`Enlarge ${cert.title} certificate preview`}
          >
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-white/5">
              <SafeImage
                src={cert.image}
                fallbackSrc={cert.fallbackImage}
                fallbackTitle={cert.title}
                alt={cert.alt}
                width={1200}
                height={825}
                placeholderGradient="linear-gradient(135deg, #08080A 0%, #111115 50%, #3B080D 100%)"
                className="w-full h-full object-contain p-2 sm:p-3 transition-transform duration-700 ease-out group-hover/cert:scale-[1.03]"
              />

              <div className="absolute inset-0 bg-[#050506]/60 opacity-0 group-hover/cert:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                <span className="px-5 py-2.5 rounded-full bg-[#08080A]/95 border border-[#E02530]/60 text-[#F0EAE0] font-mono-label text-[11px] flex items-center gap-2 shadow-[0_0_24px_rgba(179,18,27,0.45)]">
                  <Sparkles className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
                  CLICK TO ENLARGE CERTIFICATE
                </span>
              </div>
            </div>

            <div className="p-3.5 bg-[#08080A]/95 border-t border-[rgba(255,255,255,0.08)] flex items-center justify-between font-mono-label text-[10px]">
              <div className="flex items-center gap-2 text-[#E02530]">
                <ShieldCheck className="w-4 h-4 text-[#E02530]" aria-hidden="true" />
                <span>{cert.specLabel}</span>
              </div>
              <span className="text-[#ABA59A]">{cert.specMeta}</span>
            </div>
          </div>
        </div>

        {/* Authority Details & Competencies */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="px-3 py-1 rounded bg-[#B3121B]/18 border border-[#E02530]/45 font-mono-label text-[10px] font-semibold text-[#F0EAE0] flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
                {cert.issuer}
              </span>
              <span className="px-3 py-1 rounded bg-[#111115] border border-[rgba(255,255,255,0.12)] font-mono-label text-[10px] text-[#ABA59A]">
                {cert.initiativeBadge}
              </span>
            </div>

            {/* Recipient Box */}
            <div className="p-4 rounded-xl bg-[#111115] border border-[rgba(255,255,255,0.08)] flex items-center justify-between gap-3">
              <div>
                <span className="font-mono-label text-[10px] text-[#ABA59A] uppercase block">
                  CREDENTIAL RECIPIENT
                </span>
                <span className="font-display text-[16px] text-[#F0EAE0]">
                  {cert.recipient}
                </span>
              </div>
              <span className="px-3 py-1 rounded bg-[#B3121B]/18 border border-[#E02530]/45 font-mono-label text-[10px] text-[#F0EAE0] font-semibold flex items-center gap-1 shrink-0">
                <CheckCircle2 className="w-3 h-3 text-[#E02530]" aria-hidden="true" />
                {cert.verificationStatus}
              </span>
            </div>

            {/* Official Description */}
            <p className="mt-4 font-body text-[14.5px] sm:text-[15.5px] text-[#ABA59A] leading-relaxed">
              {cert.descriptionHighlightBefore}
              <strong className="text-[#F0EAE0] font-semibold">
                {cert.descriptionRecipientTitle}
              </strong>
              {cert.descriptionMiddle}
              <span className="text-[#E02530]">{cert.descriptionBlueprint}</span>.
            </p>

            {/* Core Competencies */}
            <div className="mt-5 pt-4 border-t border-[rgba(255,255,255,0.08)] space-y-2">
              <div className="font-mono-label text-[10px] text-[#ABA59A] uppercase mb-2">
                CORE COMPETENCIES ACCREDITED
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12.5px] font-body text-[#F0EAE0]/90">
                {cert.competencies.map((comp) => (
                  <div key={comp} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E02530]" aria-hidden="true" />
                    <span>{comp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onEnlarge}
              data-cursor-hover="true"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] text-[#F0EAE0] border border-[#E02530]/55 font-mono-label font-semibold text-[11px] px-5 py-2.5 shadow-[0_0_24px_rgba(179,18,27,0.45)] hover:shadow-[0_0_32px_rgba(224,37,48,0.72)] transition-all duration-200 cursor-pointer"
            >
              <Eye className="w-4 h-4 text-[#F0EAE0]" aria-hidden="true" />
              <span>INSPECT FULLSCREEN</span>
            </button>

            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover="true"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#111115] text-[#F0EAE0] border border-[#B3121B]/55 hover:border-[#E02530] hover:bg-[#B3121B]/16 font-mono-label text-[11px] px-5 py-2.5 transition-all duration-200"
            >
              <FileText className="w-4 h-4 text-[#E02530]" aria-hidden="true" />
              <span>OFFICIAL PDF</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
            </a>

            <a
              href={cert.credentialUrl}
              download={cert.downloadFilename}
              data-cursor-hover="true"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#111115] text-[#F0EAE0] border border-[#B3121B]/55 hover:border-[#E02530] hover:bg-[#B3121B]/16 font-mono-label text-[11px] px-5 py-2.5 transition-all duration-200"
            >
              <Download className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
              <span>DOWNLOAD</span>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function CertificationsSection() {
  const [expandedCertNum, setExpandedCertNum] = useState<string | null>(null);
  const [modalCert, setModalCert] = useState<CertificationItem | null>(null);
  const [modalMode, setModalMode] = useState<'image' | 'pdf'>('image');
  const [modalImageFailed, setModalImageFailed] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useHorrorReveal(sectionRef);

  // Close lightbox on Escape key and lock background scroll cleanly
  useEffect(() => {
    if (!modalCert) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalCert]);

  const openModal = (cert: CertificationItem, initialMode: 'image' | 'pdf' = 'image') => {
    setModalImageFailed(false);
    setModalMode(initialMode);
    setModalCert(cert);
  };

  const toggleRow = (num: string) => {
    setExpandedCertNum((prev) => (prev === num ? null : num));
  };

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="horror-section-spotlight relative z-10 py-[100px] md:py-[132px]"
    >
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
        {/* Section Header + Red Slash + Count Badge */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
          <div>
            <SectionHeading
              eyebrow="07 / CREDENTIALS & AUTHORITY"
              firstLine="CERTIFIED"
              secondLine="EXCELLENCE."
              accentColor="gold"
              subtitle="Government-backed artificial intelligence and prompt engineering credentials aligning with international enterprise standards."
            />
            <div
              className="mt-5 w-28 h-[3px] bg-gradient-to-r from-[#E02530] via-[#B3121B] to-transparent"
              aria-hidden="true"
            />
          </div>

          <button
            type="button"
            onClick={() => openModal(CERTIFICATIONS_LIST[0], 'image')}
            data-cursor-hover="true"
            className="inline-flex items-center gap-3 px-4 py-2.5 rounded-lg bg-[#08080A]/95 border border-[#B3121B]/50 hover:border-[#FF2A36] shadow-[0_0_24px_rgba(179,18,27,0.22)] self-start lg:self-end shrink-0 cursor-pointer transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-[#E02530] shadow-[0_0_8px_#E02530]" aria-hidden="true" />
            <span className="font-mono-label text-[11px] font-semibold text-[#F0EAE0]">
              {CERTIFICATIONS_LIST.length} Certification
            </span>
            <span className="font-mono-label text-[10px] text-[#ABA59A]">
              Â· CLICK TO INSPECT
            </span>
          </button>
        </div>

        {/* DESKTOP DARK TABLE PANEL (md+) â€” Visible by default (opacity: 1) */}
        <div className="horror-table-panel relative hidden md:block rounded-2xl overflow-hidden border border-[#C4121C]/35 bg-[#060608]/98 backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.95),inset_0_0_32px_rgba(196,18,28,0.12)]">
          <SplatterSideEdge className="pointer-events-none absolute left-0 top-0 h-full w-3 opacity-55 z-10" />
          <CardScratchMark className="pointer-events-none absolute top-12 right-2 w-16 h-16 opacity-35 z-10" />

          <div
            className="grid grid-cols-12 items-center gap-4 px-6 py-3.5 border-b border-[#FF2A36]/45 font-mono-label text-[11px] font-semibold text-[#F1EBDD] tracking-[0.14em]"
            style={{
              background: 'linear-gradient(90deg, #5C060B 0%, #C4121C 52%, #5C060B 100%)',
            }}
            role="row"
          >
            <div className="col-span-1">NO.</div>
            <div className="col-span-4">CERTIFICATION</div>
            <div className="col-span-4">ISSUER</div>
            <div className="col-span-3 text-right">CREDENTIAL</div>
          </div>

          <div className="divide-y divide-[rgba(255,255,255,0.08)]">
            {CERTIFICATIONS_LIST.map((cert) => {
              const isExpanded = expandedCertNum === cert.number;
              const drawerId = `cert-drawer-${cert.number}`;

              return (
                <div
                  key={cert.number}
                  className={`horror-table-row transition-colors duration-200 ${
                    isExpanded
                      ? 'bg-[#B3121B]/[0.08] shadow-[inset_0_0_32px_rgba(179,18,27,0.18)]'
                      : 'hover:bg-[#B3121B]/[0.07] hover:shadow-[inset_0_0_28px_rgba(179,18,27,0.16)]'
                  }`}
                >
                  <div className="grid grid-cols-12 items-center gap-4 px-6 py-4">
                    <button
                      type="button"
                      onClick={() => toggleRow(cert.number)}
                      aria-expanded={isExpanded}
                      aria-controls={drawerId}
                      data-cursor-hover="true"
                      className="col-span-9 grid grid-cols-9 items-center gap-4 text-left min-h-[56px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E02530] rounded-lg"
                    >
                      <span className="col-span-1 font-mono-label text-[14px] font-bold text-[#E02530] tabular-nums">
                        {cert.number}
                      </span>

                      <span className="col-span-4 flex items-center gap-3 min-w-0 pr-2">
                        <span className="w-12 h-9 rounded-md overflow-hidden border border-[#C4121C]/45 bg-[#0D0D10] shrink-0 hidden lg:block">
                          <SafeImage
                            src={cert.image}
                            fallbackSrc={cert.fallbackImage}
                            fallbackTitle={cert.title}
                            alt={`${cert.title} thumbnail`}
                            width={120}
                            height={84}
                            className="w-full h-full object-cover"
                          />
                        </span>
                        <span className="min-w-0">
                          <span className="font-display text-[18px] uppercase text-[#F0EAE0] tracking-tight block truncate">
                            {cert.title}
                          </span>
                          <span className="font-mono-label text-[10px] text-[#E02530] block">
                            {cert.subtitle}
                          </span>
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#E02530] shrink-0 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>

                      <span className="col-span-4 pr-2">
                        <span className="font-body text-[14px] text-[#F0EAE0] block">
                          {cert.issuer}
                        </span>
                        <span className="font-mono-label text-[9.5px] text-[#ABA59A] block mt-0.5">
                          {cert.initiativeBadge}
                        </span>
                      </span>
                    </button>

                    <div className="col-span-3 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openModal(cert, 'image')}
                        data-cursor-hover="true"
                        className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] border border-[#FF2A36]/60 hover:shadow-[0_0_22px_rgba(255,42,54,0.65)] font-mono-label text-[10px] font-semibold text-[#F1EBDD] transition-all cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#F1EBDD]" aria-hidden="true" />
                        <span>VIEW</span>
                      </button>

                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor-hover="true"
                        className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#111115] border border-[#B3121B]/50 hover:border-[#E02530] hover:bg-[#B3121B]/20 font-mono-label text-[10px] font-semibold text-[#F0EAE0] transition-all"
                      >
                        <FileText className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
                        <span>PDF</span>
                        <ExternalLink className="w-3 h-3 text-[#E02530]" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div id={drawerId}>
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <CertificationExpandedDrawer
                          cert={cert}
                          onEnlarge={() => openModal(cert, 'image')}
                        />
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* MOBILE STACKED DARK CARDS (< md) â€” Visible by default (opacity: 1) */}
        <div className="md:hidden space-y-4">
          {CERTIFICATIONS_LIST.map((cert) => {
            const isExpanded = expandedCertNum === cert.number;
            const mobileDrawerId = `cert-mobile-drawer-${cert.number}`;

            return (
              <div
                key={cert.number}
                className={`horror-table-row rounded-2xl overflow-hidden border transition-colors bg-[#08080A]/96 ${
                  isExpanded
                    ? 'border-[#E02530]/60 shadow-[0_0_28px_rgba(179,18,27,0.22)]'
                    : 'border-[rgba(255,255,255,0.12)]'
                }`}
              >
                <div
                  className="h-1 w-full bg-gradient-to-r from-[#6E0A10] via-[#E02530] to-[#6E0A10]"
                  aria-hidden="true"
                />

                <button
                  type="button"
                  onClick={() => toggleRow(cert.number)}
                  aria-expanded={isExpanded}
                  aria-controls={mobileDrawerId}
                  className="w-full p-5 text-left cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span className="font-mono-label text-[15px] font-bold text-[#E02530] tabular-nums shrink-0">
                        {cert.number}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-[20px] uppercase text-[#F0EAE0] tracking-tight leading-snug">
                          {cert.title}
                        </h3>
                        <span className="font-mono-label text-[10px] text-[#E02530] block mt-0.5">
                          {cert.subtitle}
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

                  <div className="pt-3 border-t border-[rgba(255,255,255,0.07)]">
                    <span className="font-mono-label text-[9.5px] text-[#E02530] block mb-0.5">
                      ISSUER
                    </span>
                    <span className="font-body text-[13.5px] text-[#F0EAE0] block">
                      {cert.issuer}
                    </span>
                    <span className="font-mono-label text-[9.5px] text-[#ABA59A] block mt-0.5">
                      {cert.initiativeBadge}
                    </span>
                  </div>
                </button>

                <div className="px-5 pb-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-[rgba(255,255,255,0.06)] pt-3">
                  <button
                    type="button"
                    onClick={() => openModal(cert, 'image')}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] border border-[#FF2A36]/60 font-mono-label text-[10px] font-semibold text-[#F1EBDD] shrink-0 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#F1EBDD]" aria-hidden="true" />
                    <span>VIEW CERTIFICATE</span>
                  </button>

                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#111115] border border-[#B3121B]/50 font-mono-label text-[10px] font-semibold text-[#F0EAE0] shrink-0"
                  >
                    <span>OFFICIAL PDF</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
                  </a>
                </div>

                <div id={mobileDrawerId}>
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <CertificationExpandedDrawer
                        cert={cert}
                        onEnlarge={() => openModal(cert, 'image')}
                      />
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Certificate Lightbox Modal (Esc & Backdrop Click to Close) */}
      {modalCert && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${modalCert.title} Certificate Inspection`}
          onClick={() => setModalCert(null)}
          className="fixed inset-0 z-[85] bg-[#030304]/95 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-[92vw] max-h-[90vh] w-full sm:w-[960px] rounded-2xl overflow-hidden border border-[#C4121C]/65 bg-[#070709] p-4 sm:p-6 shadow-[0_32px_96px_rgba(0,0,0,0.98),0_0_48px_rgba(196,18,28,0.28)] flex flex-col"
          >
            {/* Modal Header Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[rgba(255,255,255,0.08)]">
              <div className="min-w-0">
                <span className="font-mono-label text-[10px] text-[#E02530] block">
                  {modalCert.issuer}
                </span>
                <h3 className="font-display text-[20px] sm:text-[24px] uppercase text-[#F1EBDD] tracking-tight truncate">
                  {modalCert.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <div className="inline-flex rounded-lg bg-[#111115] border border-[rgba(255,255,255,0.1)] p-0.5">
                  <button
                    type="button"
                    onClick={() => setModalMode('image')}
                    className={`min-h-[36px] px-3 py-1 rounded-md font-mono-label text-[10px] transition-colors cursor-pointer ${
                      modalMode === 'image'
                        ? 'bg-[#B3121B] text-[#F1EBDD]'
                        : 'text-[#ABA59A] hover:text-[#F1EBDD]'
                    }`}
                  >
                    IMAGE
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalMode('pdf')}
                    className={`min-h-[36px] px-3 py-1 rounded-md font-mono-label text-[10px] transition-colors cursor-pointer ${
                      modalMode === 'pdf'
                        ? 'bg-[#B3121B] text-[#F1EBDD]'
                        : 'text-[#ABA59A] hover:text-[#F1EBDD]'
                    }`}
                  >
                    PDF VIEW
                  </button>
                </div>

                <a
                  href={modalMode === 'pdf' ? modalCert.credentialUrl : modalCert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#111115] border border-[#B3121B]/55 hover:border-[#E02530] font-mono-label text-[10px] text-[#F1EBDD] transition-colors"
                >
                  <span>OPEN IN NEW TAB</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setModalCert(null)}
                  aria-label="Close certificate inspection modal"
                  className="min-h-[40px] px-3.5 py-2 rounded-lg bg-[#111115] border border-[rgba(255,255,255,0.14)] text-[#F1EBDD] hover:border-[#E02530] font-mono-label text-[10px] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
                  <span>CLOSE</span>
                </button>
              </div>
            </div>

            {/* Lightbox Content Area */}
            <div className="relative flex-1 min-h-0 flex items-center justify-center rounded-xl overflow-hidden bg-[#040406] border border-[rgba(255,255,255,0.06)]">
              {modalMode === 'image' ? (
                !modalImageFailed ? (
                  <SafeImage
                    src={modalCert.image}
                    fallbackSrc={modalCert.fallbackImage}
                    fallbackTitle={modalCert.title}
                    alt={`${modalCert.title} Certificate Full View`}
                    width={1600}
                    height={1100}
                    onError={() => setModalImageFailed(true)}
                    className="max-w-full max-h-[68vh] w-auto h-auto object-contain p-2"
                  />
                ) : (
                  <div className="p-8 text-center space-y-4">
                    <div className="font-display text-[22px] uppercase text-[#F1EBDD]">
                      {modalCert.title}
                    </div>
                    <p className="font-body text-[14px] text-[#ABA59A]">
                      {modalCert.issuer} Â· {modalCert.recipient}
                    </p>
                    <a
                      href={modalCert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#B3121B] text-[#F1EBDD] font-mono-label text-[11px]"
                    >
                      <span>OPEN CERTIFICATE PDF</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )
              ) : (
                <div className="w-full h-[68vh] flex flex-col">
                  <object
                    data={modalCert.credentialUrl}
                    type="application/pdf"
                    className="w-full h-full"
                    aria-label={`${modalCert.title} PDF Document`}
                  >
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center gap-4">
                      <FileText className="w-10 h-10 text-[#E02530]" aria-hidden="true" />
                      <div className="font-display text-[20px] uppercase text-[#F1EBDD]">
                        {modalCert.title}
                      </div>
                      <p className="font-body text-[14px] text-[#ABA59A] max-w-md">
                        Inline PDF preview is unavailable in this browser. Open the official
                        certificate in a new tab or switch to Image preview above.
                      </p>
                      <a
                        href={modalCert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#B3121B] text-[#F1EBDD] font-mono-label text-[11px]"
                      >
                        <span>OPEN IN NEW TAB</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </object>
                </div>
              )}
            </div>
          </div>
        </div>, document.body
      )}
    </section>
  );
}
