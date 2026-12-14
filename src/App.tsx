/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useEffect } from 'react';
import { SmoothScrollProvider, useSmoothScroll } from './components/SmoothScrollProvider';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { LoadingScreen } from './components/LoadingScreen';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { WhatsAppButton } from './components/WhatsAppButton';
import { AiAssistantDock } from './components/ai/AiAssistantDock';
import { Footer } from './components/Footer';
import { RouterProvider, useRouter } from './lib/router';
import { usePageSeo } from './lib/seo';

import { HomeSection } from './sections/HomeSection';
import { ContactSection } from './sections/ContactSection';
import { RoomBackdrop } from './haunted/RoomBackdrop';
import { BloodDripDivider } from './components/horror/BloodDripDivider';

const PanoramaPreview = lazy(() => import('./haunted/HauntedStage').then((m) => ({ default: m.PanoramaPreview })));
import { GlobalHorrorDistressFilter } from './components/horror/HorrorTextures';

const StarfieldCanvas = lazy(() =>
  import('./three/StarfieldCanvas').then((m) => ({ default: m.StarfieldCanvas }))
);
const AboutSection = lazy(() =>
  import('./sections/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const ServicesSection = lazy(() =>
  import('./sections/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const FounderSection = lazy(() =>
  import('./sections/FounderSection').then((m) => ({ default: m.FounderSection }))
);
const ProjectsSection = lazy(() =>
  import('./sections/ProjectsSection').then((m) => ({ default: m.ProjectsSection }))
);
const AiSection = lazy(() =>
  import('./sections/AiSection').then((m) => ({ default: m.AiSection }))
);
const ProcessSpecialtyFaqSection = lazy(() =>
  import('./sections/ProcessSpecialtyFaqSection').then((m) => ({
    default: m.ProcessSpecialtyFaqSection,
  }))
);
const CertificationsSection = lazy(() =>
  import('./sections/CertificationsSection').then((m) => ({
    default: m.CertificationsSection,
  }))
);
const PricingSection = lazy(() =>
  import('./sections/PricingSection').then((m) => ({
    default: m.PricingSection,
  }))
);
const AiVoiceAgentsPage = lazy(() =>
  import('./pages/AiVoiceAgentsPage').then((m) => ({
    default: m.AiVoiceAgentsPage,
  }))
);

function AppShell() {
  const { pathname, pendingHash, clearPendingHash } = useRouter();
  const { scrollTo } = useSmoothScroll();
  const isHomepage = pathname === '/';
  const preview = isHomepage && new URLSearchParams(window.location.search).has('pano-preview');

  usePageSeo(pathname);

  useEffect(() => {
    if (!pendingHash) return;

    let attempts = 0;
    const maxAttempts = 40;

    const tryScroll = () => {
      const targetEl = document.querySelector(pendingHash);
      if (targetEl) {
        scrollTo(pendingHash, -20);
        clearPendingHash();
        return;
      }
      attempts += 1;
      if (attempts < maxAttempts) {
        timerId = window.setTimeout(tryScroll, 65);
      } else {
        clearPendingHash();
      }
    };

    let timerId = window.setTimeout(tryScroll, 50);
    return () => window.clearTimeout(timerId);
  }, [pathname, pendingHash, clearPendingHash, scrollTo]);

  if (preview) return <Suspense fallback={null}><PanoramaPreview /></Suspense>;

  return (
    <div className={`relative min-h-screen bg-[#030304] text-[#F1EBDD] selection:bg-[#C4121C]/45 selection:text-[#F1EBDD] ${isHomepage ? 'orion-room-shell' : ''}`}>
      <GlobalHorrorDistressFilter />

      {/* Accessible Skip-to-Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:px-5 focus:py-3 focus:rounded-full focus:bg-[#C4121C] focus:text-[#F1EBDD] font-mono-label text-[11px]"
      >
        SKIP TO MAIN CONTENT
      </a>

      {/* Top Scroll Progress Bar in Blood-Red Gradient */}
      <ScrollProgressBar />

      {/* Initial SVG Ring Draw Loading Screen */}
      <LoadingScreen />

      {/* Custom Precision Cursor (Desktop Fine Pointer) */}
      <CustomCursor />

      {isHomepage ? <RoomBackdrop /> : <>
      {/* Global Fixed 3D Starfield & Obsidian Nebula Background (Code-Split) */}
      <Suspense fallback={<div className="fixed inset-0 bg-[#030304] z-0" aria-hidden="true" />}>
        <StarfieldCanvas />
      </Suspense>

      {/* Lightweight CSS-only Global Horror Atmosphere (Drifting Fog, Vignette, Grain, Ember Dust, Ambient Flicker) */}
      <div className="horror-atmosphere-fog" aria-hidden="true">
        <div className="horror-fog-layer-a" />
        <div className="horror-fog-layer-b" />
      </div>
      <div className="horror-atmosphere-vignette" aria-hidden="true" />
      <div className="horror-atmosphere-grain" aria-hidden="true" />
      <div className="horror-ember-dust-a" aria-hidden="true" />
      <div className="horror-ember-dust-b" aria-hidden="true" />
      <div className="horror-page-flicker" aria-hidden="true" />

      </>}

      {/* Translucent Obsidian & Blood-Red Navbar */}
      <Navbar />

      {/* Route-Aware Main Content */}
      <main id="main-content" className="relative z-10">
        {pathname === '/ai-voice-agents-for-business' ? (
          <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
            <AiVoiceAgentsPage />
          </Suspense>
        ) : (
          <>
            <HomeSection walkthrough />
            <Suspense fallback={null}>
              <BloodDripDivider variant={0} />
              <AboutSection />
              <BloodDripDivider variant={1} />
              <ServicesSection />
              <BloodDripDivider variant={2} />
              <FounderSection />
              <BloodDripDivider variant={0} />
              <ProjectsSection />
              <BloodDripDivider variant={1} />
              <AiSection />
              <BloodDripDivider variant={2} />
              <ProcessSpecialtyFaqSection />
              <BloodDripDivider variant={0} />
              <CertificationsSection />
              <BloodDripDivider variant={1} />
              <PricingSection />
              <BloodDripDivider variant={2} />
              <ContactSection />
            </Suspense>
          </>
        )}
      </main>

      {/* Studio Footer */}
      <Footer />

      {/* Stacked AI Assistant Dock (Voice + Chat above WhatsApp) */}
      <AiAssistantDock />

      {/* Sticky Floating WhatsApp Action */}
      <WhatsAppButton />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <SmoothScrollProvider>
        <AppShell />
      </SmoothScrollProvider>
    </RouterProvider>
  );
}


