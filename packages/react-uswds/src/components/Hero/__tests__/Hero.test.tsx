/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Hero } from '../Hero';

describe('Hero', () => {
  it('renders without crashing', () => {
    render(<Hero />);
    expect(document.querySelector('.usa-hero')).toBeInTheDocument();
  });

  it('has the usa-hero class', () => {
    render(<Hero heading="Welcome" />);
    expect(document.querySelector('.usa-hero')).toBeInTheDocument();
  });

  it('renders the heading text', () => {
    render(<Hero heading="Welcome to the site" />);
    expect(screen.getByText('Welcome to the site')).toBeInTheDocument();
  });

  it('renders the callout text inside the heading', () => {
    render(<Hero callout="Featured" heading="Main heading" />);
    expect(screen.getByText('Featured')).toBeInTheDocument();
  });

  it('renders the paragraph text', () => {
    render(<Hero paragraph="This is the hero paragraph." />);
    expect(screen.getByText('This is the hero paragraph.')).toBeInTheDocument();
  });

  it('does not render a button when buttonText is omitted', () => {
    render(<Hero heading="No button" />);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('renders a CTA link when buttonText and buttonHref are provided', () => {
    render(<Hero buttonText="Get started" buttonHref="/start" />);
    const link = screen.getByRole('link', { name: 'Get started' });
    expect(link).toHaveAttribute('href', '/start');
  });

  it("uses the default ariaLabel 'Introduction'", () => {
    render(<Hero />);
    expect(
      screen.getByRole('region', { name: 'Introduction' })
    ).toBeInTheDocument();
  });

  it('uses a custom ariaLabel when provided', () => {
    render(<Hero ariaLabel="Page banner" />);
    expect(
      screen.getByRole('region', { name: 'Page banner' })
    ).toBeInTheDocument();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <Hero
        heading="Welcome"
        paragraph="Get started today."
        buttonText="Learn more"
        buttonHref="/info"
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('does not render a paragraph element when paragraph is omitted', () => {
    render(<Hero heading="Title" />);
    expect(document.querySelector('p')).not.toBeInTheDocument();
  });

  // ── [SEC-4G] buttonHref sanitization ───────────────────────────────────────
  // buttonHref flows from AppConfig__mdt → LWC props → Hero. An admin who
  // controls the CMT record could inject javascript: or data: into the CTA link.

  it('[SEC-4G] blocks javascript: buttonHref', () => {
    render(<Hero buttonText="Go" buttonHref="javascript:alert(1)" />);
    const link = screen.getByRole('link', { name: 'Go' });
    expect(link.getAttribute('href')).not.toMatch(/javascript/i);
    expect(link.getAttribute('href')).toBe('#');
  });

  it('[SEC-4G] blocks data: buttonHref', () => {
    render(<Hero buttonText="Go" buttonHref="data:text/html,<script>alert(1)</script>" />);
    const link = screen.getByRole('link', { name: 'Go' });
    expect(link.getAttribute('href')).not.toMatch(/^data:/i);
    expect(link.getAttribute('href')).toBe('#');
  });

  it('[SEC-4G] passes safe https: buttonHref through unchanged', () => {
    render(<Hero buttonText="Go" buttonHref="https://example.gov" />);
    expect(screen.getByRole('link', { name: 'Go' })).toHaveAttribute('href', 'https://example.gov');
  });
});
