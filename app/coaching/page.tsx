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
import { FaqAccordion } from '../components/FaqAccordion';
import {
  coachingHeroContent,
  coachingOwnTwentiesContent,
  coachingTriedAllContent,
  coachingCueContent,
  coachingDifferenceContent,
  coachingStepsContent,
  coachingCoreContent,
  coachingTrustContent,
  coachingParentsContent,
  coachingTestimonialContent,
  coachingFaqContent,
  coachingCtaContent,
} from '../data/coachingContent';

export const metadata: Metadata = {
  title: 'Coaching — Dominique Vellutini',
  description:
    'Life coaching for ambitious 20-somethings. Find direction, feel more confident, and design the decade of your dreams with customised, 1:1 coaching.',
};

export default function CoachingPage() {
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
                1:1 Life Coaching
              </PaperLabel>
              <h1 className="about-h1">
                {coachingHeroContent.heading}
                <HeartDoodle size="md" rotation={8} />
              </h1>
              <p className="about-lead">{coachingHeroContent.subheading}</p>
              <div className="about-cta-row">
                <ScrapbookButton
                  variant="painted"
                  icon="chat"
                  size="primary"
                  rotation={-1.5}
                  href={coachingHeroContent.ctaHref}
                >
                  {coachingHeroContent.ctaLabel}
                </ScrapbookButton>
              </div>
            </div>

            <div className="about-hero__photo">
              <Image
                src="/images/about-portrait.webp"
                alt="Dominique Vellutini smiling warmly"
                width={500}
                height={550}
                priority
                className="about-float-img"
              />
            </div>
          </div>

          {/* Own Your Twenties + You've tried ALL the things... */}
          <div className="container about-two-col about-two-col--padded">
            <div className="scrapbook-clean-card">
              <MaskingTape rotation={-2} />
              <h2 className="about-h2">{coachingOwnTwentiesContent.heading}</h2>
              <p className="about-body">{coachingOwnTwentiesContent.body}</p>
            </div>

            <div className="scrapbook-clean-card scrapbook-clean-card--tilt">
              <MaskingTape rotation={2} />
              <h2 className="about-h2">{coachingTriedAllContent.heading}</h2>
              <p className="about-body">{coachingTriedAllContent.body}</p>
            </div>
          </div>
        </section>

        {/* ── SECTION 2: LAVENDER ─────────────────────────────────────────── */}
        <section className="about-section about-section--lavender paper-lavender">
          <TornPaperEdge variant="01" />

          {/* THAT'S MY CUE + Bookshelf photo */}
          <div className="container about-journey-layout">
            <div className="about-journey__photo">
              <Image
                src="/images/dominique-coaching-bookshelf.webp"
                alt="Dominique Vellutini in her coaching studio"
                width={480}
                height={600}
                className="about-float-img about-float-img--tilt"
              />
            </div>

            <div className="about-journey__copy">
              <div className="scrapbook-clean-card">
                <MaskingTape rotation={1.5} />
                <PaperLabel variant="pink" size="sm" rotation={-1.5}>
                  {coachingCueContent.kicker}
                </PaperLabel>
                <h2 className="about-h2">{coachingCueContent.heading}</h2>
                <p className="about-body">{coachingCueContent.intro}</p>
                <p className="coaching-list-heading">{coachingCueContent.listHeading}</p>
                <ul className="scrapbook-checklist">
                  {coachingCueContent.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <div className="about-divider" />

                <h3 className="about-h3">{coachingDifferenceContent.heading}</h3>
                <p className="about-body">{coachingDifferenceContent.body}</p>
              </div>
            </div>
          </div>

          {/* 3 Steps + THE REAL FLEX */}
          <div className="container coaching-steps-wrapper">
            <div className="coaching-steps-grid">
              {coachingStepsContent.steps.map((step, idx) => (
                <article
                  key={step.title}
                  className="about-tip-card"
                  style={{ '--tip-rot': `${idx % 2 === 0 ? -1.2 : 1.2}deg` } as React.CSSProperties}
                >
                  <MaskingTape rotation={idx % 2 === 0 ? -2 : 2} />
                  <PaperLabel
                    variant={idx === 0 ? 'yellow' : idx === 1 ? 'pink' : 'lavender'}
                    size="sm"
                    rotation={-1}
                  >
                    {step.kicker}
                  </PaperLabel>
                  <h3 className="about-tip-card__title">{step.title}</h3>
                  <p className="about-tip-card__desc">{step.description}</p>
                </article>
              ))}
            </div>

            <div className="coaching-flex-note">
              <div className="scrapbook-clean-card scrapbook-clean-card--center">
                <MaskingTape rotation={-1.5} />
                <PaperLabel variant="yellow" size="sm" rotation={-1}>
                  {coachingStepsContent.realFlex.kicker}
                </PaperLabel>
                <p className="about-accent about-accent--dark">{coachingStepsContent.realFlex.body}</p>
              </div>
            </div>
          </div>

          {/* Core of Coaching (ELI) + Trust Me When I Say */}
          <div className="container about-two-col about-two-col--padded">
            <div className="scrapbook-clean-card">
              <MaskingTape rotation={-1.8} />
              <h2 className="about-h2">{coachingCoreContent.heading}</h2>
              <p className="about-accent">{coachingCoreContent.subheading}</p>
              {coachingCoreContent.paragraphs.map((p) => (
                <p key={p} className="about-body">{p}</p>
              ))}
            </div>

            <div className="scrapbook-clean-card scrapbook-clean-card--tilt">
              <MaskingTape rotation={2} />
              <PaperLabel variant="lavender" size="sm" rotation={-1.2}>
                {coachingTrustContent.kicker}
              </PaperLabel>
              <h2 className="about-h2">{coachingTrustContent.heading}</h2>
              <p className="about-body">{coachingTrustContent.body}</p>
            </div>
          </div>
        </section>

        {/* ── SECTION 3: CREAM ────────────────────────────────────────────── */}
        <section className="about-section about-section--cream paper-cream">
          <TornPaperEdge variant="02" />

          {/* For the Parents in the Room */}
          <div className="container coaching-parents-wrapper">
            <div className="scrapbook-invitation-card">
              <MaskingTape rotation={-2} />
              <PaperLabel variant="blue" size="sm" rotation={-1.5}>
                {coachingParentsContent.kicker}
              </PaperLabel>
              <h2 className="about-h2">{coachingParentsContent.heading}</h2>
              {coachingParentsContent.paragraphs.map((p) => (
                <p key={p} className="about-body">{p}</p>
              ))}
              <div className="about-cta-row">
                <ScrapbookButton
                  variant="painted"
                  icon="calendar"
                  size="primary"
                  rotation={-1.2}
                  href={coachingParentsContent.ctaHref}
                >
                  {coachingParentsContent.ctaLabel}
                </ScrapbookButton>
              </div>
            </div>
          </div>

          {/* Client Love Testimonial */}
          <div className="container coaching-testimonial-wrapper">
            <div className="inner-heading-center">
              <PaperLabel variant="pink" size="md" rotation={-1.5}>
                {coachingTestimonialContent.kicker}
              </PaperLabel>
            </div>

            <div className="inner-testimonial-wrap">
              <TestimonialPaper
                author={coachingTestimonialContent.author}
                labelVariant="lavender"
                headline={coachingTestimonialContent.headline}
                quote={coachingTestimonialContent.quote}
                rotation={-1}
                tapeRotation={1.5}
                isActive
              />
            </div>
          </div>

          {/* FAQs Accordion */}
          <div className="container inner-faq-container coaching-faq-wrapper">
            <div className="inner-heading-center">
              <PaperLabel variant="yellow" size="md" rotation={-1.2}>
                {coachingFaqContent.kicker}
              </PaperLabel>
              <h2 className="about-h2">{coachingFaqContent.heading}</h2>
            </div>

            <FaqAccordion items={coachingFaqContent.items} />
          </div>

          {/* Final CTA */}
          <div className="container about-final-cta-wrap">
            <div className="scrapbook-invitation-card">
              <MaskingTape rotation={-1.5} />
              <p className="coaching-cta-kicker">{coachingCtaContent.kicker}</p>
              <h2 className="about-h2 about-h2--center">{coachingCtaContent.heading}</h2>
              <p className="about-accent about-accent--center">{coachingCtaContent.subheading}</p>
              <p className="about-body about-body--center">{coachingCtaContent.body}</p>
              <div className="about-final-cta-btn">
                <ScrapbookButton
                  variant="painted"
                  icon="calendar"
                  size="primary"
                  rotation={-1.5}
                  href={coachingCtaContent.ctaHref}
                >
                  {coachingCtaContent.ctaLabel}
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
