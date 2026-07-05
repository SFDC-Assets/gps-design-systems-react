/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Identifier } from '../Identifier';
import type { IdentifierLink } from '../Identifier';

const LINKS: IdentifierLink[] = [
  { label: 'About', href: '/about' },
  { label: 'Accessibility', href: '/accessibility' },
];

describe('Identifier', () => {
  it('renders without crashing', () => {
    render(<Identifier />);
    expect(document.querySelector('.usa-identifier')).toBeInTheDocument();
  });

  it('has the usa-identifier class', () => {
    render(<Identifier />);
    expect(document.querySelector('.usa-identifier')).toBeInTheDocument();
  });

  it('renders domain text', () => {
    render(<Identifier domain="agency.gov" />);
    expect(screen.getByText('agency.gov')).toBeInTheDocument();
  });

  it('renders parent agency name', () => {
    render(
      <Identifier
        parentAgencyName="Department of Example"
        parentAgencyUrl="/agency"
      />
    );
    expect(screen.getByText('Department of Example')).toBeInTheDocument();
  });

  it('renders required links', () => {
    render(<Identifier requiredLinks={LINKS} />);
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Accessibility')).toBeInTheDocument();
    expect(screen.getByText('About').closest('a')).toHaveAttribute(
      'href',
      '/about'
    );
  });

  it('renders the USA.gov section by default (showUsagov=true)', () => {
    render(<Identifier />);
    expect(screen.getByText('Visit USA.gov')).toBeInTheDocument();
  });

  it('hides the USA.gov section when showUsagov=false', () => {
    render(<Identifier showUsagov={false} />);
    expect(screen.queryByText('Visit USA.gov')).not.toBeInTheDocument();
  });

  it('renders agency logo image when parentAgencyLogoSrc is provided', () => {
    render(
      <Identifier
        parentAgencyLogoSrc="/img/agency-logo.png"
        parentAgencyName="Agency"
      />
    );
    const img = document.querySelector(
      '.usa-identifier__logo-img'
    ) as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img.alt).toBe('Agency logo');
  });

  it('does not render logo when parentAgencyLogoSrc is omitted', () => {
    render(<Identifier />);
    expect(
      document.querySelector('.usa-identifier__logos')
    ).not.toBeInTheDocument();
  });

  it('uses custom usagovLinkLabel', () => {
    render(<Identifier usagovLinkLabel="Go to USA.gov" />);
    expect(screen.getByText('Go to USA.gov')).toBeInTheDocument();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <Identifier domain="agency.gov" parentAgencyName="Agency Name" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('custom mastheadAriaLabel overrides the masthead section aria-label', () => {
    render(<Identifier mastheadAriaLabel="Custom masthead" />);
    const section = document.querySelector(
      '.usa-identifier__section--masthead'
    );
    expect(section).toHaveAttribute('aria-label', 'Custom masthead');
  });

  it('custom identityAriaLabel overrides the identity section aria-label', () => {
    render(<Identifier identityAriaLabel="Custom identity" />);
    const section = document.querySelector('.usa-identifier__identity');
    expect(section).toHaveAttribute('aria-label', 'Custom identity');
  });

  it('custom requiredLinksAriaLabel overrides the required links nav aria-label', () => {
    render(<Identifier requiredLinksAriaLabel="Custom required links" />);
    const nav = document.querySelector(
      'nav.usa-identifier__section--required-links'
    );
    expect(nav).toHaveAttribute('aria-label', 'Custom required links');
  });

  it('custom usagovAriaLabel overrides the USA.gov section aria-label', () => {
    render(<Identifier usagovAriaLabel="Custom usagov" />);
    const section = document.querySelector('.usa-identifier__section--usagov');
    expect(section).toHaveAttribute('aria-label', 'Custom usagov');
  });

  it('renders the default identity prefix when no identityPrefix prop is passed', () => {
    render(<Identifier parentAgencyName="Test Agency" />);
    const disclaimer = document.querySelector('.usa-identifier__identity-disclaimer');
    expect(disclaimer?.textContent).toContain('A website of the');
    expect(disclaimer?.textContent).not.toContain('An official website');
  });

  it('custom identityPrefix renders instead of the default', () => {
    render(<Identifier identityPrefix="A subsidiary of" parentAgencyName="Test Agency" />);
    const prefixSpan = document.querySelector('[aria-hidden="true"]');
    expect(prefixSpan?.textContent).toContain('A subsidiary of');
    expect(prefixSpan?.textContent).not.toContain('A website of the');
  });

  it('custom usagovDescription renders instead of the default text', () => {
    render(<Identifier usagovDescription="Find government resources here." />);
    expect(
      screen.getByText('Find government resources here.')
    ).toBeInTheDocument();
    expect(
      screen.queryByText(
        'Looking for U.S. government information and services?'
      )
    ).not.toBeInTheDocument();
  });

  it('custom usagovLinkUrl changes the href on the USA.gov link', () => {
    render(<Identifier usagovLinkUrl="https://custom.gov/" />);
    const link = screen.getByText('Visit USA.gov').closest('a');
    expect(link).toHaveAttribute('href', 'https://custom.gov/');
  });

  // ── USWDS A1-1: logo alt text should include "logo" suffix ────────────────
  // USWDS spec: alt="{{ masthead.parent.name }} logo"
  // Ref: packages/usa-identifier/src/usa-identifier.twig

  it('[A1-1] logo image alt text includes the word "logo"', () => {
    render(
      <Identifier
        parentAgencyName="Dept of Example"
        parentAgencyLogoSrc="/logo.svg"
        parentAgencyUrl="/"
      />
    );
    const img = document.querySelector('.usa-identifier__logo-img') as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img.alt).toMatch(/logo/i);
  });

  // ── USWDS A1-2: identityPrefix must be wrapped in aria-hidden="true" ──────
  // The prefix is decorative preamble text; the full sentence meaning is
  // conveyed by the agency name link that follows.
  // Ref: packages/usa-identifier/src/usa-identifier.twig

  it('[A1-2] identityPrefix is wrapped in an element with aria-hidden="true"', () => {
    render(<Identifier identityPrefix="A website of the" parentAgencyName="Dept" />);
    const disclaimer = document.querySelector('.usa-identifier__identity-disclaimer');
    const prefixSpan = disclaimer?.querySelector('[aria-hidden="true"]');
    expect(prefixSpan).toBeInTheDocument();
    expect(prefixSpan!.textContent).toContain('A website of the');
  });

  // ── SEC-4: href sanitization in Identifier links ──────────────────────────
  it('[SEC-4] blocks javascript: in parentAgencyUrl', () => {
    render(<Identifier parentAgencyUrl="javascript:alert(1)" parentAgencyName="Agency" />);
    const links = document.querySelectorAll('a');
    links.forEach((link) => {
      expect(link.getAttribute('href')).not.toMatch(/javascript/i);
    });
  });

  it('[SEC-4] blocks javascript: in required link href', () => {
    render(
      <Identifier
        requiredLinks={[{ label: 'Privacy', href: 'javascript:alert(1)' }]}
      />
    );
    const privacyLink = screen.queryByText('Privacy')?.closest('a');
    if (privacyLink) {
      expect(privacyLink.getAttribute('href')).not.toMatch(/javascript/i);
    }
  });

  // ── [A11Y-ROLE] SC 4.1.2(ii) — no redundant ARIA roles ─────────────────────
  // role="img" on an <img> element is redundant — the element already has the
  // implicit ARIA role of "img". Adding an explicit role is noise and can confuse
  // some AT when the element also has a non-matching role applied later.
  // ARIA 1.2 §G.3.1 — redundant roles should be omitted.

  it('[A11Y-ROLE] logo image does not have redundant role="img" (img already has implicit role)', () => {
    render(
      <Identifier
        parentAgencyLogoSrc="/logo.svg"
        parentAgencyName="Agency"
      />
    );
    const img = document.querySelector('.usa-identifier__logo-img') as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img.getAttribute('role')).not.toBe('img');
  });

  it('[SEC-4] passes safe https href through in required link', () => {
    render(
      <Identifier
        requiredLinks={[{ label: 'Privacy', href: 'https://agency.gov/privacy' }]}
      />
    );
    const link = screen.queryByText('Privacy')?.closest('a');
    if (link) {
      expect(link.getAttribute('href')).toBe('https://agency.gov/privacy');
    }
  });
});
