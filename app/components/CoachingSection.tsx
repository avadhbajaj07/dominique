import Image from 'next/image';
import { coachingContent } from '../data/homepageContent';
import { verifiedLinks } from '../lib/links';
import { CTAButton } from './CTAButton';
import { RevealBlock } from './RevealSection';
import { TornPaperEdge } from './ScrapbookDecor';

export function CoachingSection() {
  const coachingHref = verifiedLinks.coaching ?? '#contact';

  return (
    <section
      id="coaching"
      className="paper-section paper-blue"
      aria-labelledby="coaching-heading"
    >
      <TornPaperEdge colorVar="--sky-blue" variant="b" />

      <div className="container">
        <RevealBlock className="split-grid">
          <div className="collage-frame" data-parallax="collage">
            <Image
              src="/images/parents-collage.webp"
              alt="Dominique Vellutini in a 1:1 coaching session discussing goals at an outdoor table, framed by torn paper notes and a binder clip"
              width={1150}
              height={1144}
              sizes="(max-width: 768px) 92vw, 46vw"
              className="collage-img"
            />
          </div>

          <div>
            <span className="eyebrow">{coachingContent.eyebrow}</span>
            <h2 id="coaching-heading">
              {coachingContent.headingPrefix}{' '}
              <span className="handwritten-accent">
                {coachingContent.headingAccent}
              </span>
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

            <CTAButton href={coachingHref}>{coachingContent.ctaLabel}</CTAButton>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
