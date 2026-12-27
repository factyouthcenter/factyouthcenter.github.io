import { useRef, useState } from 'react';
import './Gallery.css';

export interface GalleryPhoto { thumb: string; full: string; alt: string; width: number; height: number }
interface Props { photos: GalleryPhoto[]; text: { open: string; close: string; prev: string; next: string; of: string } }

/** Photo grid. A click opens the native dialog, so focus handling and Escape come for free. */
export default function Gallery({ photos, text }: Props) {
  const box = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState(0);
  const n = photos.length;
  const go = (d: number) => setAt((i) => (i + d + n) % n);
  const p = photos[at];
  return (
    <>
      <ul className="gallery" role="list">
        {photos.map((g, i) => (
          <li key={g.thumb}>
            <button type="button" onClick={() => { setAt(i); box.current?.showModal(); }} aria-label={`${text.open}: ${g.alt}`}>
              <span className="window"><img src={g.thumb} alt="" width={g.width} height={g.height} loading="lazy" decoding="async" /></span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={box}
        className="lightbox"
        aria-label={p.alt}
        onClick={(e) => { if (e.target === e.currentTarget) box.current?.close(); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
      >
        <img src={p.full} alt={p.alt} width={p.width} height={p.height} />
        <div className="lightbox-bar">
          <span aria-live="polite">{at + 1} {text.of} {n}</span>
          <button type="button" onClick={() => go(-1)}>{text.prev}</button>
          <button type="button" onClick={() => go(1)}>{text.next}</button>
          <button type="button" onClick={() => box.current?.close()}>{text.close}</button>
        </div>
      </dialog>
    </>
  );
}
