/**
 * Fullscreen image viewer for a project's gallery.
 *
 * `index` is the currently open image (null = closed). Navigation wraps around;
 * Esc / ArrowLeft / ArrowRight and the on-screen arrows all move between images,
 * and clicking the backdrop or the ✕ closes it. Body scroll is locked while open.
 */
import { useCallback, useEffect } from 'react';

const Arrow = ({ dir }) => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points={dir === 'left' ? '15 18 9 12 15 6' : '9 18 15 12 9 6'} />
  </svg>
);

const Lightbox = ({ images, index, label, onClose, onIndex }) => {
  const open = index !== null && index >= 0 && index < images.length;

  const go = useCallback(
    (step) => onIndex((index + step + images.length) % images.length),
    [index, images.length, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'ArrowRight') go(1);
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, go, onClose]);

  if (!open) return null;

  const btn =
    'absolute top-1/2 z-[2] flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 max-md:h-10 max-md:w-10';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${label} — image ${index + 1} of ${images.length}`}
      onClick={onClose}
      className="fixed inset-0 z-[3000] flex items-center justify-center bg-black/92 backdrop-blur-sm"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute right-4 top-4 z-[2] flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 max-md:right-3 max-md:top-3"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="18" y1="6" x2="6" y2="18" />
        </svg>
      </button>

      {images.length > 1 && (
        <>
          <button type="button" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); go(-1); }} className={`${btn} left-4 max-md:left-2`}>
            <Arrow dir="left" />
          </button>
          <button type="button" aria-label="Next image" onClick={(e) => { e.stopPropagation(); go(1); }} className={`${btn} right-4 max-md:right-2`}>
            <Arrow dir="right" />
          </button>
        </>
      )}

      <img
        key={index}
        src={images[index]}
        alt={`${label} — ${index + 1}`}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] max-w-[90vw] select-none object-contain max-md:max-h-[80vh] max-md:max-w-[94vw]"
      />

      {images.length > 1 && (
        <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[0.7rem] font-medium tracking-[0.25em] text-white/60">
          {index + 1} / {images.length}
        </span>
      )}
    </div>
  );
};

export default Lightbox;
