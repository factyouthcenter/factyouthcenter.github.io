import { useCallback, useEffect, useRef, useState } from 'react';
import { isCalm, onMotionChange } from '~/lib/motion';
import './PhotoReel.css';

export interface ReelPhoto { src: string; srcSet: string; alt: string; width: number; height: number }
interface Props {
  photos: ReelPhoto[];
  text: { label: string; prev: string; next: string; pause: string; play: string; of: string };
  /** Seconds each photo stays in focus. */
  every?: number;
}

/** The cycling photo frame: photos in a line, the middle one bigger, an arrow at each end. */
export default function PhotoReel({ photos, text, every = 5 }: Props) {
  const n = photos.length;
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [announce, setAnnounce] = useState(false);
  const root = useRef<HTMLElement>(null);
  const hold = useRef({ hover: false, focus: false, seen: false });
  const touch = useRef<{ x: number; t: number } | null>(null);

  // Autoplay starts only if the visitor hasn't asked for less motion.
  useEffect(() => { setPlaying(!isCalm()); return onMotionChange((calm) => setPlaying(!calm)); }, []);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { hold.current.seen = e.isIntersecting; }, { threshold: 0.4 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      const h = hold.current;
      if (h.seen && !h.hover && !h.focus && !document.hidden) setAt((i) => (i + 1) % n);
    }, every * 1000);
    return () => clearInterval(id);
  }, [playing, n, every, at]);

  const go = useCallback((d: number) => { setAnnounce(true); setAt((i) => (i + d + n) % n); }, [n]);

  return (
    <section
      ref={root}
      className="reel"
      aria-roledescription="carousel"
      aria-label={text.label}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') hold.current.hover = true; }}
      onPointerLeave={() => { hold.current.hover = false; }}
      onFocus={(e) => { hold.current.focus = e.target.matches(':focus-visible'); }}
      onBlur={() => { hold.current.focus = false; }}
    >
      <div
        className="reel-stage"
        onPointerDown={(e) => { if (e.isPrimary) touch.current = { x: e.clientX, t: e.timeStamp }; }}
        onPointerUp={(e) => {
          const s = touch.current; touch.current = null;
          if (!s) return;
          const dx = e.clientX - s.x, v = Math.abs(dx) / Math.max(1, e.timeStamp - s.t);
          if (Math.abs(dx) > 60 || (v > 0.3 && Math.abs(dx) > 20)) go(dx < 0 ? 1 : -1);
        }}
        onPointerCancel={() => { touch.current = null; }}
      >
        {photos.map((p, i) => {
          let pos = (i - at + n) % n;
          if (pos > n / 2) pos -= n;
          const near = Math.abs(pos) <= 1;
          return (
            <div key={p.src} className="reel-item" data-pos={near ? pos : pos < 0 ? 'before' : 'after'} aria-hidden={pos !== 0}>
              <div className="window">
                <img src={p.src} srcSet={p.srcSet} sizes="(max-width: 60rem) 70vw, 30rem" alt={p.alt} width={p.width} height={p.height} loading="lazy" decoding="async" draggable={false} />
              </div>
            </div>
          );
        })}
      </div>
      <div className="reel-bar">
        <button type="button" className="reel-btn" onClick={() => go(-1)} aria-label={text.prev}><Arrow flip /></button>
        <p className="reel-count" aria-live={announce ? 'polite' : 'off'}>{at + 1} {text.of} {n}</p>
        <button type="button" className="reel-play" onClick={() => setPlaying((v) => !v)}>{playing ? text.pause : text.play}</button>
        <button type="button" className="reel-btn" onClick={() => go(1)} aria-label={text.next}><Arrow /></button>
      </div>
    </section>
  );
}

const Arrow = ({ flip }: { flip?: boolean }) => (
  <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
    <path d="M2 8h11.5M8.5 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
