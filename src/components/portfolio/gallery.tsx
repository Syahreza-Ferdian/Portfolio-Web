import { useCallback, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useDialogFocus } from '../../hooks.ts';
import type { ProjectImage } from '../../types.ts';

interface LightboxProps {
  images: ProjectImage[];
  index: number;
  onClose: () => void;
  onChange: (nextIndex: number) => void;
}

function Lightbox({ images, index, onClose, onChange }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const go = useCallback(
    (delta: number) =>
      onChange((index + delta + images.length) % images.length),
    [index, images.length, onChange]
  );

  const onArrow = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    },
    [go]
  );

  useDialogFocus(dialogRef, closeRef, onClose, onArrow);

  const img = images[index];

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={onClose}
      className="enter fixed inset-0 z-60 flex flex-col bg-black/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-sm sm:p-6"
    >
      <div
        className="mb-3 flex items-center justify-between font-mono text-xs text-mute"
        onClick={(e) => e.stopPropagation()}
      >
        <span>
          {index + 1} / {images.length}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="grid h-11 w-11 place-items-center border border-line-strong text-mute transition-colors hover:text-ink"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center"
        onTouchStart={(e) => {
          const t = e.touches[0];
          touchStart.current = { x: t.clientX, y: t.clientY };
        }}
        onTouchEnd={(e) => {
          if (!touchStart.current || images.length <= 1) return;
          const t = e.changedTouches[0];
          const dx = t.clientX - touchStart.current.x;
          const dy = t.clientY - touchStart.current.y;
          touchStart.current = null;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
            go(dx < 0 ? 1 : -1);
          }
        }}
      >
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
                className="group relative block w-full text-left"
              >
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
                  className="absolute right-3 top-3 grid h-9 w-9 place-items-center border border-line-strong bg-bg/85 text-mute opacity-90 transition-opacity [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
              </button>
              {img.caption && (
                <figcaption className="mt-3 text-sm text-mute">
                  {img.caption}
                </figcaption>
              )}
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
