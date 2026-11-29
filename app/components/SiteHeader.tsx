'use client';

import { useEffect, useState } from 'react';
import { navItems } from '../data/homepageContent';

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header id="home" className="site-header">
      <div className="container header-inner">
        <a className="brand-logo" href="#home" aria-label="Dominique Vellutini, Life Coach — Home">
          <span className="brand-logo__script">
            Dominique Vellutini <span className="brand-logo__heart" aria-hidden="true">♡</span>
          </span>
          <span className="brand-logo__sub">LIFE COACH</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              data-active={idx === 0 ? 'true' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className="mobile-nav-drawer"
        data-open={menuOpen ? 'true' : 'false'}
        aria-label="Mobile navigation"
      >
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
