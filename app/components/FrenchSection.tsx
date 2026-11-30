import Image from 'next/image';
import { frenchContent } from '../data/homepageContent';
import { verifiedLinks } from '../lib/links';
import { HandwrittenUnderline } from './HandwrittenUnderline';
import { PaperLabel } from './PaperLabel';
import { RevealBlock } from './RevealSection';
import { ScrapbookButton } from './ScrapbookButton';
import { TornPaperEdge } from './ScrapbookDecor';

export function FrenchSection() {
  const frenchHref = verifiedLinks.french ?? '#contact';

  return (
    <section
      id="french"
      className="paper-section paper-peach"
      aria-labelledby="french-heading"
    >
      <TornPaperEdge variant="01" />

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
              />
              <Image
                src="/decorations/french-flag.webp"
                alt=""
                width={440}
                height={351}
                className="french-flag"
              />
            </div>
            <div className="french-label-wrap">
              <PaperLabel variant="yellow" size="md" rotation={-2}>
                Bonjour Paris! ♡
              </PaperLabel>
            </div>
          </div>

          <div>
            <h2 id="french-heading" className="stacked-heading">
              <span className="stacked-heading__line">Want to brush up</span>
              <span className="stacked-heading__line">
                on your{' '}
                <HandwrittenUnderline className="handwritten-accent handwritten-accent--xl">
                  {frenchContent.headingAccent}
                </HandwrittenUnderline>
              </span>
            </h2>

            {frenchContent.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}

            <div style={{ marginTop: 30 }}>
              <ScrapbookButton
                variant="lavender"
                icon="eiffel"
                rotation={-1.5}
                href={frenchHref}
              >
                {frenchContent.ctaLabel}
              </ScrapbookButton>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
