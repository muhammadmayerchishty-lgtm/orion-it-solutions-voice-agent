import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useSmoothScroll } from '../components/SmoothScrollProvider';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { HeroSkullBackdrop } from '../three/HeroSkullBackdrop';
import { PanoViewer } from './PanoViewer';
import { observeJourney, roomAnchor } from './Journey';
import { clamp } from './effects';
import { ROOMS, type RoomId } from './rooms';
import './haunted.css';

type Panels = Readonly<Record<RoomId, ReactNode>>;

function RoomTitle({ text }: { text: string }) {
  const [display, setDisplay] = useState(text);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text);
      return;
    }
    const start = performance.now();
    const update = () => {
      const revealed = Math.floor((performance.now() - start) / 360 * text.length);
      setDisplay(Array.from(text, (letter, index) =>
        index < revealed || !/[a-z0-9]/i.test(letter) ? letter : Math.random() < 0.5 ? '0' : '1'
      ).join(''));
      if (revealed >= text.length) clearInterval(id);
    };
    const id = window.setInterval(update, 35);
    update();
    return () => clearInterval(id);
  }, [text]);
  return <p className="pano-room-title" aria-label={text}><span aria-hidden="true">{display}</span></p>;
}

function FoyerRelic() {
  const relic = useRef<HTMLDivElement>(null);
  return (
    <div ref={relic} className="haunted-relic" aria-hidden="true">
      <ErrorBoundary fallback={null}><HeroSkullBackdrop heroRef={relic} /></ErrorBoundary>
    </div>
  );
}

function useWalkthroughVideo(video: React.RefObject<HTMLVideoElement | null>) {
  const hasVideo = useRef(false);
  useEffect(() => {
    const node = video.current;
    if (!node || matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;
    const stop = new AbortController();
    const unavailable = () => {
      hasVideo.current = false;
      node.style.opacity = '0';
    };
    let seekTimer = 0;
    node.addEventListener('error', unavailable, { signal: stop.signal });
    node.addEventListener('seeking', () => {
      if (!seekTimer) seekTimer = window.setTimeout(unavailable, 450);
    }, { signal: stop.signal });
    node.addEventListener('seeked', () => {
      clearTimeout(seekTimer);
      seekTimer = 0;
    }, { signal: stop.signal });
    void fetch('/video/walkthrough.mp4', { method: 'HEAD', signal: stop.signal }).then((response) => {
      if (response.ok && response.headers.get('content-type')?.startsWith('video/') && !stop.signal.aborted) {
        node.src = '/video/walkthrough.mp4';
        hasVideo.current = true;
      }
    }).catch(unavailable);
    return () => {
      stop.abort();
      clearTimeout(seekTimer);
      hasVideo.current = false;
      node.removeAttribute('src');
      node.load();
    };
  }, [video]);
  return hasVideo;
}

export function HauntedStage({ panels }: { panels: Panels }) {
  const track = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const available = useWalkthroughVideo(video);
  const { scrollTo } = useSmoothScroll();
  const go = useRef(scrollTo);
  go.current = scrollTo;
  const [state, setState] = useState({ active: 0, visible: true, door: false });
  const [fallbackImage, setFallbackImage] = useState(false);
  const pendingSection = useRef<{ section: string; index: number } | null>(null);
  const activePanel = useRef(0);

  function focusRoomSection(section: string) {
    const element = document.getElementById(section);
    const scroller = element?.closest<HTMLElement>('.haunted-panel-scroll');
    if (!element || !scroller) return;
    const top = element.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
    scroller.scrollTo({ top, behavior: 'instant' });
    element.tabIndex = -1;
    element.focus({ preventScroll: true });
  }

  useEffect(() => {
    const select = (event: Event) => {
      const detail = (event as CustomEvent<{ section: string; index: number }>).detail;
      if (activePanel.current === detail.index) focusRoomSection(detail.section);
      else pendingSection.current = detail;
    };
    document.addEventListener('haunted-section', select);
    return () => document.removeEventListener('haunted-section', select);
  }, []);

  useEffect(() => {
    activePanel.current = state.visible && !state.door ? state.active : -1;
    if (pendingSection.current?.index !== activePanel.current) return;
    const { section } = pendingSection.current;
    pendingSection.current = null;
    focusRoomSection(section);
  }, [state]);

  useEffect(() => {
    if (!track.current || !host.current) return;
    let viewer: PanoViewer | undefined;
    try {
      viewer = new PanoViewer(host.current, {
        autoDrift: false,
        onRoomRequest: (id) => go.current('#' + roomAnchor(ROOMS.findIndex((room) => room.id === id))),
        onSectionRequest: (id) => go.current('#' + id),
      });
    } catch {
      setFallbackImage(true);
    }
    const unobserve = observeJourney(track.current, ({ index, progress, door, active, visible }) => {
      const room = ROOMS[index];
      const [start, end] = room.yawRange;
      viewer?.setEnabled(visible);
      if (visible) {
        if (door === null) {
          const sweep = clamp(progress / (index === ROOMS.length - 1 ? 1 : 0.8), 0, 1);
          viewer?.setPose(room.id, start + (end - start) * sweep, room.fov + Math.sin(sweep * Math.PI) * 2);
        } else {
          viewer?.transitionTo(room.id, ROOMS[index + 1].id, 1, door);
        }
      }
      const clip = video.current;
      if (clip) {
        const useClip = index === 0 && door !== null && visible && available.current &&
          !matchMedia('(prefers-reduced-motion: reduce)').matches &&
          clip.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && Number.isFinite(clip.duration);
        if (useClip) {
          try {
            const target = Math.min(clip.duration - 0.01, door * clip.duration);
            if (Math.abs(clip.currentTime - target) > 0.06) clip.currentTime = Math.max(0, target);
            clip.style.opacity = String(clamp(door * 12, 0, 1) * clamp((1 - door) / (0.4 / 1.4), 0, 1));
          } catch {
            available.current = false;
            clip.style.opacity = '0';
          }
        } else clip.style.opacity = '0';
      }
      const closing = door !== null && door < 0.86 &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches;
      setState((previous) => previous.active === active && previous.visible === visible && previous.door === closing
        ? previous : { active, visible, door: closing });
    });
    return () => {
      unobserve();
      viewer?.destroy();
    };
  }, [available]);

  const activeRoom = ROOMS[state.active];
  return (
    <div className="haunted-track" ref={track} data-active-room={activeRoom.id}>
      <div className="haunted-background" hidden={!state.visible}>
        <div ref={host} className="haunted-host" style={fallbackImage ? {
          backgroundImage: 'url(' + activeRoom.image + ')',
        } : undefined} />
        <video ref={video} className="haunted-video" muted playsInline preload="auto" aria-hidden="true" />
        {activeRoom.relic && !state.door && <FoyerRelic />}
      </div>

      {ROOMS.map((room, index) => {
        const active = state.visible && state.active === index && !state.door;
        return (
          <div className="haunted-stop" id={roomAnchor(index)} key={room.id}>
            <div className="haunted-panel" data-side={index % 2 ? 'right' : 'left'} data-panel-room={room.id}
              data-active={active} inert={!active} aria-hidden={!active}>
              <div className="haunted-panel-scroll" data-lenis-prevent tabIndex={0} aria-label={room.title}>
                {panels[room.id]}
              </div>
            </div>
          </div>
        );
      })}

      {state.visible && <>
        <RoomTitle text={String(state.active + 1).padStart(2, '0') + ' / ' + activeRoom.title} />
        <nav aria-label="Mansion floor plan" className="haunted-map">
          {ROOMS.map((room, index) => (
            <button type="button" aria-label={room.title} aria-current={state.active === index ? 'step' : undefined}
              key={room.id} onClick={() => scrollTo('#' + roomAnchor(index))} />
          ))}
        </nav>
        {state.active === 0 && !state.door && (
          <button type="button" className="haunted-enter" onClick={() => scrollTo('#' + roomAnchor(1))}>
            SCROLL TO ENTER <span aria-hidden="true">â†“</span>
          </button>
        )}
      </>}
    </div>
  );
}

export function PanoramaPreview() {
  const host = useRef<HTMLDivElement>(null);
  const viewer = useRef<PanoViewer | null>(null);
  const target = useRef(0);
  const [index, setIndex] = useState(0);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    if (!host.current) return;
    try {
      viewer.current = new PanoViewer(host.current, {
        onRoomChange: (id) => {
          target.current = ROOMS.findIndex((room) => room.id === id);
          setIndex(target.current);
        },
      });
    } catch {
      setFallback(true);
    }
    return () => {
      viewer.current?.destroy();
      viewer.current = null;
    };
  }, []);

  const switchRoom = (direction: -1 | 1) => {
    const next = clamp(target.current + direction, 0, ROOMS.length - 1);
    target.current = next;
    if (viewer.current) viewer.current.transitionTo(ROOMS[index].id, ROOMS[next].id, direction);
    else setIndex(next);
  };

  return (
    <main className="pano-preview" aria-label="Panorama preview">
      <div className="haunted-host" ref={host} style={fallback ? { backgroundImage: 'url(' + ROOMS[index].image + ')' } : undefined} />
      <RoomTitle text={ROOMS[index].title} />
      <nav aria-label="Preview rooms" className="pano-preview-controls">
        <button type="button" onClick={() => switchRoom(-1)}>Previous room</button>
        <button type="button" onClick={() => switchRoom(1)}>Next room</button>
      </nav>
    </main>
  );
}
