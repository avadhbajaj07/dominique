'use client';

import { useState, type CSSProperties } from 'react';
import { MaskingTape } from './MaskingTape';
import { PaperLabel, type PaperLabelVariant } from './PaperLabel';
import { ScrapbookButton } from './ScrapbookButton';

interface TestimonialPaperProps {
  author: string;
  labelVariant: PaperLabelVariant;
  headline?: string;
  quote: string;
  rotation?: number;
  tapeRotation?: number;
  staggerIndex?: number;
  slot?: 'active' | 'prev' | 'next';
  isActive?: boolean;
  onSelect?: () => void;
  className?: string;
}

const EXCERPT_THRESHOLD = 460;

export function TestimonialPaper({
  author,
  labelVariant,
  headline,
  quote,
  rotation = 0,
  tapeRotation = 0,
  staggerIndex = 0,
  slot = 'active',
  isActive = true,
  onSelect,
  className = '',
}: TestimonialPaperProps) {
  const [expanded, setExpanded] = useState(false);
  const isLong = quote.length > EXCERPT_THRESHOLD;
  const displayQuote =
    !isLong || (isActive && expanded)
      ? quote
      : `${quote.slice(0, EXCERPT_THRESHOLD).replace(/\s+\S*$/, '')}…`;

  const style = {
    '--card-rot': `${rotation}deg`,
    '--stagger-delay': `${staggerIndex * 110}ms`,
  } as CSSProperties;

  return (
    <article
      className={`testimonial-paper-card testimonial-paper-card--carousel ${className}`.trim()}
      data-slot={slot}
      aria-hidden={!isActive}
      aria-live={isActive ? 'polite' : undefined}
      onClick={!isActive && onSelect ? onSelect : undefined}
      style={style}
    >
      <MaskingTape rotation={tapeRotation} />

      <img
        src="/decorations/torn-cream-paper.webp"
        alt=""
        width={1536}
        height={1024}
        aria-hidden="true"
        className="testimonial-paper-card__bg"
      />

      <div className="testimonial-paper-card__body">
        <PaperLabel
          variant={labelVariant}
          size="md"
          rotation={rotation > 0 ? -1.5 : 1.5}
          className="testimonial-paper-card__author"
        >
          {author}
        </PaperLabel>

        <span className="testimonial-paper-card__quote-mark" aria-hidden="true">
          “
        </span>

        {headline && (
          <h3 className="testimonial-paper-card__headline">{headline}</h3>
        )}

        <blockquote className="testimonial-paper-card__quote">
          {displayQuote}
        </blockquote>

        {isLong && isActive && (
          <ScrapbookButton
            variant="yellow"
            icon="heart"
            size="secondary"
            rotation={1.2}
            ariaExpanded={expanded}
            onClick={(e) => {
              e.stopPropagation();
              setExpanded((prev) => !prev);
            }}
          >
            {expanded ? 'Show less' : 'Read full testimonial'}
          </ScrapbookButton>
        )}
      </div>
    </article>
  );
}
