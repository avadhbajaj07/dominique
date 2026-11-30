import Image from 'next/image';
import { parentsContent } from '../data/homepageContent';
import { verifiedLinks } from '../lib/links';
import { HandwrittenUnderline } from './HandwrittenUnderline';
import { HeartDoodle } from './HeartDoodle';
import { PaperLabel } from './PaperLabel';
import { RevealBlock } from './RevealSection';
import { ScrapbookButton } from './ScrapbookButton';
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
              <h2 id="parents-heading" className="stacked-heading">
                <span className="stacked-heading__line">{parentsContent.headingPrefix}</span>
                <span className="stacked-heading__accent">
                  <HandwrittenUnderline className="handwritten-accent handwritten-accent--xl">
                    {parentsContent.headingAccent}
                  </HandwrittenUnderline>
                </span>
              </h2>
              <YellowRays className="parents-rays" />
              <HeartDoodle size="sm" rotation={12} className="parents-heart" />
            </div>

            {parentsContent.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}

            <div style={{ marginTop: 30 }}>
              <ScrapbookButton
                variant="painted"
                icon="chat"
                rotation={1.4}
                href={talkHref}
              >
                {parentsContent.ctaLabel}
              </ScrapbookButton>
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
