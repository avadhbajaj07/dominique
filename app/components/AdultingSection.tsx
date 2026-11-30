import Image from 'next/image';
import { adultingContent } from '../data/homepageContent';
import { HandwrittenUnderline } from './HandwrittenUnderline';
import { PaperLabel } from './PaperLabel';
import { RevealBlock } from './RevealSection';

export function AdultingSection() {
  const headingStart = 'If you’re being totally honest, “adulting” feels straight-up';
  const headingHighlight = 'HARD sometimes!';

  return (
    <section className="paper-section paper-yellow paper-yellow--after-hero" aria-labelledby="adulting-heading">
      <div className="container">
        <RevealBlock className="adulting-layout">
          <div className="adulting-intro">
            <h2 id="adulting-heading">
              {headingStart}{' '}
              <HandwrittenUnderline>{headingHighlight}</HandwrittenUnderline>
            </h2>
            <p className="adulting-psst">{adultingContent.subheading}</p>
          </div>

          <div className="adulting-right">
            <div className="latte-banner-wrap">
              <PaperLabel variant="pink" size="lg" rotation={-1}>
                {adultingContent.bannerAccent}
              </PaperLabel>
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
