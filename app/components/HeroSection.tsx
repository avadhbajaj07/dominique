import Image from 'next/image';
import { heroContent } from '../data/homepageContent';
import { HandwrittenUnderline } from './HandwrittenUnderline';
import { HeartDoodle } from './HeartDoodle';
import { ScrapbookButton } from './ScrapbookButton';
import { YellowRays } from './ScrapbookDecor';

export function HeroSection() {
  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="container hero-container">
        <div className="hero-copy">
          <div className="hero-heading-wrap">
            <h1 id="hero-heading" className="hero-title-stacked">
              <span className="hero-title-line">Want more</span>
              <span className="hero-title-line">for your</span>
              <span className="hero-title-accent-line">
                <HandwrittenUnderline className="handwritten-accent handwritten-accent--hero-xl">
                  {heroContent.headingAccent}
                </HandwrittenUnderline>
              </span>
            </h1>
            <YellowRays className="hero-rays" />
          </div>

          <p className="hero-description">{heroContent.description}</p>

          <div className="hero-actions">
            <ScrapbookButton
              variant="ivory"
              icon="rocket"
              rotation={-1.5}
              href={heroContent.ctaHref}
            >
              {heroContent.ctaLabel}
            </ScrapbookButton>
            <HeartDoodle size="lg" rotation={-10} className="hero-heart-doodle" />
          </div>
        </div>
      </div>

      <div className="hero-cutout-wrap">
        <Image
          src="/images/main-hero.webp"
          alt="Dominique Vellutini smiling while working on her laptop surrounded by soft pink pillows and cosmos flowers"
          width={1920}
          height={1080}
          priority
          sizes="100vw"
          className="hero-cutout-img"
        />
      </div>
    </section>
  );
}
