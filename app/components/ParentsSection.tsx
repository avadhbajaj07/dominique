import Image from 'next/image';
import { parentsContent } from '../data/homepageContent';
import { verifiedLinks } from '../lib/links';
import { CTAButton } from './CTAButton';
import { RevealBlock } from './RevealSection';
import { TornPaperEdge, YellowRays } from './ScrapbookDecor';

export function ParentsSection() {
  const talkHref = verifiedLinks.contact ?? '#contact';

  return (
    <section
      id="parents"
      className="paper-section paper-blue"
      aria-labelledby="parents-heading"
    >
      <TornPaperEdge variant="02" />

      <div className="container">
        <RevealBlock className="split-grid parents-grid">
          <div>
            <div className="parents-heading-wrap">
              <h2 id="parents-heading">
                {parentsContent.headingPrefix}{' '}
                <span className="handwritten-accent">
                  {parentsContent.headingAccent}
                </span>
              </h2>
              <YellowRays className="parents-rays" />
              <Image
                src="/decorations/yellow-swoosh.webp"
                alt=""
                width={720}
                height={109}
                className="parents-swoosh"
                aria-hidden="true"
              />
            </div>

            {parentsContent.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}

            <div style={{ marginTop: 30 }}>
              <CTAButton href={talkHref}>{parentsContent.ctaLabel}</CTAButton>
            </div>
          </div>

          <div className="collage-frame" data-parallax="collage-reverse">
            <Image
              src="/images/parents-collage.webp"
              alt="Dominique Vellutini in a warm, open discussion with a young adult at an outdoor table, framed by blue torn paper and notes"
              width={1150}
              height={1144}
              sizes="(max-width: 768px) 92vw, 48vw"
              className="collage-img collage-img--tilt-right"
            />
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
