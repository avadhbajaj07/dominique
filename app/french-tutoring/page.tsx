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
import { TestimonialPaper } from '../components/TestimonialPaper';
import {
  frenchHeroContent,
  frenchGoalsContent,
  frenchNotQuiteContent,
  frenchTryInsteadContent,
  frenchBioContent,
  frenchTestimonialContent,
  frenchHowItWorksContent,
  frenchMaisOuiContent,
  frenchCtaContent,
} from '../data/frenchContent';

export const metadata: Metadata = {
  title: 'French Tutoring — Dominique Vellutini',
  description:
    'French tutoring that gets you speaking confidently & consistently. Hands-on, 1:1 support for all ages and language levels.',
};

export default function FrenchTutoringPage() {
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
                French Tutoring
              </PaperLabel>
              <h1 className="about-h1">
                {frenchHeroContent.heading}
                <HeartDoodle size="md" rotation={8} />
              </h1>
              <p className="about-lead">{frenchHeroContent.subheading}</p>
              <div className="about-cta-row">
                <ScrapbookButton
                  variant="painted"
                  icon="eiffel"
                  size="primary"
                  rotation={-1.5}
                  href={frenchHeroContent.ctaHref}
                >
                  {frenchHeroContent.ctaLabel}
                </ScrapbookButton>
              </div>
            </div>

            <div className="about-hero__photo">
              <div className="french-decor-stage">
                <Image
                  src="/decorations/eiffel-tower.webp"
                  alt="Hand-painted Eiffel Tower illustration"
                  width={320}
                  height={450}
                  priority
                  className="french-decor-eiffel"
                />
                <Image
                  src="/decorations/french-flag.webp"
                  alt=""
                  width={110}
                  height={78}
                  aria-hidden="true"
                  className="french-decor-flag"
                />
              </div>
            </div>
          </div>

          {/* Why learn French? + NOT QUITE THERE YET? */}
          <div className="container about-two-col about-two-col--padded">
            <div className="scrapbook-clean-card">
              <MaskingTape rotation={-2} />
              <h2 className="about-h2">{frenchGoalsContent.heading}</h2>
              <p className="about-accent">{frenchGoalsContent.subheading}</p>
              <ul className="scrapbook-bullets">
                {frenchGoalsContent.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="scrapbook-clean-card scrapbook-clean-card--tilt">
              <MaskingTape rotation={2} />
              <PaperLabel variant="pink" size="sm" rotation={-1.2}>
                {frenchNotQuiteContent.kicker}
              </PaperLabel>
              <h2 className="about-h2">{frenchNotQuiteContent.heading}</h2>
              {frenchNotQuiteContent.paragraphs.map((p) => (
                <p key={p} className="about-body">{p}</p>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 2: LAVENDER ─────────────────────────────────────────── */}
        <section className="about-section about-section--lavender paper-lavender">
          <TornPaperEdge variant="01" />

          {/* Become fluent in French (What you'll get + Fun) */}
          <div className="container">
            <div className="about-tips-heading">
              <PaperLabel variant="yellow" size="md" rotation={-1.5}>
                {frenchTryInsteadContent.kicker}
              </PaperLabel>
              <h2 className="about-h2">{frenchTryInsteadContent.heading}</h2>
              <p className="about-lead about-lead--center">{frenchTryInsteadContent.intro}</p>
            </div>

            <div className="about-two-col">
              <div className="scrapbook-clean-card">
                <MaskingTape rotation={-1.5} />
                <h3 className="about-h3">{frenchTryInsteadContent.whatYoullGetHeading}</h3>
                <ul className="scrapbook-bullets">
                  {frenchTryInsteadContent.whatYoullGet.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="scrapbook-clean-card scrapbook-clean-card--tilt">
                <MaskingTape rotation={2} />
                <h3 className="about-h3">{frenchTryInsteadContent.funHeading}</h3>
                <ul className="scrapbook-bullets">
                  {frenchTryInsteadContent.funBullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Bonjour! I'm Dominique + Story photo */}
          <div className="container about-journey-layout about-two-col--padded">
            <div className="about-journey__photo">
              <Image
                src="/images/story-table-collage.webp"
                alt="Dominique Vellutini teaching and mentoring"
                width={480}
                height={550}
                className="about-float-img about-float-img--tilt"
              />
            </div>

            <div className="about-journey__copy">
              <div className="scrapbook-clean-card">
                <MaskingTape rotation={2} />
                <h2 className="about-h2">{frenchBioContent.heading}</h2>
                {frenchBioContent.paragraphs.map((p) => (
                  <p key={p} className="about-body">{p}</p>
                ))}
              </div>
            </div>
          </div>

          {/* How it works + Real-world practice */}
          <div className="container about-two-col about-two-col--padded">
            <div className="scrapbook-clean-card">
              <MaskingTape rotation={-2} />
              <h2 className="about-h2">{frenchHowItWorksContent.heading}</h2>
              <ul className="scrapbook-checklist">
                {frenchHowItWorksContent.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </div>

            <div className="scrapbook-clean-card scrapbook-clean-card--tilt">
              <MaskingTape rotation={2} />
              <PaperLabel variant="lavender" size="sm" rotation={-1}>
                {frenchHowItWorksContent.betweenSessions.kicker}
              </PaperLabel>
              <h2 className="about-h2">{frenchHowItWorksContent.betweenSessions.heading}</h2>
              <p className="about-body">{frenchHowItWorksContent.betweenSessions.body}</p>
            </div>
          </div>
        </section>

        {/* ── SECTION 3: CREAM ────────────────────────────────────────────── */}
        <section className="about-section about-section--cream paper-cream">
          <TornPaperEdge variant="02" />

          {/* Mais, Oui! */}
          <div className="container coaching-parents-wrapper">
            <div className="scrapbook-invitation-card">
              <MaskingTape rotation={-1.5} />
              <h2 className="about-h2 about-h2--center">{frenchMaisOuiContent.heading}</h2>
              <ul className="scrapbook-checklist" style={{ marginTop: '16px' }}>
                {frenchMaisOuiContent.checks.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Client Love Testimonial */}
          <div className="container coaching-testimonial-wrapper">
            <div className="inner-heading-center">
              <PaperLabel variant="pink" size="md" rotation={-1.5}>
                {frenchTestimonialContent.kicker}
              </PaperLabel>
            </div>

            <div className="inner-testimonial-wrap">
              <TestimonialPaper
                author={frenchTestimonialContent.author}
                labelVariant="blue"
                headline={frenchTestimonialContent.headline}
                quote={frenchTestimonialContent.quote}
                rotation={1}
                tapeRotation={-1.5}
                isActive
              />
            </div>
          </div>

          {/* Final CTA */}
          <div className="container about-final-cta-wrap">
            <div className="scrapbook-invitation-card">
              <MaskingTape rotation={-1.5} />
              <p className="coaching-cta-kicker">{frenchCtaContent.kicker}</p>
              <h2 className="about-h2 about-h2--center">{frenchCtaContent.heading}</h2>
              <p className="about-body about-body--center">{frenchCtaContent.body}</p>
              <div className="about-final-cta-btn">
                <ScrapbookButton
                  variant="painted"
                  icon="calendar"
                  size="primary"
                  rotation={-1.5}
                  href={frenchCtaContent.ctaHref}
                >
                  {frenchCtaContent.ctaLabel}
                </ScrapbookButton>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
