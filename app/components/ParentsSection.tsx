import Image from 'next/image';
import { parentsContent } from '../data/homepageContent';
import { verifiedLinks } from '../lib/links';
import { Button3D } from './Button3D';
import { HandwrittenUnderline } from './HandwrittenUnderline';
import { HeartDoodle } from './HeartDoodle';
import { PaperLabel } from './PaperLabel';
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
            <div className="eyebrow-strip-wrap">
              <PaperLabel variant="blue" size="sm" rotation={-1.8}>
                Support for parents
              </PaperLabel>
            </div>

            <div className="parents-heading-wrap">
              <h2 id="parents-heading">
                {parentsContent.headingPrefix}{' '}
                <HandwrittenUnderline className="handwritten-accent">
                  {parentsContent.headingAccent}
                </HandwrittenUnderline>
              </h2>
              <YellowRays className="parents-rays" />
              <HeartDoodle size="sm" rotation={12} className="parents-heart" />
            </div>

            {parentsContent.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}

            <div style={{ marginTop: 30 }}>
              <Button3D variant="ivory" icon="chat" href={talkHref}>
                {parentsContent.ctaLabel}
              </Button3D>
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
