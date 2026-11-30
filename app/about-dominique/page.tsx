import type { Metadata } from 'next';
import React from 'react';
import Image from 'next/image';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { PaperLabel } from '../components/PaperLabel';
import { HeartDoodle } from '../components/HeartDoodle';
import { ScrapbookButton } from '../components/ScrapbookButton';
import { TornPaperEdge } from '../components/ScrapbookDecor';
import { MaskingTape } from '../components/MaskingTape';
import {
  aboutHeroContent,
  aboutIntroContent,
  aboutEnergyContent,
  aboutJourneyContent,
  aboutBeautyContent,
  aboutMissionContent,
  aboutFavouritesContent,
  aboutTipsContent,
  aboutCtaContent,
} from '../data/aboutContent';

export const metadata: Metadata = {
  title: 'About Dominique — Dominique Vellutini',
  description:
    'Certified life coach and seasoned French tutor helping twentysomethings and learners worldwide live with clarity, confidence, and joy.',
};

export default function AboutDominiquePage() {
  return (
    <div className="site-shell">
      <SiteHeader />

      <main id="main-content">
        {/* ── SECTION 1: PINK ─────────────────────────────────────────────── */}
        <section className="about-section about-section--pink paper-pink">
          {/* Hero */}
          <div className="container about-hero">
            <div className="about-hero__copy">
              <PaperLabel variant="yellow" size="md" rotation={-1.5}>
                About Dominique
              </PaperLabel>
              <h1 className="about-h1">
                {aboutHeroContent.heading}
                <HeartDoodle size="md" rotation={8} />
              </h1>
              <p className="about-lead">{aboutHeroContent.subheading}</p>
            </div>

            <div className="about-hero__photo">
              <Image
                src="/images/dominique-beach.webp"
                alt="Dominique on the beach with her dog Ebène"
                width={520}
                height={560}
                priority
                className="about-float-img"
              />
            </div>
          </div>

          {/* Oh hey Dominique + Energy */}
          <div className="container about-two-col about-two-col--padded">
            <div className="scrapbook-clean-card">
              <MaskingTape rotation={-1.5} />
              <h2 className="about-h2">{aboutIntroContent.heading}</h2>
              <p className="about-accent">{aboutIntroContent.subheading}</p>
              <p className="about-body">{aboutIntroContent.body}</p>
            </div>

            <div className="scrapbook-clean-card scrapbook-clean-card--tilt">
              <MaskingTape rotation={1.8} />
              <h2 className="about-h2">{aboutEnergyContent.heading}</h2>
              <p className="about-body">{aboutEnergyContent.body}</p>
            </div>
          </div>
        </section>

        {/* ── SECTION 2: LAVENDER ─────────────────────────────────────────── */}
        <section className="about-section about-section--lavender paper-lavender">
          <TornPaperEdge variant="01" />

          <div className="container about-journey-layout">
            <div className="about-journey__photo">
              <Image
                src="/images/dominique-travel.webp"
                alt="Dominique travelling at a marina"
                width={460}
                height={580}
                className="about-float-img about-float-img--tilt"
              />
            </div>

            <div className="about-journey__copy">
              <div className="scrapbook-clean-card">
                <MaskingTape rotation={-2} />
                <h2 className="about-h2">{aboutJourneyContent.heading}</h2>
                <p className="about-accent">{aboutJourneyContent.subheading}</p>
                {aboutJourneyContent.paragraphs.map((p) => (
                  <p key={p} className="about-body">{p}</p>
                ))}

                <div className="about-divider" />

                <h3 className="about-h3">{aboutBeautyContent.heading}</h3>
                {aboutBeautyContent.paragraphs.map((p) => (
                  <p key={p} className="about-body">{p}</p>
                ))}
              </div>

              <div className="scrapbook-clean-card scrapbook-clean-card--tilt">
                <MaskingTape rotation={1.5} />
                <PaperLabel variant="pink" size="sm" rotation={-1.5}>
                  {aboutMissionContent.kicker}
                </PaperLabel>
                <h3 className="about-h3">{aboutMissionContent.heading}</h3>
                <p className="about-body">{aboutMissionContent.body}</p>

                <div className="about-cta-row">
                  <ScrapbookButton
                    variant="painted"
                    icon="rocket"
                    size="primary"
                    rotation={-1}
                    href={aboutMissionContent.ctaHref}
                  >
                    {aboutMissionContent.ctaLabel}
                  </ScrapbookButton>
                </div>
              </div>

              <div className="scrapbook-clean-card">
                <MaskingTape rotation={-1.2} />
                <PaperLabel variant="blue" size="sm" rotation={1.2}>
                  {aboutFavouritesContent.kicker}
                </PaperLabel>
                <h3 className="about-h3">{aboutFavouritesContent.heading}</h3>
                <p className="about-body">{aboutFavouritesContent.body}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 3: CREAM ────────────────────────────────────────────── */}
        <section className="about-section about-section--cream paper-cream">
          <TornPaperEdge variant="02" />

          <div className="container">
            <div className="about-tips-heading">
              <h2 className="about-h2">{aboutTipsContent.heading}</h2>
              <p className="about-accent">{aboutTipsContent.subheading}</p>
            </div>

            <div className="about-tips-grid">
              {aboutTipsContent.tips.map((tip, idx) => (
                <article key={tip.title} className="about-tip-card">
                  <MaskingTape rotation={idx % 2 === 0 ? -2 : 2} />
                  <h3 className="about-tip-card__title">{tip.title}</h3>
                  <p className="about-tip-card__desc">{tip.description}</p>
                </article>
              ))}
            </div>

            <p className="about-tips-closing">{aboutTipsContent.closingNote}</p>

            {/* Final CTA — spacious card directly on cream */}
            <div className="about-final-cta-wrap">
              <div className="scrapbook-invitation-card">
                <MaskingTape rotation={-1.5} />
                <h2 className="about-h2 about-h2--center">{aboutCtaContent.heading}</h2>
                {aboutCtaContent.paragraphs.map((p) => (
                  <p key={p} className="about-body about-body--center">{p}</p>
                ))}
                <div className="about-final-cta-btn">
                  <ScrapbookButton
                    variant="painted"
                    icon="calendar"
                    size="primary"
                    rotation={-1.5}
                    href={aboutCtaContent.ctaHref}
                  >
                    {aboutCtaContent.ctaLabel}
                  </ScrapbookButton>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
