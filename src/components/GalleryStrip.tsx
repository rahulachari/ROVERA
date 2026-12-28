import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_SLIDES, type GallerySlide } from '../data/rovera';

interface GalleryStripProps {
  onOpenSlide: (slides: GallerySlide[], index: number) => void;
}

/**
 * Interactive horizontal left/right scrolling staggered gallery matching bbf.com:
 * - Centered starting view with dominant middle photo & peeking left/right staggered frames
 * - Real horizontal scroll via mouse drag, touch swipe, trackpad horizontal scroll, AND arrow buttons
 * - Clicking (without dragging) opens the full-screen Lightbox
 */
export default function GalleryStrip({ onOpenSlide }: GalleryStripProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const [dragging, setDragging] = useState(false);

  // Center the carousel smoothly on slide #1 (Swimming pool) on first render
  // so left (#0) and right (#2) photos peek symmetrically just like BBF Screenshot 1
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const centerSlide = el.querySelector<HTMLElement>('[data-slide-idx="1"]');
    if (centerSlide) {
      const target = centerSlide.offsetLeft - (el.clientWidth - centerSlide.offsetWidth) / 2;
      el.scrollLeft = Math.max(0, target);
    }
  }, []);

  const scrollByStep = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.56, 560);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el || e.button !== 0) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: el.scrollLeft,
      moved: false,
    };
    setDragging(true);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el || !dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) dragRef.current.moved = true;
    el.scrollLeft = dragRef.current.startScroll - dx * 1.15;
  };

  const endDrag = () => {
    dragRef.current.active = false;
    setDragging(false);
  };

  return (
    <section
      id="spaces"
      className="gallery-section"
      aria-label="Rovera architectural spaces gallery"
    >
      <div className="container gallery-head" data-reveal="">
        <div className="dots-pair" aria-hidden="true">
          <span className="dots-circle" />
          <span className="dots-circle" />
        </div>
        <h2 className="gallery-title">
          24 private villa plots on Devanahalli–Doddaballapura Road
        </h2>
      </div>

      {/* Horizontal draggable + scrollable BBF staggered gallery */}
      <div className="bbf-carousel-shell">
        <button
          type="button"
          className="bbf-carousel-arrow bbf-carousel-arrow--prev"
          aria-label="Scroll gallery left"
          onClick={() => scrollByStep(-1)}
        >
          <ChevronLeft size={18} strokeWidth={1.5} aria-hidden="true" />
        </button>

        <div
          ref={scrollerRef}
          className={`bbf-carousel-viewport ${dragging ? 'is-dragging' : ''}`}
          role="region"
          aria-roledescription="carousel"
          aria-label="Swipe or use arrows to browse spaces"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onPointerCancel={endDrag}
        >
          <div className="bbf-carousel-track">
            {GALLERY_SLIDES.map((slide, idx) => {
              const isCenterFeatured = idx % 2 === 1;
              return (
                <button
                  key={slide.id}
                  type="button"
                  data-slide-idx={idx}
                  className={`bbf-carousel-slide ${isCenterFeatured ? 'is-featured' : 'is-side'}`}
                  aria-label={`View ${slide.title}`}
                  onClick={() => {
                    if (!dragRef.current.moved) {
                      onOpenSlide(GALLERY_SLIDES, idx);
                    }
                  }}
                >
                  <div className="bbf-carousel-media">
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      draggable={false}
                      className="bbf-carousel-img"
                      loading="lazy"
                    />
                  </div>
                  <span className="bbf-carousel-label">{slide.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          className="bbf-carousel-arrow bbf-carousel-arrow--next"
          aria-label="Scroll gallery right"
          onClick={() => scrollByStep(1)}
        >
          <ChevronRight size={18} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
