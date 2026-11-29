import Image, { getImageProps } from 'next/image';
import { heroContent } from '../data/homepageContent';
import { CTAButton } from './CTAButton';
import { YellowRays } from './ScrapbookDecor';

export function HeroSection() {
  const commonAlt =
    'Dominique Vellutini smiling while working on her laptop surrounded by soft pink pillows and cosmos flowers';

  const {
    props: { srcSet: mobileSrcSet },
  } = getImageProps({
    alt: commonAlt,
    width: 1086,
    height: 1448,
    quality: 86,
    priority: true,
    sizes: '100vw',
    src: '/images/hero-mobile.webp',
  });

  const { props: desktopProps } = getImageProps({
    alt: commonAlt,
    width: 1920,
    height: 1080,
    quality: 88,
    priority: true,
    sizes: '100vw',
    src: '/images/hero-desktop.webp',
  });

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

      <div className="hero-media-frame">
        <picture className="hero-picture">
          <source media="(max-width: 768px)" srcSet={mobileSrcSet} />
          <img
            {...desktopProps}
            alt={commonAlt}
            className="hero-picture__img"
          />
        </picture>
      </div>
    </section>
  );
}
