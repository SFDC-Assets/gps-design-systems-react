/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { InPageNav } from '../InPageNav';
import type { InPageNavItemInput } from '../InPageNav';

const ITEMS: InPageNavItemInput[] = [
  { label: 'Introduction', href: '#intro' },
  { label: 'Details', href: '#details', isSubheading: true },
  { label: 'Summary', href: '#summary' },
];

describe('InPageNav', () => {
  it('renders without crashing', () => {
    render(<InPageNav />);
    expect(document.querySelector('.usa-in-page-nav')).toBeInTheDocument();
  });

  it('has the usa-in-page-nav class', () => {
    render(<InPageNav items={ITEMS} />);
    expect(document.querySelector('.usa-in-page-nav')).toBeInTheDocument();
  });

  it("renders the default title 'On this page'", () => {
    render(<InPageNav />);
    expect(screen.getByText('On this page')).toBeInTheDocument();
  });

  it('renders a custom titleText', () => {
    render(<InPageNav titleText="Contents" />);
    expect(screen.getByText('Contents')).toBeInTheDocument();
  });

  it('renders nav links for each item', () => {
    render(<InPageNav items={ITEMS} />);
    expect(screen.getByText('Introduction')).toBeInTheDocument();
    expect(screen.getByText('Details')).toBeInTheDocument();
    expect(screen.getByText('Summary')).toBeInTheDocument();
  });

  it('each link points to the correct href', () => {
    render(<InPageNav items={ITEMS} />);
    expect(screen.getByText('Introduction').closest('a')).toHaveAttribute(
      'href',
      '#intro'
    );
  });

  it('applies sub-item class to isSubheading items', () => {
    render(<InPageNav items={ITEMS} />);
    const subItem = screen.getByText('Details').closest('li');
    expect(subItem).toHaveClass('usa-in-page-nav__item--sub-item');
  });

  it('does not apply sub-item class to top-level items', () => {
    render(<InPageNav items={ITEMS} />);
    const topItem = screen.getByText('Introduction').closest('li');
    expect(topItem).not.toHaveClass('usa-in-page-nav__item--sub-item');
  });

  it('passes data-scroll-offset attribute', () => {
    render(<InPageNav scrollOffset={72} />);
    expect(document.querySelector('.usa-in-page-nav')).toHaveAttribute(
      'data-scroll-offset',
      '72'
    );
  });

  it('uses titleText as the nav aria-label', () => {
    render(<InPageNav titleText="Page sections" items={ITEMS} />);
    expect(
      screen.getByRole('navigation', { name: 'Page sections' })
    ).toBeInTheDocument();
  });

  it('accepts items as a JSON string', () => {
    render(<InPageNav items={JSON.stringify(ITEMS)} />);
    expect(screen.getByText('Introduction')).toBeInTheDocument();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <InPageNav items={ITEMS} titleText="On this page" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── USWDS structural conformance ────────────────────────────────────────────
  // USWDS template: the <aside> carries data-root-margin and data-threshold
  // so the USWDS JS IntersectionObserver knows how to track the active section.
  // Ref: uswds3.13/packages/usa-in-page-navigation/src/usa-in-page-navigation.twig

  it('[USWDS B2] aside carries data-root-margin attribute', () => {
    render(<InPageNav items={ITEMS} />);
    expect(document.querySelector('aside.usa-in-page-nav')).toHaveAttribute(
      'data-root-margin'
    );
  });

  it('[USWDS B2] aside carries data-threshold attribute', () => {
    render(<InPageNav items={ITEMS} />);
    expect(document.querySelector('aside.usa-in-page-nav')).toHaveAttribute(
      'data-threshold'
    );
  });

  it('[USWDS B2] data-root-margin defaults to "0px 0px 0px 0px"', () => {
    render(<InPageNav items={ITEMS} />);
    expect(document.querySelector('aside.usa-in-page-nav')).toHaveAttribute(
      'data-root-margin',
      '0px 0px 0px 0px'
    );
  });

  it('[USWDS B2] data-threshold defaults to "1"', () => {
    render(<InPageNav items={ITEMS} />);
    expect(document.querySelector('aside.usa-in-page-nav')).toHaveAttribute(
      'data-threshold',
      '1'
    );
  });

  // ── SEC-4: href sanitization in InPageNav anchor links ────────────────────
  it('[SEC-4] blocks javascript: href in in-page nav item', () => {
    render(<InPageNav items={[{ label: 'Section', href: 'javascript:alert(1)' }]} />);
    const link = document.querySelector('.usa-in-page-nav__link');
    expect(link?.getAttribute('href')).not.toMatch(/javascript/i);
    expect(link?.getAttribute('href')).toBe('#');
  });

  it('[SEC-4] passes safe hash href through in in-page nav item', () => {
    render(<InPageNav items={[{ label: 'Section', href: '#section-one' }]} />);
    const link = document.querySelector('.usa-in-page-nav__link');
    expect(link?.getAttribute('href')).toBe('#section-one');
  });
});
