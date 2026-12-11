import { useEffect, useState, useRef } from 'react';
import { ROOMS } from './rooms';
import './haunted.css';
import './room-backdrop.css';

const sectionRooms = new Map(
  ROOMS.flatMap((room) => room.sectionIds.map((id) => [id as string, room] as const))
);
sectionRooms.set('process', ROOMS[2]);
sectionRooms.set('faq', ROOMS[2]);

export function RoomBackdrop() {
  const host = useRef<HTMLDivElement>(null);
  const viewer = useRef<import('./PanoViewer').PanoViewer | null>(null);
  const currentRoom = useRef(ROOMS[0]);
  const flightProgress = useRef(0);
  const exploringRef = useRef(false);
  const [exploring, setExploring] = useState(false);
  const [room, setRoom] = useState(ROOMS[0]);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      void import('./PanoViewer').then(({ PanoViewer }) => {
        if (!cancelled && host.current) viewer.current = new PanoViewer(host.current, { room: currentRoom.current, autoDrift: true, cinematic: true });
      }).catch(() => {});
    }, 1800);
    return () => { cancelled = true; clearTimeout(timer); viewer.current?.destroy(); viewer.current = null; };
  }, []);
  useEffect(() => {
    const previous = currentRoom.current;
    currentRoom.current = room;
    if (previous.id !== room.id) viewer.current?.transitionTo(previous.id, room.id, ROOMS.indexOf(room) > ROOMS.indexOf(previous) ? 1 : -1);
  }, [room]);
  useEffect(() => {
    exploringRef.current = exploring;
    viewer.current?.setFlight(flightProgress.current, !exploring);
  }, [exploring]);

  useEffect(() => {
    const main = document.getElementById('main-content');
    if (!main) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const sections = main.querySelectorAll<HTMLElement>('section[id]');
      const marker = window.innerHeight * 0.47;
      let current = ROOMS[0];
      let active: HTMLElement | undefined;
      for (const section of sections) {
        const candidate = sectionRooms.get(section.id);
        if (candidate && section.getBoundingClientRect().top <= marker) { current = candidate; active = section; }
      }
      setRoom(current);
      const rect = active?.getBoundingClientRect();
      flightProgress.current = rect ? Math.min(1, Math.max(0, (marker - rect.top) / Math.max(rect.height, window.innerHeight))) : 0;
      viewer.current?.setFlight(flightProgress.current, !exploringRef.current);
    };
    const schedule = () => {
      document.documentElement.dataset.cinemaPaused = String(document.hidden);
      if (!frame && !document.hidden) frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(schedule);
    resize.observe(main);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('visibilitychange', schedule);
    schedule();
    return () => {
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('visibilitychange', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!exploring) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setExploring(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [exploring]);

  return (
    <>
    <button className="orion-explore-toggle" type="button" aria-pressed={exploring} onClick={() => setExploring(!exploring)}>
      {exploring ? 'RETURN TO ORION' : 'EXPLORE THE ROOM · DRAG TO LOOK'}
    </button>
    <div className="orion-room-backdrop" aria-hidden={!exploring} data-exploring={exploring} data-room={room.id}>
      <div className="orion-room-art" key={room.id}>
        <img src={room.image} alt="" decoding="async" onError={(event) => {
          event.currentTarget.hidden = true;
        }} />
      </div>
      <div ref={host} className="orion-pano-host" />
      <div className="orion-cinema-grade" />
      <div className="orion-room-grain" />
      <div className="orion-cinema-fog" aria-hidden="true" />
    </div>
    </>
  );
}
