import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { ProjectImage } from '../../types.ts';

interface LightboxProps {
  images: ProjectImage[];
  index: number;
  onClose: () => void;
  onChange: (nextIndex: number) => void;
}

function Lightbox({ images, index, onClose, onChange }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const img = images[index];
  const go = useCallback(
    (d: number) => onChange((index + d + images.length) % images.length),
    [index, images.length, onChange]
  );

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, go]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={onClose}
      className="enter fixed inset-0 z-60 flex flex-col bg-black/90 p-3 backdrop-blur-sm sm:p-6"
    >
      <div
        className="mb-3 flex items-center justify-between font-mono text-xs text-mute"
        onClick={(e) => e.stopPropagation()}
      >
        <span>
          <span className="text-accent">
            FIG.{String(index + 1).padStart(2, '0')}
          </span>{' '}
          / {images.length}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="grid h-9 w-9 place-items-center border border-line-strong text-mute transition-colors hover:text-ink"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center">
        <img
          src={img.src}
          alt={img.alt}
          onClick={(e) => e.stopPropagation()}
          className="max-h-full max-w-full border border-line-strong object-contain"
        />
        {images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              className="absolute left-0 grid h-11 w-11 place-items-center border border-line-strong bg-bg/80 text-ink transition-colors hover:border-accent hover:text-accent sm:left-2"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              className="absolute right-0 grid h-11 w-11 place-items-center border border-line-strong bg-bg/80 text-ink transition-colors hover:border-accent hover:text-accent sm:right-2"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {img.caption && (
        <p
          className="mt-3 text-center text-sm text-mute"
          onClick={(e) => e.stopPropagation()}
        >
          {img.caption}
        </p>
      )}
    </div>
  );
}

interface GalleryProps {
  images: ProjectImage[];
  note?: string;
}

/**
 * Screenshot gallery for a project detail page. `images` items:
 * { src, alt, caption?, width?, height? } — src is a path under /public.
 */
function Gallery({ images, note }: GalleryProps) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2">
        {images.map((img, i) => (
          <li key={img.src} className={i === 0 ? 'sm:col-span-2' : ''}>
            <figure>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Enlarge image: ${img.alt}`}
                className="crop-marks group relative block w-full border border-line bg-surface p-1.5 text-left transition-colors hover:border-line-strong"
              >
                <span className="cm-b" aria-hidden="true" />
                <img
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover object-top"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-4 grid h-8 w-8 place-items-center border border-line-strong bg-bg/80 text-mute opacity-0 transition-opacity group-hover:opacity-100"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </button>
              <figcaption className="mt-3 flex gap-3 text-sm text-mute">
                <span className="font-mono text-xs text-accent">
                  FIG.{String(i + 1).padStart(2, '0')}
                </span>
                <span>{img.caption}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {note && <p className="mt-6 font-mono text-xs text-dim">{note}</p>}

      {open !== null && (
        <Lightbox
          images={images}
          index={open}
          onClose={close}
          onChange={setOpen}
        />
      )}
    </>
  );
}

export default Gallery;
