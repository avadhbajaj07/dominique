import Image from 'next/image';
import { adultingContent } from '../data/homepageContent';
import { RevealBlock } from './RevealSection';
import { TornPaperEdge } from './ScrapbookDecor';

export function AdultingSection() {
  return (
    <section className="paper-section paper-yellow paper-yellow--after-hero" aria-labelledby="adulting-heading">
      <TornPaperEdge
        colorVar="--butter-yellow"
        variant="a"
        className="torn-divider--mobile-only"
      />

      <div className="container">
        <RevealBlock className="adulting-layout">
          <div className="adulting-intro">
            <h2 id="adulting-heading">{adultingContent.heading}</h2>
            <p className="adulting-psst">{adultingContent.subheading}</p>
            <Image
              src="/decorations/yellow-swoosh.webp"
              alt=""
              width={720}
              height={109}
              className="adulting-swoosh"
              aria-hidden="true"
            />
          </div>

          <div className="adulting-right">
            <div className="latte-banner-wrap">
              <div className="latte-banner">
                <Image
                  src="/decorations/strip-pink.webp"
                  alt=""
                  width={960}
                  height={248}
                  className="latte-banner__strip"
                  aria-hidden="true"
                />
                <span className="latte-banner__text">
                  {adultingContent.bannerAccent}
                </span>
              </div>
              <Image
                src="/decorations/latte-heart.webp"
                alt=""
                width={420}
                height={331}
                className="latte-cup"
                aria-hidden="true"
              />
            </div>

            <div className="challenges-grid">
              {adultingContent.challenges.map((item) => (
                <article key={item.id} className="challenge-card">
                  <Image
                    src={item.stickerSrc}
                    alt=""
                    width={item.stickerWidth}
                    height={item.stickerHeight}
                    className="challenge-card__sticker"
                    aria-hidden="true"
                  />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
