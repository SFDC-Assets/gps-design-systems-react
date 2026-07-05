/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Link } from '../Link';

describe('Link', () => {
  it('renders an anchor element', () => {
    render(<Link href="/about">About</Link>);
    expect(screen.getByRole('link')).toBeInTheDocument();
  });

  it('applies usa-link class by default', () => {
    render(<Link href="/about">About</Link>);
    expect(screen.getByRole('link')).toHaveClass('usa-link');
  });

  it('renders children as link text', () => {
    render(<Link href="/home">Home</Link>);
    expect(screen.getByText('Home')).toBeInTheDocument();
  });

  it('falls back to label when no children provided', () => {
    render(<Link href="/home" label="Home" />);
    expect(screen.getByText('Home')).toBeInTheDocument();
  });

  it('passes safe href through unchanged', () => {
    render(<Link href="https://example.gov">Link</Link>);
    expect(screen.getByRole('link')).toHaveAttribute('href', 'https://example.gov');
  });

  it('applies custom className alongside usa-link', () => {
    render(<Link href="/page" className="my-link">Page</Link>);
    const el = screen.getByRole('link');
    expect(el).toHaveClass('usa-link');
    expect(el).toHaveClass('my-link');
  });

  it('does not apply target or rel by default', () => {
    render(<Link href="/page">Page</Link>);
    const el = screen.getByRole('link');
    expect(el).not.toHaveAttribute('target');
    expect(el).not.toHaveAttribute('rel');
  });

  it('applies target=_blank and rel when external=true', () => {
    render(<Link href="https://example.com" external>External</Link>);
    const el = screen.getByRole('link');
    expect(el).toHaveAttribute('target', '_blank');
    expect(el).toHaveAttribute('rel', 'noreferrer noopener');
  });

  it('renders visually-hidden "opens in a new tab" text when external=true', () => {
    render(<Link href="https://example.com" external>External</Link>);
    expect(screen.getByText('opens in a new tab')).toBeInTheDocument();
    expect(screen.getByText('opens in a new tab')).toHaveClass('usa-sr-only');
  });

  it('does not render "opens in a new tab" when external=false', () => {
    render(<Link href="/page">Page</Link>);
    expect(screen.queryByText('opens in a new tab')).not.toBeInTheDocument();
  });

  it('applies usa-link--external when externalIndicator=true', () => {
    render(<Link href="/page" externalIndicator>Page</Link>);
    expect(screen.getByRole('link')).toHaveClass('usa-link--external');
  });

  it('applies usa-link--external when external=true', () => {
    render(<Link href="https://example.com" external>External</Link>);
    expect(screen.getByRole('link')).toHaveClass('usa-link--external');
  });

  it('applies usa-nav__link class for variant=nav', () => {
    render(<Link href="/nav" variant="nav">Nav</Link>);
    expect(screen.getByRole('link')).toHaveClass('usa-nav__link');
  });

  it('applies usa-breadcrumb__link class for variant=breadcrumb', () => {
    render(<Link href="/home" variant="breadcrumb">Home</Link>);
    expect(screen.getByRole('link')).toHaveClass('usa-breadcrumb__link');
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(<Link href="https://example.gov">Visit site</Link>);
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── [SEC] sanitizeHref integration ──────────────────────────────────────────

  it('[SEC] blocks javascript: href — renders #', () => {
    render(<Link href="javascript:alert(1)">XSS</Link>);
    expect(screen.getByRole('link')).toHaveAttribute('href', '#');
  });

  it('[SEC] blocks mixed-case JaVaScRiPt: href — renders #', () => {
    render(<Link href="JaVaScRiPt:alert(1)">XSS</Link>);
    expect(screen.getByRole('link')).toHaveAttribute('href', '#');
  });

  it('[SEC] blocks data: href — renders #', () => {
    render(<Link href="data:text/html,<script>alert(1)</script>">XSS</Link>);
    expect(screen.getByRole('link')).toHaveAttribute('href', '#');
  });

  it('[SEC] preserves hyphens in https URL (regression: /[ -]/ bug)', () => {
    render(<Link href="https://example-agency.gov/sign-in">Sign in</Link>);
    expect(screen.getByRole('link')).toHaveAttribute(
      'href',
      'https://example-agency.gov/sign-in'
    );
  });

  it('[SEC] preserves hyphens in tel: URI', () => {
    render(<Link href="tel:+1-800-555-1234">Call us</Link>);
    expect(screen.getByRole('link')).toHaveAttribute('href', 'tel:+1-800-555-1234');
  });
});
