import { createPortal } from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  Lock,
  Plus,
  X,
  CheckCircle2,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { PillButton } from '../components/PillButton';
import { SafeImage } from '../components/SafeImage';
import { ProjectPosterCarousel } from '../components/ProjectPosterCarousel';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { useHorrorReveal } from '../lib/useHorrorReveal';
import { CardScratchMark, SplatterSideEdge } from '../components/horror/HorrorTextures';
import {
  PROJECTS_LIST,
  PROJECTS_COMING_SOON,
  type ProjectItem,
} from '../data/projects';

export { PROJECTS_LIST, type ProjectItem };

function BrowserMockup({
  project,
  onOpenModal,
}: {
  project: ProjectItem;
  onOpenModal?: () => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      onClick={onOpenModal}
      data-cursor-hover="true"
      className="group/mockup relative w-full aspect-[16/10] rounded-[20px] overflow-hidden border border-[rgba(255,255,255,0.08)] bg-[#050506] shadow-[0_24px_60px_rgba(0,0,0,0.88)] flex flex-col cursor-pointer"
    >
      {/* macOS Style Browser Top Bar */}
      <div className="h-9 px-4 bg-[#111115]/95 border-b border-[rgba(255,255,255,0.08)] flex items-center justify-between gap-3 shrink-0 z-20">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/85" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/85" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/85" />
        </div>

        {/* Address Bar showing real domain */}
        <div className="flex-1 max-w-[280px] sm:max-w-[340px] h-6 rounded-full bg-[#08080A] border border-[rgba(255,255,255,0.08)] px-3 flex items-center justify-center gap-1.5">
          <Lock className="w-2.5 h-2.5 text-[#E02530] shrink-0" aria-hidden="true" />
          <span className="font-mono-label text-[9.5px] text-[#ABA59A] truncate lowercase tracking-wider">
            {project.domain}
          </span>
        </div>

        <div className="w-8 flex justify-end">
          <ExternalLink className="w-3.5 h-3.5 text-[#ABA59A] group-hover/mockup:text-[#F0EAE0] transition-colors" aria-hidden="true" />
        </div>
      </div>

      {/* Viewport Area */}
      <div className="relative flex-1 w-full overflow-hidden bg-[#050506]">
        {!imgError ? (
          <SafeImage
            src={project.screenshot}
            fallbackSrc={project.screenshotFallback}
            fallbackTitle={project.name}
            alt={`${project.name} Live Website Preview`}
            width={800}
            height={500}
            placeholderGradient={project.accentGradient}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/mockup:scale-[1.03]"
          />
        ) : (
          <div
            style={{ background: project.accentGradient }}
            className="w-full h-full p-6 flex flex-col justify-between relative"
          >
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono-label text-[10px] px-3 py-1 rounded bg-black/55 border border-white/15 text-[#F0EAE0]">
                {project.tags[0]}
              </span>
              <span className="font-mono-label text-[10px] text-[#F0EAE0]/80">
                {project.domain}
              </span>
            </div>
            <div className="relative z-10 my-auto">
              <div className="font-display text-[26px] sm:text-[32px] uppercase text-[#F0EAE0] tracking-tight leading-none horror-title-glow">
                {project.name}
              </div>
              <p className="font-body text-[13px] text-[#ABA59A] mt-2 line-clamp-2">
                {project.description}
              </p>
            </div>
          </div>
        )}

        <div
          className="absolute inset-0 pointer-events-none"
          style={{ boxShadow: 'inset 0 -28px 40px rgba(3, 3, 4, 0.55)' }}
        />
      </div>
    </div>
  );
}

function ProjectExpandedDrawer({
  project,
  onOpenCaseStudy,
}: {
  project: ProjectItem;
  onOpenCaseStudy: () => void;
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
        {/* Preview Thumbnail */}
        <div className="lg:col-span-5">
          <div
            onClick={onOpenCaseStudy}
            className="group/thumb relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[rgba(255,255,255,0.1)] bg-[#08080A] cursor-pointer shadow-[0_18px_44px_rgba(0,0,0,0.85)]"
            data-cursor-hover="true"
          >
            <SafeImage
              src={project.screenshot}
              fallbackSrc={project.screenshotFallback}
              fallbackTitle={project.name}
              alt={`${project.name} Live Website Preview`}
              width={800}
              height={500}
              placeholderGradient={project.accentGradient}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/thumb:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 px-3.5 py-2 bg-[#030304]/85 border-t border-[rgba(255,255,255,0.08)] flex items-center justify-between">
              <span className="font-mono-label text-[9.5px] text-[#ABA59A] truncate lowercase">
                {project.domain}
              </span>
              <span className="font-mono-label text-[9.5px] text-[#E02530] shrink-0">
                PREVIEW
              </span>
            </div>
          </div>
        </div>

        {/* Description, Highlights & Actions */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-5">
          <div>
            <p className="font-body text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#F0EAE0]/90">
              {project.description}
            </p>

            {/* Full Stack / Tools List */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded bg-[#111115] border border-[rgba(255,255,255,0.08)] font-mono-label text-[10px] text-[#ABA59A]"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Key Deliverables */}
            <ul className="mt-4 space-y-1.5">
              {project.caseStudy.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 font-body text-[13px] text-[#ABA59A] leading-snug"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#E02530] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.link && (<a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover="true"
              className="group min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] text-[#F0EAE0] border border-[#E02530]/60 shadow-[0_0_24px_rgba(179,18,27,0.45)] hover:shadow-[0_0_32px_rgba(224,37,48,0.72)] px-5 py-2.5 font-mono-label text-[11px] font-semibold transition-all duration-200"
            >
              <span>VISIT LIVE SITE</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>)}

            <button
              type="button"
              onClick={onOpenCaseStudy}
              data-cursor-hover="true"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#111115] text-[#F0EAE0] border border-[#B3121B]/55 hover:border-[#E02530] hover:bg-[#B3121B]/16 px-5 py-2.5 font-mono-label text-[11px] font-semibold transition-all duration-200 cursor-pointer"
            >
              <span>CASE STUDY</span>
              <Plus className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedProjectNum, setExpandedProjectNum] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useHorrorReveal(sectionRef);

  // Lock body scroll when Case Study modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const toggleRow = (num: string) => {
    setExpandedProjectNum((prev) => (prev === num ? null : num));
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="horror-section-spotlight relative z-10 py-[100px] md:py-[132px]"
    >
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
        {/* Section Header + Blood-Red Underline Slash + Accurate Count Badge */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
          <div>
            <SectionHeading
              eyebrow="04 / PROJECTS"
              firstLine="SELECTED"
              secondLine="WORK."
              subtitle="Real brands. Real experiences. Built end to end."
            />
            <div
              className="mt-5 w-28 h-[3px] bg-gradient-to-r from-[#FF2A36] via-[#C4121C] to-transparent"
              aria-hidden="true"
            />
          </div>

          <div
            data-reveal
            className="inline-flex items-center gap-3 px-4 py-2.5 rounded-lg bg-[#070709]/95 border border-[#C4121C]/55 shadow-[0_0_26px_rgba(196,18,28,0.26)] self-start lg:self-end shrink-0"
          >
            <span className="w-2 h-2 rounded-full bg-[#FF2A36] shadow-[0_0_10px_#FF2A36]" aria-hidden="true" />
            <span className="font-mono-label text-[11px] font-semibold text-[#F1EBDD]">
              {PROJECTS_LIST.length} Projects
            </span>
            <span className="font-mono-label text-[10px] text-[#ABA59A]">
              Â· CLICK ANY ROW TO INSPECT
            </span>
          </div>
        </div>

        {/* 3D Project Poster Carousel (Draggable Flickity + Fallback + Wheel Stepper) */}
        <ErrorBoundary fallback={null}>
          <ProjectPosterCarousel
            projects={PROJECTS_LIST}
            onSelectProject={(project) => setSelectedProject(project)}
          />
        </ErrorBoundary>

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
            <div className="col-span-3">PROJECT</div>
            <div className="col-span-3">TYPE</div>
            <div className="col-span-3">STACK / TOOLS</div>
            <div className="col-span-2 text-right">LINK</div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-[rgba(255,255,255,0.08)]">
            {PROJECTS_LIST.map((project) => {
              const isExpanded = expandedProjectNum === project.number;
              const drawerId = `project-drawer-${project.number}`;

              return (
                <div
                  key={project.number}
                  data-project-index={Number(project.number) - 1}
                  className={`horror-table-row transition-all duration-200 ${
                    isExpanded
                      ? 'bg-[#B3121B]/[0.08] shadow-[inset_0_0_32px_rgba(179,18,27,0.18)]'
                      : 'hover:bg-[#B3121B]/[0.07] hover:shadow-[inset_0_0_28px_rgba(179,18,27,0.16)]'
                  }`}
                >
                  <div className="grid grid-cols-12 items-center gap-4 px-6 py-4">
                    {/* Expandable Row Button spanning columns 1-10 */}
                    <button
                      type="button"
                      onClick={() => toggleRow(project.number)}
                      aria-expanded={isExpanded}
                      aria-controls={drawerId}
                      data-cursor-hover="true"
                      className="col-span-10 grid grid-cols-10 items-center gap-4 text-left min-h-[48px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E02530] rounded-lg"
                    >
                      {/* NO. */}
                      <span className="col-span-1 font-mono-label text-[14px] font-bold text-[#E02530] tabular-nums">
                        {project.number}
                      </span>

                      {/* PROJECT */}
                      <span className="col-span-3 flex items-center gap-2.5 min-w-0 pr-2">
                        <span className="font-display text-[17px] lg:text-[18px] uppercase text-[#F0EAE0] tracking-tight truncate">
                          {project.name}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#E02530] shrink-0 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>

                      {/* TYPE */}
                      <span className="col-span-3 flex flex-wrap gap-1.5 pr-2">
                        {project.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded bg-[#111115] border border-[rgba(255,255,255,0.09)] font-mono-label text-[9.5px] text-[#ABA59A]"
                          >
                            {tag}
                          </span>
                        ))}
                      </span>

                      {/* STACK / TOOLS */}
                      <span className="col-span-3 font-body text-[13px] text-[#ABA59A] truncate pr-2">
                        {project.skills.slice(0, 3).join(' Â· ')}
                      </span>
                    </button>

                    {/* LINK (Outside row button to avoid nested interactive elements) */}
                    <div className="col-span-2 flex items-center justify-end gap-2">
                      {project.link && (<a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor-hover="true"
                        className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#111115] border border-[#B3121B]/50 hover:border-[#E02530] hover:bg-[#B3121B]/20 font-mono-label text-[10px] font-semibold text-[#F0EAE0] transition-all"
                      >
                        <span>VISIT</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
                      </a>)}
                    </div>
                  </div>

                  {/* Expanded Details Drawer */}
                  <div id={drawerId}>
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <ProjectExpandedDrawer
                          project={project}
                          onOpenCaseStudy={() => setSelectedProject(project)}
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
        <div className="haunted-project-cards md:hidden space-y-4">
          {PROJECTS_LIST.map((project) => {
            const isExpanded = expandedProjectNum === project.number;
            const mobileDrawerId = `project-mobile-drawer-${project.number}`;

            return (
              <div
                key={project.number}
                className={`horror-table-row rounded-2xl overflow-hidden border transition-colors bg-[#08080A]/96 ${
                  isExpanded
                    ? 'border-[#E02530]/60 shadow-[0_0_28px_rgba(179,18,27,0.22)]'
                    : 'border-[rgba(255,255,255,0.09)]'
                }`}
              >
                {/* Thin Crimson Top Accent Strip */}
                <div
                  className="h-1 w-full bg-gradient-to-r from-[#6E0A10] via-[#E02530] to-[#6E0A10]"
                  aria-hidden="true"
                />

                <button
                  type="button"
                  onClick={() => toggleRow(project.number)}
                  aria-expanded={isExpanded}
                  aria-controls={mobileDrawerId}
                  className="w-full p-5 text-left cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span className="font-mono-label text-[15px] font-bold text-[#E02530] tabular-nums shrink-0">
                        {project.number}
                      </span>
                      <h3 className="font-display text-[20px] uppercase text-[#F0EAE0] tracking-tight leading-snug">
                        {project.name}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#E02530] shrink-0 mt-1 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 text-left pt-3 border-t border-[rgba(255,255,255,0.07)]">
                    <div>
                      <span className="font-mono-label text-[9.5px] text-[#E02530] block mb-1">
                        TYPE
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded bg-[#111115] border border-[rgba(255,255,255,0.08)] font-mono-label text-[9.5px] text-[#ABA59A]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="font-mono-label text-[9.5px] text-[#E02530] block mb-0.5">
                        STACK / TOOLS
                      </span>
                      <span className="font-body text-[13px] text-[#ABA59A]">
                        {project.skills.slice(0, 3).join(' Â· ')}
                      </span>
                    </div>
                  </div>
                </button>

                <div className="px-5 pb-4 flex items-center justify-between gap-3 border-t border-[rgba(255,255,255,0.06)] pt-3">
                  <span className="font-mono-label text-[9.5px] text-[#ABA59A] truncate lowercase">
                    {project.domain}
                  </span>
                  {project.link && (<a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#111115] border border-[#B3121B]/50 font-mono-label text-[10px] font-semibold text-[#F0EAE0] shrink-0"
                  >
                    <span>VISIT LIVE</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
                  </a>)}
                </div>

                <div id={mobileDrawerId}>
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <ProjectExpandedDrawer
                        project={project}
                        onOpenCaseStudy={() => setSelectedProject(project)}
                      />
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>

        {/* Preserved COMING SOON Studio Notice */}
        <div
          data-reveal
          className="mt-6 rounded-2xl border border-dashed border-[#B3121B]/50 bg-[#08080A]/90 px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#22C55E] shadow-[0_0_8px_#22C55E]" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-display text-[17px] uppercase text-[#F0EAE0]">
                  {PROJECTS_COMING_SOON.title}
                </span>
                <span className="px-2.5 py-0.5 rounded bg-[#B3121B]/20 border border-[#E02530]/45 font-mono-label text-[9.5px] text-[#F0EAE0]">
                  {PROJECTS_COMING_SOON.status}
                </span>
              </div>
              <p className="font-body text-[13.5px] text-[#ABA59A] mt-0.5">
                {PROJECTS_COMING_SOON.description}
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 font-mono-label text-[10px] text-[#ABA59A] shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
            <span>{PROJECTS_COMING_SOON.badge}</span>
          </div>
        </div>

        {/* Preserved Button: VIEW FULL PORTFOLIO */}
        <div data-reveal className="mt-12 md:mt-14 flex justify-center">
          <PillButton
            variant="secondary"
            size="lg"
            href="https://muhammad-mayer-portfolio.vercel.app/"
            onClick={(e) => {
              e.preventDefault();
              const a = document.createElement('a');
              a.href = 'https://muhammad-mayer-portfolio.vercel.app/';
              a.target = '_blank';
              a.rel = 'noopener noreferrer';
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
            }}
          >
            VIEW FULL PORTFOLIO
          </PillButton>
        </div>
      </div>

      {/* Smooth Case Study Modal */}
      {createPortal(<AnimatePresence>
        {selectedProject && (
          <motion.div
            key="case-study-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] bg-[#030304]/90 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-[28px] bg-[#08080A] border border-[#B3121B]/45 shadow-[0_32px_90px_rgba(0,0,0,0.94)] p-6 sm:p-9 my-auto max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between gap-4 pb-6 border-b border-[rgba(255,255,255,0.08)]">
                <div className="flex items-center gap-3">
                  <span className="font-mono-label text-[12px] text-[#E02530] font-bold">
                    CASE STUDY Â· {selectedProject.number}
                  </span>
                  <span className="text-[#ABA59A]">Â·</span>
                  <span className="font-mono-label text-[11px] text-[#ABA59A]">
                    {selectedProject.domain}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close Case Study Modal"
                  className="w-11 h-11 rounded-full bg-[#111115] border border-[rgba(255,255,255,0.1)] flex items-center justify-center text-[#F0EAE0] hover:border-[#E02530] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Browser Mockup inside Modal */}
              <div className="mt-6">
                <BrowserMockup project={selectedProject} />
              </div>

              {/* Extended Case Study Details */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-7 space-y-5">
                  <div>
                    <h3 className="font-display text-[26px] sm:text-[30px] uppercase text-[#F0EAE0] horror-title-glow">
                      {selectedProject.name}
                    </h3>
                    <p className="font-body text-[15px] text-[#ABA59A] mt-2 leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#111115] border border-[rgba(255,255,255,0.08)]">
                    <div className="font-mono-label text-[10px] text-[#E02530] mb-1.5">
                      THE CHALLENGE
                    </div>
                    <p className="font-body text-[14px] text-[#F0EAE0] leading-relaxed">
                      {selectedProject.caseStudy.challenge}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#111115] border border-[rgba(255,255,255,0.08)]">
                    <div className="font-mono-label text-[10px] text-[#E02530] mb-1.5">
                      ORION ARCHITECTURE &amp; SOLUTION
                    </div>
                    <p className="font-body text-[14px] text-[#F0EAE0] leading-relaxed">
                      {selectedProject.caseStudy.solution}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-5 flex flex-col justify-between p-6 rounded-2xl bg-[#111115] border border-[rgba(255,255,255,0.08)]">
                  <div>
                    <div className="font-mono-label text-[10px] text-[#E02530] mb-4">
                      KEY DELIVERABLES
                    </div>
                    <ul className="space-y-3">
                      {selectedProject.caseStudy.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 font-body text-[13.5px] text-[#F0EAE0] leading-snug"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#E02530] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[rgba(255,255,255,0.08)]">
                    {selectedProject.link && (<a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] text-[#F0EAE0] border border-[#E02530]/55 py-3.5 px-6 font-mono-label text-[11.5px] font-medium shadow-[0_0_26px_rgba(179,18,27,0.45)] hover:shadow-[0_0_36px_rgba(224,37,48,0.72)] transition-all"
                    >
                      <span>VISIT LIVE SITE</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>)}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
    </section>
  );
}
