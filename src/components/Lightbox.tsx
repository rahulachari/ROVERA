import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GallerySlide } from '../data/rovera';

interface LightboxProps {
  slides: GallerySlide[];
  index: number | null;
  onChangeIndex: (next: number) => void;
  onClose: () => void;
}

export default function Lightbox({
  slides,
  index,
  onChangeIndex,
  onClose,
}: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (index === null) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((index + 1) % slides.length);
      if (e.key === 'ArrowLeft') onChangeIndex((index - 1 + slides.length) % slides.length);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus();
    };
  }, [index, slides.length, onChangeIndex, onClose]);

  if (index === null || !slides[index]) return null;
  const active = slides[index];

  return (
    <div
      className="bbf-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={active.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bbf-lightbox-inner">
        <div className="bbf-lightbox-top">
          <div>
            <p className="bbf-lightbox-title">{active.title}</p>
            <p className="bbf-lightbox-count">
              {index + 1} / {slides.length}
            </p>
          </div>
          <div className="bbf-lightbox-actions">
            <button
              type="button"
              className="bbf-circle-close bbf-circle-close--light"
              aria-label="Previous image"
              onClick={() => onChangeIndex((index - 1 + slides.length) % slides.length)}
            >
              <ChevronLeft size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="bbf-circle-close bbf-circle-close--light"
              aria-label="Next image"
              onClick={() => onChangeIndex((index + 1) % slides.length)}
            >
              <ChevronRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              ref={closeRef}
              type="button"
              className="bbf-circle-close bbf-circle-close--light"
              aria-label="Close gallery"
              onClick={onClose}
            >
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
        <img src={active.src} alt={active.alt} className="bbf-lightbox-img" />
      </div>
    </div>
  );
}
