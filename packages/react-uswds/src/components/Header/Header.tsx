/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { useState, useEffect, isValidElement, cloneElement, type ReactNode } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

// USWDS $theme-header-min-width maps to the "desktop" token = 1024px.
// When the viewport crosses this breakpoint, the mobile nav overlay is hidden
// by CSS — we must also reset navOpen so aria-expanded and the overlay div
// do not remain stale on a component kept alive across a resize.
const DESKTOP_BREAKPOINT = '(min-width: 1024px)';

export interface HeaderProps {
  agencyName?: string;
  agencyLogoSrc?: string;
  agencyLogoAlt?: string;
  agencyUrl?: string;
  /** Rendered into the nav slot area. */
  nav?: ReactNode;
}

export function Header({
  agencyName = '',
  agencyLogoSrc = '',
  agencyLogoAlt = '',
  agencyUrl = '/',
  nav,
}: HeaderProps) {
  const [navOpen, setNavOpen] = useState(false);

  // window.matchMedia is intentional — viewport breakpoint query, not DOM
  // access. Listener is cleaned up on unmount.
  // LWS note: MediaQueryList returned by matchMedia may be a proxy; wrapping
  // addEventListener in try/catch prevents silent failure under LWS membranes.
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    let mql: MediaQueryList;
    try {
      mql = window.matchMedia(DESKTOP_BREAKPOINT);
    } catch {
      return;
    }
    function handleChange(e: MediaQueryListEvent) {
      if (e.matches) setNavOpen(false);
    }
    try {
      mql.addEventListener('change', handleChange);
    } catch {
      // LWS proxy membrane prevented listener registration — nav will not
      // auto-close on desktop resize, but the page remains functional.
      return;
    }
    return () => {
      try {
        mql.removeEventListener('change', handleChange);
      } catch {
        // ignore cleanup errors
      }
    };
  }, []);

  const overlayClass = navOpen ? 'usa-overlay is-visible' : 'usa-overlay';
  // Derive a non-empty accessible name for the logo link. Prefer agencyName;
  // fall back to agencyLogoAlt when the logo has no text companion. If both are
  // absent, omit aria-label entirely so AT does not announce an empty string.
  const logoLinkLabel = agencyName || agencyLogoAlt || undefined;

  return (
    <>
      <div className={overlayClass} onClick={() => setNavOpen(false)} />
      <header className="usa-header usa-header--basic">
        <div className="usa-nav-container">
          <div className="usa-navbar">
            <div className="usa-logo">
              <em className="usa-logo__text">
                <a href={sanitizeHref(agencyUrl)} title={agencyName || undefined} aria-label={logoLinkLabel}>
                  {agencyLogoSrc ? (
                    <img
                      className="usa-header__logo-img"
                      src={agencyLogoSrc}
                      alt={agencyLogoAlt}
                    />
                  ) : (
                    agencyName
                  )}
                </a>
              </em>
            </div>
            <button
              type="button"
              className="usa-menu-btn"
              aria-expanded={String(navOpen) as 'true' | 'false'}
              aria-controls="usa-nav"
              onClick={() => setNavOpen(true)}
            >
              Menu
            </button>
          </div>
          {isValidElement(nav)
            ? cloneElement(nav as React.ReactElement<{ isOpen?: boolean; onClose?: () => void }>, {
                isOpen: navOpen,
                onClose: () => setNavOpen(false),
              })
            : nav}
        </div>
      </header>
    </>
  );
}
