import Image from 'next/image';
import { heroContent } from '../data/homepageContent';
import { CTAButton } from './CTAButton';
import { YellowRays } from './ScrapbookDecor';

export function HeroSection() {
  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="container hero-container">
        <div className="hero-copy">
          <div className="hero-heading-wrap">
            <h1 id="hero-heading">
              {heroContent.headingPrefix}{' '}
              <span className="handwritten-accent handwritten-accent--hero">
                {heroContent.headingAccent}
              </span>
            </h1>
            <YellowRays className="hero-rays" />
          </div>

          <p className="hero-description">{heroContent.description}</p>

          <div className="hero-actions">
            <CTAButton href={heroContent.ctaHref}>{heroContent.ctaLabel}</CTAButton>
            <Image
              src="/decorations/heart-outline.webp"
              alt=""
              width={311}
              height={320}
              className="hero-heart-doodle"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <div className="hero-cutout-wrap">
        <Image
          src="/images/hero-cutout.webp"
          alt="Dominique Vellutini smiling while working on her laptop surrounded by soft pink pillows and cosmos flowers"
          width={1920}
          height={1080}
          priority
          sizes="(max-width: 768px) 100vw, 78vw"
          className="hero-cutout-img"
        />
      </div>
    </section>
  );
}
