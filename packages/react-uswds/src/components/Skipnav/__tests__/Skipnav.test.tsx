/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Skipnav } from '../Skipnav';

describe('Skipnav', () => {
  it('renders without crashing', () => {
    render(<Skipnav />);
    expect(document.querySelector('.usa-skipnav')).toBeInTheDocument();
  });

  it('has the usa-skipnav class', () => {
    render(<Skipnav />);
    expect(document.querySelector('.usa-skipnav')).toBeInTheDocument();
  });

  it('renders the default label', () => {
    render(<Skipnav />);
    expect(screen.getByText('Skip to main content')).toBeInTheDocument();
  });

  it('links to #main-content by default', () => {
    render(<Skipnav />);
    expect(screen.getByRole('link')).toHaveAttribute('href', '#main-content');
  });

  it('renders a custom label', () => {
    render(<Skipnav label="Skip to search" />);
    expect(screen.getByText('Skip to search')).toBeInTheDocument();
  });

  it('uses a custom href', () => {
    render(<Skipnav href="#search" />);
    expect(screen.getByRole('link')).toHaveAttribute('href', '#search');
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(<Skipnav />);
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── [SEC-4G] href sanitization ──────────────────────────────────────────────
  // Skipnav href flows from LWC props. The default (#main-content) is safe, but
  // a custom href prop could carry javascript: or data: if passed unchecked.

  it('[SEC-4G] blocks javascript: href', () => {
    render(<Skipnav href="javascript:alert(1)" />);
    const link = screen.getByRole('link');
    expect(link.getAttribute('href')).not.toMatch(/javascript/i);
    expect(link.getAttribute('href')).toBe('#');
  });

  it('[SEC-4G] blocks data: href', () => {
    render(<Skipnav href="data:text/html,<script>alert(1)</script>" />);
    const link = screen.getByRole('link');
    expect(link.getAttribute('href')).not.toMatch(/^data:/i);
    expect(link.getAttribute('href')).toBe('#');
  });

  it('[SEC-4G] passes safe #fragment href through unchanged', () => {
    render(<Skipnav href="#search" />);
    expect(screen.getByRole('link')).toHaveAttribute('href', '#search');
  });
});
