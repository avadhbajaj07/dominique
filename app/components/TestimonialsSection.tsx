'use client';

import Image from 'next/image';
import { useState, type KeyboardEvent } from 'react';
import { testimonialsContent } from '../data/homepageContent';
import { RevealBlock } from './RevealSection';
import { TornPaperEdge } from './ScrapbookDecor';

const EXCERPT_THRESHOLD = 460;

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const items = testimonialsContent.items;
  const active = items[activeIndex];
  const isLong = active.quote.length > EXCERPT_THRESHOLD;

  const displayQuote =
    !isLong || expanded
      ? active.quote
      : `${active.quote.slice(0, EXCERPT_THRESHOLD).replace(/\s+\S*$/, '')}…`;

  const goTo = (index: number) => {
    const next = (index + items.length) % items.length;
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

  return (
    <section
      id="testimonials"
      className="paper-section paper-cream"
      aria-labelledby="testimonials-heading"
    >
      <TornPaperEdge colorVar="--warm-cream" variant="b" />

      <div className="container">
        <RevealBlock className="testimonials-wrap">
          <div className="testimonials-sticky-heading">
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
          >
            <article
              key={active.id}
              className="testimonial-note"
              aria-live="polite"
              aria-atomic="true"
            >
              <div className="author-ribbon">
                <Image
                  src={active.labelStripSrc}
                  alt=""
                  width={active.labelStripWidth}
                  height={active.labelStripHeight}
                  aria-hidden="true"
                />
                <span>{active.name}</span>
              </div>

              <span className="testimonial-quote-mark" aria-hidden="true">
                “
              </span>

              {active.headline && (
                <h3 className="testimonial-headline">{active.headline}</h3>
              )}

              <blockquote className="testimonial-blockquote">
                {displayQuote}
              </blockquote>

              {isLong && (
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
