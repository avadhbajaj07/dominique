'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface HandwrittenUnderlineProps {
  children: ReactNode;
  className?: string;
}

export function HandwrittenUnderline({
  children,
  className = '',
}: HandwrittenUnderlineProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className={`hw-underline ${revealed ? 'is-revealed' : ''} ${className}`.trim()}
    >
      <span className="hw-underline__word">{children}</span>
      <img
        src="/decorations/yellow-swoosh.webp"
        alt=""
        width={720}
        height={109}
        aria-hidden="true"
        className="hw-underline__stroke"
      />
    </span>
  );
}
