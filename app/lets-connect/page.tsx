import type { Metadata } from 'next';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { PaperLabel } from '../components/PaperLabel';
import { HeartDoodle } from '../components/HeartDoodle';
import { ScrapbookButton } from '../components/ScrapbookButton';
import { TornPaperEdge } from '../components/ScrapbookDecor';
import { MaskingTape } from '../components/MaskingTape';
import { StickyNote } from '../components/StickyNote';
import { ConnectForm } from '../components/ConnectForm';
import { connectHeroContent, connectDirectContent } from '../data/connectContent';
import { verifiedLinks } from '../lib/links';

export const metadata: Metadata = {
  title: 'Let’s Connect — Dominique Vellutini',
  description:
    'Book a free 30-minute consultation call or send Dominique a message about 1:1 life coaching or French tutoring.',
};

export default function LetsConnectPage() {
  return (
    <div className="site-shell">
      <SiteHeader />

      <main id="main-content">
        {/* 1. Hero — paper-pink */}
        <section className="inner-hero paper-pink">
          <div className="container inner-centered">
            <PaperLabel variant="yellow" size="md" rotation={-1.5}>
              Let’s Connect
            </PaperLabel>
            <h1 className="inner-hero__title inner-hero__title--center">
              {connectHeroContent.heading}
              <HeartDoodle size="md" rotation={8} />
            </h1>
            {connectHeroContent.paragraphs.map((p) => (
              <p key={p} className="inner-hero__subtitle inner-hero__subtitle--center">
                {p}
              </p>
            ))}
            <div className="inner-hero__actions inner-hero__actions--center">
              <ScrapbookButton
                variant="painted"
                icon="calendar"
                size="primary"
                rotation={-1.2}
                href={connectHeroContent.ctaHref}
              >
                {connectHeroContent.ctaLabel}
              </ScrapbookButton>
            </div>
          </div>
        </section>

        {/* 2. Form + Direct Email / Social — paper-cream */}
        <section className="inner-section paper-cream">
          <TornPaperEdge variant="01" />
          <div className="container connect-layout">
            <div className="connect-layout__form">
              <ConnectForm />
            </div>

            <aside className="connect-layout__sidebar">
              <div className="scrapbook-paper-card">
                <MaskingTape rotation={2} />
                <h2 className="inner-section__title">{connectDirectContent.heading}</h2>
                <p className="inner-section__body">{connectDirectContent.intro}</p>
                <p className="connect-reach-label">{connectDirectContent.reachLabel}</p>
                <a
                  href={`mailto:${connectDirectContent.email}`}
                  className="connect-email-link"
                >
                  {connectDirectContent.email}
                </a>

                <div className="connect-social-block">
                  <h3 className="connect-social-heading">
                    {connectDirectContent.socialHeading}
                  </h3>
                  {verifiedLinks.linkedin ? (
                    <ScrapbookButton
                      variant="blue"
                      icon="linkedin"
                      size="secondary"
                      rotation={-1}
                      href={verifiedLinks.linkedin}
                    >
                      LinkedIn
                    </ScrapbookButton>
                  ) : (
                    <p className="connect-social-note">
                      Reach out anytime via email or the form!
                    </p>
                  )}
                </div>
              </div>

              <div className="connect-sticky-wrap">
                <StickyNote rotation={-4}>
                  <p className="connect-sticky-text">
                    Zero pressure, just a warm 30-minute chat!
                  </p>
                </StickyNote>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
