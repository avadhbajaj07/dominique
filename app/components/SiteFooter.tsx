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
            <a className="brand-logo" href="#home" style={{ alignItems: 'flex-start' }}>
              <span className="brand-logo__script">
                Dominique Vellutini <span className="brand-logo__heart" aria-hidden="true">♡</span>
              </span>
              <span className="brand-logo__sub" style={{ paddingLeft: 0 }}>
                LIFE COACH
              </span>
            </a>
            <p className="footer-tagline">{footerContent.tagline}</p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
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
