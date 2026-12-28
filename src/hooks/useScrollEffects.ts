import { useEffect } from 'react';

/**
 * Lightweight 60fps scroll animation engine replicating bbf.com motion:
 * - Hero continuous parallax + gentle scale + caption drift
 * - In-frame vertical image parallax ([data-parallax])
 * - Horizontal scroll-linked drift for staggered gallery strip ([data-drift-x])
 * - Header scroll state toggle ([data-scroll-header])
 * - IntersectionObserver editorial reveal ([data-reveal])
 */
export function useScrollEffects() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Reveal observer
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (prefersReduced) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));

      // Cleanup observer inside return below
      var cleanupObserver = () => observer.disconnect();
    }

    // 2. Scroll-linked transforms via requestAnimationFrame
    let rafId = 0;
    const heroImg = document.querySelector<HTMLElement>('[data-hero-parallax]');
    const heroCopy = document.querySelector<HTMLElement>('[data-hero-copy]');
    const header = document.querySelector<HTMLElement>('[data-scroll-header]');
    const parallaxEls = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
    const driftEl = document.querySelector<HTMLElement>('[data-drift-x]');
    const driftSection = document.querySelector<HTMLElement>('[data-drift-section]');

    const update = () => {
      const sy = window.scrollY;
      const vh = window.innerHeight || 1;

      if (header) {
        header.classList.toggle('scroll-state', sy > vh - 74);
      }

      if (!prefersReduced) {
        if (heroImg && sy < vh * 1.4) {
          const progress = Math.min(Math.max(sy / vh, 0), 1.3);
          heroImg.style.transform = `translate3d(0, ${progress * 110}px, 0) scale(${1 + progress * 0.08})`;
        }

        if (heroCopy && sy < vh * 1.2) {
          const progress = Math.min(Math.max(sy / (vh * 0.75), 0), 1);
          heroCopy.style.transform = `translate3d(0, ${progress * -44}px, 0)`;
          heroCopy.style.opacity = `${Math.max(0, 1 - progress * 1.15)}`;
        }

        parallaxEls.forEach((el) => {
          const rect = el.parentElement?.getBoundingClientRect() || el.getBoundingClientRect();
          if (rect.bottom < -120 || rect.top > vh + 120) return;
          const speed = Number(el.dataset.parallax || 0.12);
          const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
          const translateY = centerOffset * vh * speed;
          el.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
        });

        if (driftEl && driftSection) {
          const rect = driftSection.getBoundingClientRect();
          if (rect.bottom > -100 && rect.top < vh + 100) {
            const total = vh + rect.height;
            const prog = Math.min(Math.max((vh - rect.top) / total, 0), 1);
            const maxShift = window.innerWidth < 768 ? 160 : 320;
            const x = -(prog * maxShift);
            driftEl.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
          }
        }
      }

      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (cleanupObserver) cleanupObserver();
    };
  }, []);
}
