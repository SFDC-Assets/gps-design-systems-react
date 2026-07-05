/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen, fireEvent } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Button } from '../Button';

describe('Button', () => {
  it('renders without crashing', () => {
    render(<Button />);
    expect(document.querySelector('.usa-button')).toBeInTheDocument();
  });

  it('has the usa-button class', () => {
    render(<Button label="Click me" />);
    expect(screen.getByRole('button')).toHaveClass('usa-button');
  });

  it('renders a <button> by default', () => {
    render(<Button label="Submit" />);
    expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument();
  });

  it('renders an <a> when href is provided', () => {
    render(<Button label="Go" href="/somewhere" />);
    expect(screen.getByRole('link', { name: 'Go' })).toHaveAttribute(
      'href',
      '/somewhere'
    );
  });

  it('applies secondary variant class', () => {
    render(<Button label="Secondary" variant="secondary" />);
    expect(screen.getByRole('button')).toHaveClass('usa-button--secondary');
  });

  it('applies big size class', () => {
    render(<Button label="Big" size="big" />);
    expect(screen.getByRole('button')).toHaveClass('usa-button--big');
  });

  it('disables the button when disabled=true', () => {
    render(<Button label="Disabled" disabled />);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('fires onClick when clicked', () => {
    const onClick = vi.fn();
    render(<Button label="Click" onClick={onClick} />);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not fire onClick when button is disabled', () => {
    const onClick = vi.fn();
    render(<Button label="Disabled" disabled onClick={onClick} />);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('uses ariaLabel when provided', () => {
    render(<Button label="X" ariaLabel="Close dialog" />);
    expect(
      screen.getByRole('button', { name: 'Close dialog' })
    ).toBeInTheDocument();
  });

  it('renders children', () => {
    render(
      <Button>
        <span>icon</span>
      </Button>
    );
    expect(screen.getByText('icon')).toBeInTheDocument();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(<Button label="Submit" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── SEC-4A: href sanitization — open redirect / javascript: injection ─────
  // Button renders an <a href> when href is provided. Without sanitization,
  // a javascript: URI supplied via reactProps (e.g. from AppConfig__mdt) would
  // execute arbitrary JS when the user clicks. See SECURITY.md §4.

  it('[SEC-4A] blocks javascript: href — renders "#" instead', () => {
    render(<Button href="javascript:alert(1)" label="Click" />);
    const link = document.querySelector('a');
    expect(link?.getAttribute('href')).toBe('#');
    expect(link?.getAttribute('href')).not.toContain('javascript:');
  });

  it('[SEC-4A] blocks mixed-case JaVaScRiPt: href (React bypass vector)', () => {
    render(<Button href="JaVaScRiPt:alert(1)" label="Click" />);
    const link = document.querySelector('a');
    expect(link?.getAttribute('href')).not.toMatch(/javascript/i);
  });

  it('[SEC-4B] blocks data: href', () => {
    render(<Button href="data:text/html,<script>evil()</script>" label="Click" />);
    const link = document.querySelector('a');
    expect(link?.getAttribute('href')).toBe('#');
  });

  it('[SEC-4D] passes safe https:// href through unchanged', () => {
    render(<Button href="https://designsystem.digital.gov" label="USWDS" />);
    const link = document.querySelector('a');
    expect(link?.getAttribute('href')).toBe('https://designsystem.digital.gov');
  });

  it('[SEC-4D] passes relative path href through unchanged', () => {
    render(<Button href="/about" label="About" />);
    const link = document.querySelector('a');
    expect(link?.getAttribute('href')).toBe('/about');
  });
});
