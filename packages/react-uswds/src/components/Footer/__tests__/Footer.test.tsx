/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Footer } from '../Footer';

describe('Footer', () => {
  it('renders without crashing', () => {
    render(<Footer />);
    expect(document.querySelector('.usa-footer')).toBeInTheDocument();
  });

  it('has the usa-footer class', () => {
    render(<Footer />);
    expect(document.querySelector('.usa-footer')).toBeInTheDocument();
  });

  it('does not apply a size modifier for the default medium variant', () => {
    render(<Footer variant="medium" />);
    const footer = document.querySelector('.usa-footer')!;
    expect(footer).not.toHaveClass('usa-footer--big');
    expect(footer).not.toHaveClass('usa-footer--slim');
  });

  it('applies usa-footer--big when variant=big', () => {
    render(<Footer variant="big" />);
    expect(document.querySelector('.usa-footer--big')).toBeInTheDocument();
  });

  it('applies usa-footer--slim when variant=slim', () => {
    render(<Footer variant="slim" />);
    expect(document.querySelector('.usa-footer--slim')).toBeInTheDocument();
  });

  it('does not render return-to-top link by default', () => {
    render(<Footer />);
    expect(screen.queryByText('Return to top')).not.toBeInTheDocument();
  });

  it('renders return-to-top link when showReturnToTop=true', () => {
    render(<Footer showReturnToTop />);
    expect(screen.getByText('Return to top')).toBeInTheDocument();
  });

  it('uses a custom returnToTopLabel', () => {
    render(<Footer showReturnToTop returnToTopLabel="Back to top" />);
    expect(screen.getByText('Back to top')).toBeInTheDocument();
  });

  it('renders primary slot content', () => {
    render(<Footer primary={<nav>Primary nav</nav>} />);
    expect(screen.getByText('Primary nav')).toBeInTheDocument();
  });

  it('renders secondary slot content', () => {
    render(<Footer secondary={<p>Agency info</p>} />);
    expect(screen.getByText('Agency info')).toBeInTheDocument();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(<Footer />);
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── USWDS A2-1: primary slot must be a direct child of usa-footer__primary-section ──
  // Footer.tsx wraps primary in <div class="grid-container">, causing double
  // nesting when the slot content also has grid-container. The wrapper must be
  // removed — primary content should be rendered directly.
  // Ref: packages/usa-footer/src/usa-footer.twig

  it('[A2-1] primary slot content is a direct child of usa-footer__primary-section (no wrapper grid-container)', () => {
    render(<Footer primary={<nav className="usa-footer__nav">Nav</nav>} />);
    const section = document.querySelector('.usa-footer__primary-section')!;
    const nav = section.querySelector('.usa-footer__nav')!;
    // The nav's parent should be the primary section, not a grid-container wrapper
    expect(nav.parentElement).toBe(section);
  });

  // ── [A11Y-RTT] SC 2.4.4 — return-to-top anchor must have a valid href ─────
  // href="#" is a valid fragment reference for scroll-to-top. The analyzer flagged
  // this as jsx-a11y/anchor-is-valid when `href` resolves to a falsy path;
  // using a named fragment avoids the warning and is more semantically correct.

  it('[A11Y-RTT] return-to-top link has a non-empty href', () => {
    render(<Footer showReturnToTop />);
    const link = screen.getByText('Return to top').closest('a');
    expect(link).toBeInTheDocument();
    expect(link!.getAttribute('href')).toBeTruthy();
  });

  it('[A11Y-RTT] return-to-top href is a valid fragment (starts with #)', () => {
    render(<Footer showReturnToTop />);
    const link = screen.getByText('Return to top').closest('a');
    expect(link!.getAttribute('href')).toMatch(/^#/);
  });
});
