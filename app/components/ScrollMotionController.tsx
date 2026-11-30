'use client';

import { useEffect } from 'react';

/**
 * Drives lightweight GPU-composited scroll progress (--scroll-y and per-element --p)
 * for subtle 3D scrapbook parallax and reading progress without scroll hijacking.
 */
export function ScrollMotionController() {
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      doc.style.setProperty('--page-progress', progress.toFixed(4));

      const vh = window.innerHeight || 900;
      const items = document.querySelectorAll<HTMLElement>('[data-parallax]');
      for (const el of items) {
        const rect = el.getBoundingClientRect();
        // Normalized -1 (below viewport) to +1 (above viewport), 0 at viewport center
        const center = rect.top + rect.height * 0.5;
        const norm = (vh * 0.5 - center) / (vh * 0.65);
        const clamped = Math.max(-1.2, Math.min(1.2, norm));
        el.style.setProperty('--p', clamped.toFixed(4));
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return <div className="scroll-progress-bar" aria-hidden="true" />;
}
