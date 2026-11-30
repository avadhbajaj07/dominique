'use client';

import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { testimonialsContent } from '../data/homepageContent';
import { HandwrittenUnderline } from './HandwrittenUnderline';
import { HeartDoodle } from './HeartDoodle';
import { type PaperLabelVariant } from './PaperLabel';
import { RevealBlock } from './RevealSection';
import { TornPaperEdge } from './ScrapbookDecor';
import { StickyNote } from './StickyNote';
import { TestimonialPaper } from './TestimonialPaper';

const CARD_CONFIG: Array<{
  labelVariant: PaperLabelVariant;
  rotation: number;
  tapeRotation: number;
}> = [
  { labelVariant: 'pink', rotation: -1.5, tapeRotation: -4 },
  { labelVariant: 'blue', rotation: 1, tapeRotation: 5 },
  { labelVariant: 'lavender', rotation: -1.2, tapeRotation: -3 },
];

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartX = useRef<number | null>(null);

  const items = testimonialsContent.items;
  const total = items.length;

  const goTo = (index: number) => {
    setActiveIndex((index + total) % total);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(activeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(activeIndex + 1);
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragStartX.current = event.clientX;
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const deltaX = event.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(deltaX) > 48) {
      goTo(deltaX < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  return (
    <section
      id="testimonials"
      className="paper-section paper-cream"
      aria-labelledby="testimonials-heading"
    >
      <TornPaperEdge variant="02" />

      <div className="container">
        <RevealBlock className="testimonials-wrap">
          <div className="testimonials-header-row">
            <StickyNote rotation={-5}>
              <h2 id="testimonials-heading" className="sticky-note-title">
                <HandwrittenUnderline>CLIENT LOVE</HandwrittenUnderline>{' '}
                <span className="sticky-note-title__heart" aria-hidden="true">
                  ♡
                </span>
              </h2>
            </StickyNote>
            <HeartDoodle size="md" rotation={12} className="testimonials-side-heart" />
          </div>

          <div
            className="testimonials-carousel"
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            <div className="testimonials-deck">
              {items.map((item, idx) => {
                const cfg = CARD_CONFIG[idx % CARD_CONFIG.length];
                const offset = (idx - activeIndex + total) % total;
                const slot =
                  offset === 0 ? 'active' : offset === 1 ? 'next' : 'prev';

                return (
                  <TestimonialPaper
                    key={item.id}
                    author={item.name}
                    labelVariant={cfg.labelVariant}
                    headline={item.headline}
                    quote={item.quote}
                    rotation={cfg.rotation}
                    tapeRotation={cfg.tapeRotation}
                    slot={slot}
                    isActive={slot === 'active'}
                    onSelect={() => goTo(idx)}
                  />
                );
              })}
            </div>

            <div className="carousel-controls">
              <button
                type="button"
                className="carousel-arrow"
                aria-label="Previous testimonial"
                onClick={() => goTo(activeIndex - 1)}
              >
                ←
              </button>

              <div className="carousel-dots" role="tablist" aria-label="Choose a testimonial">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    className="carousel-dot"
                    aria-selected={idx === activeIndex}
                    aria-current={idx === activeIndex ? 'true' : undefined}
                    aria-label={`Testimonial by ${item.name} (${idx + 1} of ${items.length})`}
                    onClick={() => goTo(idx)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="carousel-arrow"
                aria-label="Next testimonial"
                onClick={() => goTo(activeIndex + 1)}
              >
                →
              </button>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
