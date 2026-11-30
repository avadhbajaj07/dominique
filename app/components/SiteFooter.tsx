import Link from 'next/link';
import Image from 'next/image';
import { footerContent, navItems } from '../data/homepageContent';
import { verifiedLinks } from '../lib/links';
import { ScrapbookButton } from './ScrapbookButton';
import { TornPaperEdge } from './ScrapbookDecor';

const SOCIAL_CONFIG = [
  { key: 'linkedin' as const, label: 'LinkedIn', short: 'in' },
  { key: 'facebook' as const, label: 'Facebook', short: 'f' },
  { key: 'twitter' as const, label: 'Twitter / X', short: '𝕏' },
  { key: 'youtube' as const, label: 'YouTube', short: '▶' },
];

export function SiteFooter() {
  const activeSocials = SOCIAL_CONFIG.filter((item) => verifiedLinks[item.key]);

  return (
    <footer className="site-footer paper-cream">
      <TornPaperEdge variant="02" />

      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <div className="footer-brand-mark-wrap">
              <Image
                src="/images/on-top-of-things.webp"
                alt="On Top of Things"
                width={72}
                height={72}
                className="footer-brand-mark"
              />
            </div>
            <Link className="brand-logo" href="/" style={{ alignItems: 'flex-start' }}>
              <span className="brand-logo__script">
                Dominique Vellutini <span className="brand-logo__heart" aria-hidden="true">♡</span>
              </span>
              <span className="brand-logo__sub" style={{ paddingLeft: 0 }}>
                LIFE COACH
              </span>
            </Link>
            <p className="footer-tagline">{footerContent.tagline}</p>

            <div className="footer-credentials" aria-label="Professional Certifications">
              <Image
                src="/images/ipec-badges.webp"
                alt="iPEC Certified Professional Coach, COR.E Wellbeing Dynamics Specialist, COR.E Transitions Dynamics Specialist, and ELI Master Practitioner"
                width={320}
                height={80}
                className="footer-credential-ipec"
              />
              <Image
                src="/images/france-education-badge.webp"
                alt="République Française Ministère Éducation Nationale"
                width={52}
                height={66}
                className="footer-credential-france"
              />
            </div>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            {verifiedLinks.contact && (
              <ScrapbookButton
                variant="pink"
                icon="calendar"
                size="secondary"
                rotation={-1}
                href={verifiedLinks.contact}
              >
                Book a Session
              </ScrapbookButton>
            )}
          </nav>

          {activeSocials.length > 0 && (
            <div className="footer-social">
              <div className="footer-social-links" aria-label="Social media profiles">
                {activeSocials.map((social) => {
                  const href = verifiedLinks[social.key]!;
                  return (
                    <a
                      key={social.key}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                    >
                      <span aria-hidden="true">{social.short}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="footer-bottom">
          <span>{footerContent.copyright}</span>
          <span>{footerContent.credit}</span>
        </div>
      </div>
    </footer>
  );
}
