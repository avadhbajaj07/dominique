import Image from 'next/image';
import { coachingContent } from '../data/homepageContent';
import { verifiedLinks } from '../lib/links';
import { Button3D } from './Button3D';
import { HandwrittenUnderline } from './HandwrittenUnderline';
import { PaperLabel } from './PaperLabel';
import { RevealBlock } from './RevealSection';
import { TornPaperEdge } from './ScrapbookDecor';

export function CoachingSection() {
  const coachingHref = verifiedLinks.coaching ?? '#contact';

  return (
    <section
      id="coaching"
      className="paper-section paper-lavender"
      aria-labelledby="coaching-heading"
    >
      <TornPaperEdge variant="01" />

      <div className="container">
        <RevealBlock className="split-grid">
          <div className="collage-frame" data-parallax="collage">
            <Image
              src="/images/coaching-collage.webp"
              alt="Dominique Vellutini in a 1:1 outdoor coaching conversation framed by lavender blossoms and torn paper"
              width={1200}
              height={1003}
              sizes="(max-width: 768px) 92vw, 48vw"
              className="collage-img"
            />
          </div>

          <div>
            <div className="eyebrow-strip-wrap">
              <PaperLabel variant="yellow" size="sm" rotation={-1.5}>
                {coachingContent.eyebrow}
              </PaperLabel>
            </div>

            <h2 id="coaching-heading">
              {coachingContent.headingPrefix}{' '}
              <HandwrittenUnderline className="handwritten-accent">
                {coachingContent.headingAccent}
              </HandwrittenUnderline>
            </h2>

            <p>{coachingContent.intro}</p>
            <p className="coaching-benefits-lead">{coachingContent.benefitsIntro}</p>

            <div className="benefits-grid">
              {coachingContent.benefits.map((benefit) => (
                <article key={benefit.id} className="benefit-card">
                  <Image
                    src={benefit.stickerSrc}
                    alt=""
                    width={benefit.stickerWidth}
                    height={benefit.stickerHeight}
                    className="benefit-card__sticker"
                    aria-hidden="true"
                  />
                  <div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <p className="coaching-custom">{coachingContent.customNote}</p>

            <div className="coaching-cta-row">
              <Button3D variant="ivory" icon="sparkles" href={coachingHref}>
                {coachingContent.ctaLabel}
              </Button3D>
              <PaperLabel variant="lavender" size="sm" rotation={1.8}>
                Tailored 1:1 support
              </PaperLabel>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
