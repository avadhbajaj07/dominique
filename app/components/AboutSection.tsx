import Image from 'next/image';
import { aboutContent } from '../data/homepageContent';
import { verifiedLinks } from '../lib/links';
import { HandwrittenUnderline } from './HandwrittenUnderline';
import { PaperLabel } from './PaperLabel';
import { RevealBlock } from './RevealSection';
import { ScrapbookButton } from './ScrapbookButton';
import { HandDrawnGlobe, TornPaperEdge } from './ScrapbookDecor';

export function AboutSection() {
  const aboutHref = verifiedLinks.about ?? '#contact';

  return (
    <section
      id="about"
      className="paper-section paper-mint"
      aria-labelledby="about-heading"
    >
      <TornPaperEdge variant="01" />

      <div className="container">
        <RevealBlock className="split-grid">
          <div className="about-portrait-wrap" data-parallax="collage">
            <Image
              src="/images/about-staircase.webp"
              alt="Dominique Vellutini laughing on a bright wooden staircase, framed by yellow lilies, eucalyptus, and torn paper edges"
              width={738}
              height={1100}
              sizes="(max-width: 768px) 92vw, 45vw"
              className="collage-img"
            />
            <div className="about-tag">
              <PaperLabel variant="yellow" size="md" rotation={-2}>
                Bonjour! ♡
              </PaperLabel>
            </div>
          </div>

          <div>
            <h2 id="about-heading" className="stacked-heading">
              <span className="stacked-heading__line">Welcome,</span>
              <span className="stacked-heading__line">
                I’m{' '}
                <HandwrittenUnderline className="handwritten-accent handwritten-accent--xl">
                  Dominique.
                </HandwrittenUnderline>
              </span>
            </h2>
            <p className="about-subhead">{aboutContent.subheading}</p>

            {aboutContent.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}

            <div className="about-footer-row">
              <ScrapbookButton
                variant="tape"
                icon="daisy"
                rotation={-1.8}
                href={aboutHref}
              >
                {aboutContent.ctaLabel}
              </ScrapbookButton>

              <div className="travel-doodle" aria-hidden="true" data-parallax="plane">
                <Image
                  src="/decorations/airplane-loop.webp"
                  alt=""
                  width={680}
                  height={223}
                  className="travel-doodle__plane"
                />
                <HandDrawnGlobe className="travel-doodle__globe" />
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
