import Image from 'next/image';
import { frenchContent } from '../data/homepageContent';
import { verifiedLinks } from '../lib/links';
import { CTAButton } from './CTAButton';
import { RevealBlock } from './RevealSection';
import { TornPaperEdge } from './ScrapbookDecor';

export function FrenchSection() {
  const frenchHref = verifiedLinks.french ?? '#contact';

  return (
    <section
      id="french"
      className="paper-section paper-peach"
      aria-labelledby="french-heading"
    >
      <TornPaperEdge colorVar="--soft-peach" variant="c" />

      <div className="container">
        <RevealBlock className="split-grid">
          <div className="french-composition" aria-hidden="true">
            <div className="french-stage">
              <Image
                src="/decorations/lavender-bouquet.webp"
                alt=""
                width={361}
                height={640}
                className="french-lavender"
              />
              <Image
                src="/decorations/eiffel-tower.webp"
                alt=""
                width={666}
                height={1100}
                className="french-tower"
                data-parallax="tower"
              />
              <Image
                src="/decorations/french-flag.webp"
                alt=""
                width={440}
                height={351}
                className="french-flag"
              />
            </div>
            <span className="french-caption">Bonjour Paris! ♡</span>
          </div>

          <div>
            <h2 id="french-heading">
              {frenchContent.headingPrefix}{' '}
              <span className="handwritten-accent">
                {frenchContent.headingAccent}
              </span>
            </h2>

            {frenchContent.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}

            <div style={{ marginTop: 30 }}>
              <CTAButton href={frenchHref}>{frenchContent.ctaLabel}</CTAButton>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
