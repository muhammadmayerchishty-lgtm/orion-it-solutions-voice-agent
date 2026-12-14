import { useEffect, useRef, useState } from 'react';
import './crypt.css';

export function HorrorFooterStrip() {
  const [open, setOpen] = useState(false);
  const [lit, setLit] = useState(true);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '200px' });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className="crypt-scene" data-lit={lit}>
    {visible && <>
      <div className="crypt-image crypt-closed" aria-hidden="true" />
      <div className="crypt-image crypt-open" style={{ opacity: open ? 1 : 0 }} aria-hidden="true" />
      <div className="crypt-ghost" style={{ opacity: open ? 0.12 : 0 }} aria-hidden="true" />
      <div className="crypt-haze" aria-hidden="true" />
    </>}
    <button className="crypt-coffin-target" type="button" aria-label={open ? 'Close coffin' : 'Open coffin'} aria-expanded={open} onClick={() => setOpen(!open)} />
    <button className="crypt-candle-target" type="button" aria-label={lit ? 'Extinguish candles' : 'Light candles'} aria-pressed={lit} onClick={() => setLit(!lit)} />
    <span className="sr-only" aria-live="polite">{open ? 'The coffin opens to reveal an ancient linen-wrapped mummy.' : 'The coffin is closed.'}</span>
  </div>;
}
