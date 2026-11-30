import Image from 'next/image';
import { heroContent } from '../data/homepageContent';
import { Button3D } from './Button3D';
import { HandwrittenUnderline } from './HandwrittenUnderline';
import { HeartDoodle } from './HeartDoodle';
import { YellowRays } from './ScrapbookDecor';

export function HeroSection() {
  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="container hero-container">
        <div className="hero-copy">
          <div className="hero-heading-wrap">
            <h1 id="hero-heading">
              {heroContent.headingPrefix}{' '}
              <HandwrittenUnderline className="handwritten-accent handwritten-accent--hero">
                {heroContent.headingAccent}
              </HandwrittenUnderline>
            </h1>
            <YellowRays className="hero-rays" />
          </div>

          <p className="hero-description">{heroContent.description}</p>

          <div className="hero-actions">
            <Button3D
              variant="raspberry"
              icon="rocket"
              size="lg"
              magnetic
              href={heroContent.ctaHref}
            >
              {heroContent.ctaLabel}
            </Button3D>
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
