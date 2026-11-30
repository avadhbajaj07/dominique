'use client';

import Image from 'next/image';
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { testimonialsContent } from '../data/homepageContent';
import { RevealBlock } from './RevealSection';
import { TornPaperEdge } from './ScrapbookDecor';

const EXCERPT_THRESHOLD = 460;

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const dragStartX = useRef<number | null>(null);

  const items = testimonialsContent.items;
  const total = items.length;

  const goTo = (index: number) => {
    const next = (index + total) % total;
    setActiveIndex(next);
    setExpanded(false);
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
      <TornPaperEdge colorVar="--warm-cream" variant="b" />

      <div className="container">
        <RevealBlock className="testimonials-wrap">
          <div className="testimonials-sticky-heading" data-parallax="float">
            <Image
              src="/decorations/sticky-note-pin.webp"
              alt=""
              width={625}
              height={640}
              className="testimonials-sticky-bg"
              aria-hidden="true"
            />
            <div className="testimonials-heading-content">
              <h2 id="testimonials-heading">{testimonialsContent.heading}</h2>
              <Image
                src="/decorations/heart-outline.webp"
                alt=""
                width={311}
                height={320}
                className="testimonials-heading__heart"
                aria-hidden="true"
              />
            </div>
          </div>

          <div
            className="testimonial-stage"
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            <div className="testimonial-deck">
              {items.map((item, idx) => {
                const offset = (idx - activeIndex + total) % total;
                const slot =
                  offset === 0 ? 'active' : offset === 1 ? 'next' : 'prev';
                const isActive = slot === 'active';
                const isLong = item.quote.length > EXCERPT_THRESHOLD;
                const displayQuote =
                  !isLong || (isActive && expanded)
                    ? item.quote
                    : `${item.quote.slice(0, EXCERPT_THRESHOLD).replace(/\s+\S*$/, '')}…`;

                return (
                  <article
                    key={item.id}
                    className="testimonial-note testimonial-note--3d"
                    data-slot={slot}
                    aria-hidden={!isActive}
                    aria-live={isActive ? 'polite' : undefined}
                    onClick={!isActive ? () => goTo(idx) : undefined}
                  >
                    <div className="author-ribbon">
                      <Image
                        src={item.labelStripSrc}
                        alt=""
                        width={item.labelStripWidth}
                        height={item.labelStripHeight}
                        aria-hidden="true"
                      />
                      <span>{item.name}</span>
                    </div>

                    <span className="testimonial-quote-mark" aria-hidden="true">
                      “
                    </span>

                    {item.headline && (
                      <h3 className="testimonial-headline">{item.headline}</h3>
                    )}

                    <blockquote className="testimonial-blockquote">
                      {displayQuote}
                    </blockquote>

                    {isLong && isActive && (
                      <button
                        type="button"
                        className="read-more-btn"
                        aria-expanded={expanded}
                        onClick={() => setExpanded((prev) => !prev)}
                      >
                        {expanded ? 'Show less' : 'Read full testimonial'}
                      </button>
                    )}
                  </article>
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
