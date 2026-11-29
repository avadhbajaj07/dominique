import type { ReactNode } from 'react';
import { isExternalHref } from '../lib/links';

interface CTAButtonProps {
  href: string;
  children: ReactNode;
  framed?: boolean;
  className?: string;
}

export function CTAButton({
  href,
  children,
  framed = false,
  className = '',
}: CTAButtonProps) {
  const external = isExternalHref(href);

  return (
    <a
      href={href}
      className={`cta-btn ${framed ? 'cta-btn--framed' : ''} ${className}`.trim()}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      <span>{children}</span>
      <span className="cta-btn__arrow" aria-hidden="true">
        <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
          <path
            d="M1 7H16M11 1.5L16.5 7L11 12.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </a>
  );
}
