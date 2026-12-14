import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { prefersReducedMotion } from '../lib/useHorrorReveal';
import type { ProjectItem } from '../data/projects';

interface FlickityInstance {
  x: number;
  selectedIndex: number;
  slides: Array<{ target: number }>;
  on: (event: string, listener: (arg?: number) => void) => void;
  off: (event: string, listener: (arg?: number) => void) => void;
  select: (index: number, isWrapped?: boolean, isInstant?: boolean) => void;
  next: (isWrapped?: boolean) => void;
  previous: (isWrapped?: boolean) => void;
  destroy: () => void;
  resize: () => void;
}

type FlickityConstructor = new (
  el: HTMLElement,
  options: Record<string, unknown>
) => FlickityInstance;

declare global {
  interface Window {
    Flickity?: FlickityConstructor;
  }
}

const FLICKITY_JS_URL = 'https://unpkg.com/flickity@2/dist/flickity.pkgd.min.js';
const FLICKITY_CSS_URL = 'https://unpkg.com/flickity@2/dist/flickity.min.css';

let flickityPromise: Promise<FlickityConstructor | null> | null = null;

function loadFlickityFromCdn(): Promise<FlickityConstructor | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.Flickity) return Promise.resolve(window.Flickity);
  if (flickityPromise) return flickityPromise;

  flickityPromise = new Promise((resolve) => {
    try {
      if (!document.querySelector(`link[href="${FLICKITY_CSS_URL}"]`)) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = FLICKITY_CSS_URL;
        document.head.appendChild(link);
      }

      const script = document.createElement('script');
      script.src = FLICKITY_JS_URL;
      script.defer = true;
      script.async = true;

      const timeoutId = window.setTimeout(() => {
        resolve(window.Flickity ?? null);
      }, 2800);

      script.onload = () => {
        window.clearTimeout(timeoutId);
        resolve(window.Flickity ?? null);
      };
      script.onerror = () => {
        window.clearTimeout(timeoutId);
        resolve(null);
      };

      document.head.appendChild(script);
    } catch {
      resolve(null);
    }
  });

  return flickityPromise;
}

interface ProjectPosterCarouselProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectPosterCarousel({
  projects,
  onSelectProject,
}: ProjectPosterCarouselProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardInnerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const flktyRef = useRef<FlickityInstance | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [usingFallbackDrag, setUsingFallbackDrag] = useState(true);
  const [cardStridePx, setCardStridePx] = useState<number>(() =>
    typeof window !== 'undefined' && window.innerWidth < 640 ? 320 : 460
  );
  const lastWheelStepRef = useRef<number>(0);
  const activeIndexRef = useRef<number>(0);

  // Pointer drag state for fallback when CDN Flickity is unavailable or blocked
  const dragStateRef = useRef<{
    dragging: boolean;
    startX: number;
    deltaX: number;
  }>({ dragging: false, startX: 0, deltaX: 0 });

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const updateStride = () => {
      setCardStridePx(window.innerWidth < 640 ? 320 : 460);
    };
    updateStride();
    window.addEventListener('resize', updateStride);
    return () => window.removeEventListener('resize', updateStride);
  }, []);

  const apply3DCurveForOffsets = useCallback(
    (progressOffsets: number[]) => {
      const reduced = prefersReducedMotion();
      cardInnerRefs.current.forEach((inner, i) => {
        if (!inner) return;
        const offset = progressOffsets[i] ?? 0;
        const clampedAbs = Math.min(Math.abs(offset), 1.35);
        const scale = reduced ? 1 : Math.max(0.5, 1 - clampedAbs * 0.5);
        const rotateY = reduced
          ? 0
          : Math.max(-45, Math.min(45, -offset * 45));
        const opacity = Math.max(0.35, 1 - clampedAbs * 0.42);
        const zDepth = reduced ? 0 : -clampedAbs * 110;

        inner.style.transform = `perspective(1200px) translate3d(0, 0, ${zDepth.toFixed(
          1
        )}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        inner.style.opacity = opacity.toFixed(3);
      });
    },
    []
  );

  // Sync fallback transform curve whenever activeIndex changes without Flickity
  useEffect(() => {
    if (!usingFallbackDrag) return;
    const offsets = projects.map((_, idx) => idx - activeIndex);
    apply3DCurveForOffsets(offsets);
  }, [activeIndex, apply3DCurveForOffsets, projects, usingFallbackDrag]);

  // Initialize Flickity lazily via CDN defer with safe fallback
  useEffect(() => {
    const trackEl = trackRef.current;
    if (!trackEl || projects.length === 0) return;

    let cancelled = false;
    let instance: FlickityInstance | null = null;

    void loadFlickityFromCdn().then((FlickityClass) => {
      if (cancelled || !FlickityClass || !trackRef.current) {
        return;
      }

      try {
        instance = new FlickityClass(trackRef.current, {
          cellAlign: 'center',
          contain: false,
          pageDots: false,
          prevNextButtons: false,
          draggable: true,
          freeScroll: false,
          percentPosition: false,
          selectedAttraction: 0.045,
          friction: 0.34,
          initialIndex: activeIndexRef.current,
        });

        flktyRef.current = instance;
        setUsingFallbackDrag(false);

        const updateFromScroll = () => {
          if (!instance) return;
          const cellEl = trackRef.current?.firstElementChild as HTMLElement | null;
          const stride = Math.max(cellEl?.offsetWidth ?? 360, 240);
          const offsets = instance.slides.map(
            (slide) => (slide.target + instance!.x) / stride
          );
          apply3DCurveForOffsets(offsets);
        };

        const onChange = (idx?: number) => {
          if (typeof idx === 'number') {
            setActiveIndex(idx);
          }
        };

        instance.on('scroll', updateFromScroll);
        instance.on('change', onChange);
        updateFromScroll();
      } catch {
        setUsingFallbackDrag(true);
      }
    });

    return () => {
      cancelled = true;
      if (instance) {
        try {
          instance.destroy();
        } catch {
          // ignore
        }
      }
      flktyRef.current = null;
      setUsingFallbackDrag(true);
    };
  }, [apply3DCurveForOffsets, projects.length]);

  const stepTo = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(projects.length - 1, nextIdx));
      if (flktyRef.current && !usingFallbackDrag) {
        flktyRef.current.select(clamped);
      } else {
        setActiveIndex(clamped);
      }
    },
    [projects.length, usingFallbackDrag]
  );

  // Mouse wheel stepping (max 1 card per 0.5s), passing scroll through at ends
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 6) return;

      const idx = activeIndexRef.current;
      const goingNext = delta > 0;
      const goingPrev = delta < 0;

      // Allow vertical page scroll to pass through naturally at the ends
      if ((goingPrev && idx === 0) || (goingNext && idx === projects.length - 1)) {
        return;
      }

      e.preventDefault();

      const now = performance.now();
      if (now - lastWheelStepRef.current < 500) {
        return;
      }
      lastWheelStepRef.current = now;

      stepTo(goingNext ? idx + 1 : idx - 1);
    };

    wrapper.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      wrapper.removeEventListener('wheel', onWheel);
    };
  }, [projects.length, stepTo]);

  // Fallback pointer drag handlers when Flickity is not active
  const handleFallbackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!usingFallbackDrag) return;
    dragStateRef.current = { dragging: true, startX: e.clientX, deltaX: 0 };
  };

  const handleFallbackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!usingFallbackDrag || !dragStateRef.current.dragging) return;
    dragStateRef.current.deltaX = e.clientX - dragStateRef.current.startX;
  };

  const handleFallbackPointerUp = () => {
    if (!usingFallbackDrag || !dragStateRef.current.dragging) return;
    const dx = dragStateRef.current.deltaX;
    dragStateRef.current.dragging = false;
    dragStateRef.current.deltaX = 0;

    if (dx < -45) {
      stepTo(activeIndex + 1);
    } else if (dx > 45) {
      stepTo(activeIndex - 1);
    }
  };

  const selectedProject = projects[activeIndex] ?? projects[0];

  return (
    <div ref={wrapperRef} className="mb-14 md:mb-16">
      {/* Carousel Stage */}
      <div
        data-cursor-mode="drag"
        onPointerDown={handleFallbackPointerDown}
        onPointerMove={handleFallbackPointerMove}
        onPointerUp={handleFallbackPointerUp}
        onPointerCancel={handleFallbackPointerUp}
        className="relative w-full overflow-hidden py-6 sm:py-8 rounded-2xl border border-[#C4121C]/35 bg-[#050506]/95 shadow-[0_28px_80px_rgba(0,0,0,0.95),inset_0_0_32px_rgba(196,18,28,0.1)] select-none"
      >
        <div
          ref={trackRef}
          className={
            usingFallbackDrag
              ? 'flex items-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] px-[calc(50%-160px)] sm:px-[calc(50%-230px)]'
              : 'w-full'
          }
          style={
            usingFallbackDrag
              ? {
                  transform: `translate3d(${-activeIndex * cardStridePx}px, 0, 0)`,
                }
              : undefined
          }
        >
          {projects.map((project, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <div
                key={project.number}
                className="w-[320px] sm:w-[460px] shrink-0 px-3"
              >
                <div
                  ref={(el) => {
                    cardInnerRefs.current[idx] = el;
                  }}
                  onClick={() => {
                    if (isSelected) {
                      onSelectProject(project);
                    } else {
                      stepTo(idx);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (isSelected) {
                        onSelectProject(project);
                      } else {
                        stepTo(idx);
                      }
                    }
                  }}
                  aria-label={`Inspect ${project.name}`}
                  className={`group/poster relative rounded-2xl overflow-hidden bg-[#070709] border transition-colors duration-300 will-change-transform cursor-grab active:cursor-grabbing ${
                    isSelected
                      ? 'border-[#FF2A36]/75 shadow-[0_24px_64px_rgba(0,0,0,0.96),0_0_40px_rgba(196,18,28,0.38)]'
                      : 'border-[#C4121C]/30 shadow-[0_18px_40px_rgba(0,0,0,0.88)]'
                  }`}
                >
                  {/* Top Bar */}
                  <div className="h-8 px-3.5 bg-[#0C0C0F] border-b border-[rgba(255,255,255,0.08)] flex items-center justify-between">
                    <span className="font-mono-label text-[10px] font-bold text-[#FF2A36] tabular-nums">
                      {project.number}
                    </span>
                    <span className="font-mono-label text-[9.5px] text-[#ABA59A] truncate max-w-[65%] lowercase">
                      {project.domain}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#E02530]" aria-hidden="true" />
                  </div>

                  {/* Poster Image */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#040405]">
                    <SafeImage
                      src={project.screenshot}
                      fallbackSrc={project.screenshotFallback}
                      fallbackTitle={project.name}
                      alt={`${project.name} Poster Preview`}
                      width={800}
                      height={500}
                      placeholderGradient={project.accentGradient}
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/poster:scale-[1.03]"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(4,4,6,0.72) 0%, transparent 48%)',
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Left / Right Subtle Navigation Arrows */}
        <button
          type="button"
          onClick={() => stepTo(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Previous project"
          className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#08080A]/90 border border-[#C4121C]/50 hover:border-[#FF2A36] text-[#F1EBDD] disabled:opacity-30 transition-all absolute left-4 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => stepTo(activeIndex + 1)}
          disabled={activeIndex === projects.length - 1}
          aria-label="Next project"
          className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#08080A]/90 border border-[#C4121C]/50 hover:border-[#FF2A36] text-[#F1EBDD] disabled:opacity-30 transition-all absolute right-4 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Selected Project Metadata Bar Under Carousel */}
      {selectedProject && (
        <div className="mt-5 px-2 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="font-mono-label text-[11px] font-bold text-[#FF2A36]">
                {selectedProject.number} / 0{projects.length}
              </span>
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded bg-[#0C0C10] border border-[#C4121C]/35 font-mono-label text-[9.5px] text-[#ABA59A]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h3 className="font-display text-[24px] sm:text-[30px] uppercase text-[#F1EBDD] tracking-tight horror-title-glow">
              {selectedProject.name}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onSelectProject(selectedProject)}
              className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111115] border border-[#B3121B]/55 hover:border-[#FF2A36] font-mono-label text-[10px] font-semibold text-[#F1EBDD] transition-colors cursor-pointer"
            >
              <span>CASE STUDY</span>
              <Plus className="w-3.5 h-3.5 text-[#FF2A36]" aria-hidden="true" />
            </button>

            {selectedProject.link && (<a
              href={selectedProject.link}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-br from-[#E02530] via-[#B3121B] to-[#6E0A10] border border-[#FF2A36]/55 font-mono-label text-[10px] font-semibold text-[#F1EBDD] shadow-[0_0_20px_rgba(196,18,28,0.45)] transition-all"
            >
              <span>VISIT LIVE</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>)}
          </div>
        </div>
      )}
    </div>
  );
}

export default ProjectPosterCarousel;
