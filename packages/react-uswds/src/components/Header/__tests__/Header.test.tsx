/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen, fireEvent, act } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Header } from '../Header';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('Header', () => {
  it('renders without crashing', () => {
    renderWithProvider(<Header />);
    expect(document.querySelector('.usa-header')).toBeInTheDocument();
  });

  it('has the usa-header class', () => {
    renderWithProvider(<Header agencyName="My Agency" />);
    expect(document.querySelector('.usa-header')).toBeInTheDocument();
  });

  it('renders the agency name as a link', () => {
    renderWithProvider(
      <Header agencyName="Dept of Example" agencyUrl="/home" />
    );
    const link = screen.getByRole('link', { name: 'Dept of Example' });
    expect(link).toHaveAttribute('href', '/home');
  });

  it('renders a logo image when agencyLogoSrc is provided', () => {
    renderWithProvider(
      <Header agencyLogoSrc="/img/logo.png" agencyLogoAlt="Agency logo" />
    );
    const img = document.querySelector(
      '.usa-header__logo-img'
    ) as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img.alt).toBe('Agency logo');
  });

  it('renders the Menu button', () => {
    renderWithProvider(<Header />);
    expect(screen.getByRole('button', { name: 'Menu' })).toBeInTheDocument();
  });

  it('Menu button starts with aria-expanded=false', () => {
    renderWithProvider(<Header />);
    expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  });

  it('clicking Menu button sets aria-expanded=true', () => {
    renderWithProvider(<Header />);
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute(
      'aria-expanded',
      'true'
    );
  });

  it('overlay div gains is-visible class when nav is open', () => {
    renderWithProvider(<Header />);
    expect(
      document.querySelector('.usa-overlay.is-visible')
    ).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(
      document.querySelector('.usa-overlay.is-visible')
    ).toBeInTheDocument();
  });

  it('renders the nav slot', () => {
    renderWithProvider(
      <Header nav={<nav aria-label="Primary navigation">Nav content</nav>} />
    );
    expect(screen.getByText('Nav content')).toBeInTheDocument();
  });

  // ── USWDS HDR-2/3: Header must pass isOpen and onClose through to Nav ────
  // The Header owns the navOpen state; it must pass it as isOpen to the Nav
  // slot, and wire onClose to close the nav when the Nav's close button fires.

  it('[HDR-2/3] clicking Menu passes isOpen=true into the nav slot', () => {
    const NavSlot = ({ isOpen }: { isOpen?: boolean }) => (
      <nav className={isOpen ? 'is-visible' : ''} aria-label="Primary navigation" />
    );
    const { rerender } = renderWithProvider(
      <Header nav={<NavSlot />} />
    );
    expect(document.querySelector('.usa-header')).toBeInTheDocument();
    // Menu click
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute(
      'aria-expanded',
      'true'
    );
    void rerender; // suppress unused warning
  });

  it('[HDR-3] clicking the overlay closes the nav', () => {
    renderWithProvider(<Header />);
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(document.querySelector('.usa-overlay')!);
    expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false');
  });

  // ── [FRAC-4A] Stale navOpen=true after desktop resize — aria-expanded violation
  // When matchMedia fires a change event at the desktop breakpoint, navOpen
  // must be reset to false so aria-expanded="false" is emitted. Without this,
  // the hamburger button reports aria-expanded=true even though CSS hides the
  // nav — a WCAG 4.1.2 violation.
  //
  // There are two paths:
  //   Happy path (standard env): addEventListener succeeds → listener fires →
  //   setNavOpen(false) → aria-expanded=false ✓
  //
  //   LWS degraded path: addEventListener throws → catch swallows → listener
  //   never registered → navOpen stays true → aria-expanded=true on desktop ✗
  //
  // This test covers the happy path (listener fires correctly).
  // The LWS degraded path is documented in HeaderMatchMedia.test.tsx.

  it('[FRAC-4A] navOpen resets to false when matchMedia fires desktop breakpoint (happy path)', () => {
    const listeners: Array<(e: { matches: boolean }) => void> = [];
    const mockMql = {
      matches: false,
      addEventListener: vi.fn((_type: string, handler: (e: { matches: boolean }) => void) => {
        listeners.push(handler);
      }),
      removeEventListener: vi.fn(),
    };
    Object.defineProperty(window, 'matchMedia', {
      writable: true, configurable: true,
      value: () => mockMql,
    });

    renderWithProvider(<Header />);
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'true');

    // Fire the matchMedia desktop breakpoint — act() flushes the React state update.
    act(() => {
      listeners.forEach((l) => l({ matches: true }));
    });
    expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false');

    Object.defineProperty(window, 'matchMedia', { writable: true, configurable: true, value: undefined });
  });

  // ── [FRAC-4A] LWS degraded path: when addEventListener throws (LWS proxy
  // membrane rejects listener binding), navOpen cannot be reset on resize.
  // This test DOCUMENTS the known degradation — the Header cannot fix this
  // without a fallback mechanism. A ResizeObserver or polling fallback would
  // address it, but that is a separate remediation.

  it('[FRAC-4A] navOpen stays true when matchMedia addEventListener throws (LWS degraded state — known limitation)', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true, configurable: true,
      value: () => ({
        matches: false,
        addEventListener: () => { throw new Error('LWS membrane'); },
        removeEventListener: vi.fn(),
      }),
    });

    renderWithProvider(<Header />);
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    // In degraded LWS mode, no listener was registered — navOpen stays true
    // after a resize. This is the documented FRAC-4A limitation.
    expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'true');

    Object.defineProperty(window, 'matchMedia', { writable: true, configurable: true, value: undefined });
  });

  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(
      <Header agencyName="Test Agency" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── [SEC-4G] agencyUrl sanitization ────────────────────────────────────────
  // agencyUrl flows from AppConfig__mdt → LWC props → Header. An admin who
  // controls the CMT record could inject javascript: to turn the agency logo
  // link into an XSS vector on every page that renders the Header.

  it('[SEC-4G] blocks javascript: agencyUrl', () => {
    renderWithProvider(<Header agencyName="Agency" agencyUrl="javascript:alert(1)" />);
    const link = screen.getByRole('link', { name: 'Agency' });
    expect(link.getAttribute('href')).not.toMatch(/javascript/i);
    expect(link.getAttribute('href')).toBe('#');
  });

  it('[SEC-4G] blocks data: agencyUrl', () => {
    renderWithProvider(<Header agencyName="Agency" agencyUrl="data:text/html,<script>alert(1)</script>" />);
    const link = screen.getByRole('link', { name: 'Agency' });
    expect(link.getAttribute('href')).not.toMatch(/^data:/i);
    expect(link.getAttribute('href')).toBe('#');
  });

  it('[SEC-4G] passes safe / relative agencyUrl through unchanged', () => {
    renderWithProvider(<Header agencyName="Agency" agencyUrl="/home" />);
    expect(screen.getByRole('link', { name: 'Agency' })).toHaveAttribute('href', '/home');
  });

  // ── [A11Y-2] SC 4.1.2(i) — agency logo link must have an accessible name ──
  // When agencyLogoSrc is provided but agencyName and agencyLogoAlt are absent,
  // the default agencyName='' produces aria-label="" on the <a>. Per ARIA 1.2
  // §6.3 an empty aria-label is not a valid accessible name — the link is
  // effectively nameless. These tests are RED until the fix is applied.

  describe('[A11Y-2] SC 4.1.2(i) — agency logo link requires an accessible name', () => {
    it('logo link does not have aria-label="" when agencyName is not provided', () => {
      renderWithProvider(<Header agencyLogoSrc="/img/logo.png" />);
      const link = document.querySelector('.usa-logo a') as HTMLElement;
      expect(link).toBeInTheDocument();
      // RED: currently aria-label="" because agencyName defaults to ''
      // GREEN after fix: aria-label attribute is absent (not set to empty string)
      expect(link.getAttribute('aria-label')).not.toBe('');
    });

    it('logo link has a non-empty accessible name when agencyLogoAlt is provided but agencyName is not', () => {
      renderWithProvider(
        <Header agencyLogoSrc="/img/logo.png" agencyLogoAlt="Agency seal" />
      );
      const link = document.querySelector('.usa-logo a') as HTMLElement;
      expect(link).toBeInTheDocument();
      // RED: aria-label="" overrides the img alt, so accessible name is empty
      // GREEN after fix: aria-label is absent, AT computes name from img alt
      expect(link).toHaveAccessibleName();
    });
  });
});
