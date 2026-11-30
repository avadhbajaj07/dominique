'use client';

import { useState } from 'react';
import { finalCtaContent } from '../data/homepageContent';
import { verifiedLinks } from '../lib/links';
import { HandwrittenUnderline } from './HandwrittenUnderline';
import { HeartDoodle } from './HeartDoodle';
import { RevealBlock } from './RevealSection';
import { ScrapbookButton } from './ScrapbookButton';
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
      className="paper-section paper-raspberry closing-section"
      aria-labelledby="closing-heading"
    >
      <TornPaperEdge variant="01" />
      <FloralCornerAccent className="closing-floral-left" />
      <FloralCornerAccent className="closing-floral-right" />

      <div className="container">
        <RevealBlock className="closing-inner">
          <h2 id="closing-heading">{finalCtaContent.heading}</h2>

          <p>{finalCtaContent.description}</p>

          <div className="closing-accent-row">
            <span className="closing-accent">
              <HandwrittenUnderline>{finalCtaContent.accent}</HandwrittenUnderline>
            </span>
            <YellowRays className="closing-rays" />
            <HeartDoodle size="md" rotation={10} className="closing-heart" />
          </div>

          <div>
            {contactHref ? (
              <ScrapbookButton
                variant="ivory"
                icon="envelope"
                rotation={-1.2}
                href={contactHref}
              >
                {finalCtaContent.ctaLabel}
              </ScrapbookButton>
            ) : (
              <div>
                <ScrapbookButton
                  variant="ivory"
                  icon="envelope"
                  rotation={-1.2}
                  ariaExpanded={showPendingNotice}
                  onClick={() => setShowPendingNotice((prev) => !prev)}
                >
                  {finalCtaContent.ctaLabel}
                </ScrapbookButton>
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
