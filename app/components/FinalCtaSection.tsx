'use client';

import Image from 'next/image';
import { useState } from 'react';
import { finalCtaContent } from '../data/homepageContent';
import { verifiedLinks } from '../lib/links';
import { CTAButton } from './CTAButton';
import { RevealBlock } from './RevealSection';
import {
  FloralCornerAccent,
  TornPaperEdge,
  YellowRays,
} from './ScrapbookDecor';

export function FinalCtaSection() {
  const contactHref = verifiedLinks.contact;
  const [showPendingNotice, setShowPendingNotice] = useState(false);

  return (
    <section
      id="contact"
      className="paper-section paper-pink closing-section"
      aria-labelledby="closing-heading"
    >
      <TornPaperEdge colorVar="--rose-pink" variant="b" />
      <FloralCornerAccent className="closing-floral-left" />
      <FloralCornerAccent className="closing-floral-right" />

      <div className="container">
        <RevealBlock className="closing-inner">
          <h2 id="closing-heading">{finalCtaContent.heading}</h2>

          <p>{finalCtaContent.description}</p>

          <div className="closing-accent-row">
            <span className="closing-accent">{finalCtaContent.accent}</span>
            <YellowRays className="closing-rays" />
            <Image
              src="/decorations/heart-outline.webp"
              alt=""
              width={311}
              height={320}
              className="closing-heart"
              aria-hidden="true"
            />
          </div>

          <div>
            {contactHref ? (
              <CTAButton href={contactHref} framed>
                {finalCtaContent.ctaLabel}
              </CTAButton>
            ) : (
              <div>
                <button
                  type="button"
                  className="cta-btn cta-btn--framed"
                  aria-expanded={showPendingNotice}
                  onClick={() => setShowPendingNotice((prev) => !prev)}
                >
                  <span>{finalCtaContent.ctaLabel}</span>
                  <span className="cta-btn__arrow" aria-hidden="true">
                    <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
                      <path
                        d="M1 7H16M11 1.5L16.5 7L11 12.5"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>
                {showPendingNotice && (
                  <p className="closing-prelaunch-note" role="status">
                    Direct booking &amp; contact link is being connected prior to launch.
                  </p>
                )}
              </div>
            )}
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
