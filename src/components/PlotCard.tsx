import { useEffect, useState } from 'react';
import type { PlotOption } from '../data/rovera';

interface PlotCardProps {
  plot: PlotOption;
  onSelect: (plot: PlotOption) => void;
  delay?: number;
}

/**
 * Monumental portrait plot card mirroring bbf.com's featured development cards:
 * - Automatic staggered crossfade cycling between photos so users see every view effortlessly
 * - Pauses cleanly on hover/focus; respects prefers-reduced-motion
 * - Interactive vertical dot switcher stays synced and clickable
 * - Smooth in-frame vertical scroll parallax
 */
export default function PlotCard({ plot, onSelect, delay = 0 }: PlotCardProps) {
  const [mediaIdx, setMediaIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (plot.media.length < 2 || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const intervalMs = 3600;
    let intervalId: number | undefined;

    const timeoutId = window.setTimeout(() => {
      setMediaIdx((prev) => (prev + 1) % plot.media.length);
      intervalId = window.setInterval(() => {
        setMediaIdx((prev) => (prev + 1) % plot.media.length);
      }, intervalMs);
    }, 1800 + delay * 9);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [plot.media.length, paused, delay]);

  return (
    <li
      className="bbf-project-card"
      data-reveal=""
      style={{ transitionDelay: `${delay}ms` }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="bbf-project-media">
        <button
          type="button"
          className="bbf-project-media-btn"
          aria-label={`View details and request cost sheet for ${plot.name}`}
          onClick={() => onSelect(plot)}
        >
          <div className="parallax-frame">
            {plot.media.map((item, idx) => (
              <img
                key={item.src}
                src={item.src}
                alt={idx === mediaIdx ? item.alt : ''}
                aria-hidden={idx !== mediaIdx}
                className={`parallax-img bbf-crossfade-img ${idx === mediaIdx ? 'is-active' : ''}`}
                data-parallax="0.11"
                loading="lazy"
              />
            ))}
          </div>
        </button>

        {plot.popular && <span className="bbf-card-badge">most popular</span>}

        {plot.media.length > 1 && (
          <div className="bbf-card-dots" role="group" aria-label={`Photos of ${plot.name}`}>
            {plot.media.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`bbf-dot ${idx === mediaIdx ? 'is-active' : ''}`}
                aria-label={`Show photo ${idx + 1} of ${plot.name}`}
                aria-pressed={idx === mediaIdx}
                onClick={(e) => {
                  e.stopPropagation();
                  setMediaIdx(idx);
                }}
              >
                <span className="bbf-dot-fill" />
              </button>
            ))}
          </div>
        )}
      </div>

      <button
        type="button"
        className="bbf-project-caption"
        onClick={() => onSelect(plot)}
      >
        <h3 className="bbf-project-title">{plot.name}</h3>
        <p className="bbf-project-meta">
          {plot.area} ({plot.dimensions}) · {plot.count}
        </p>
      </button>
    </li>
  );
}
