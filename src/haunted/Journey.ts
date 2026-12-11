import { clamp } from './effects';
import { ROOMS } from './rooms';

export const roomAnchor = (index: number) => 'haunted-room-' + ROOMS[index].id;

export function roomForSection(section: string) {
  if (section === 'process' || section === 'faq') return ROOMS.findIndex(({ id }) => id === 'library');
  return ROOMS.findIndex(({ sectionIds }) => sectionIds.some((id) => id === section));
}

export function getJourneyFrame(track: HTMLElement) {
  const rect = track.getBoundingClientRect();
  const roomHeight = rect.height / ROOMS.length;
  const position = clamp(-rect.top / Math.max(roomHeight, 1), 0, ROOMS.length - 0.0001);
  const index = Math.floor(position);
  const progress = position - index;
  const door = index < ROOMS.length - 1 && progress >= 0.8 ? clamp((progress - 0.8) / 0.2, 0, 1) : null;
  return {
    index, progress, door,
    active: door !== null && door >= 0.5 ? index + 1 : index,
    visible: rect.bottom > window.innerHeight * 0.4 && rect.top < window.innerHeight,
  };
}

export function observeJourney(track: HTMLElement, update: (frame: ReturnType<typeof getJourneyFrame>) => void) {
  let frame = 0;
  let intersecting = true;
  const render = () => {
    frame = 0;
    update(getJourneyFrame(track));
  };
  const schedule = () => {
    if (intersecting && !frame && !document.hidden) frame = requestAnimationFrame(render);
  };
  const observer = new IntersectionObserver(([entry]) => {
    intersecting = entry.isIntersecting;
    if (intersecting) schedule();
    else {
      cancelAnimationFrame(frame);
      render();
    }
  });
  observer.observe(track);
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  document.addEventListener('visibilitychange', schedule);
  schedule();
  return () => {
    observer.disconnect();
    removeEventListener('scroll', schedule);
    removeEventListener('resize', schedule);
    document.removeEventListener('visibilitychange', schedule);
    cancelAnimationFrame(frame);
  };
}
