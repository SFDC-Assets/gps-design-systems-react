/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { ButtonGroup } from '../ButtonGroup';
import type { ButtonGroupItem } from '../ButtonGroup';

const ITEMS: ButtonGroupItem[] = [
  { label: 'Cancel', variant: 'outline' },
  { label: 'Save', variant: 'default' },
  { label: 'Docs', href: '/docs' },
];

describe('ButtonGroup', () => {
  it('renders without crashing', () => {
    render(<ButtonGroup />);
    expect(document.querySelector('.usa-button-group')).toBeInTheDocument();
  });

  it('has the usa-button-group class', () => {
    render(<ButtonGroup items={ITEMS} />);
    expect(document.querySelector('.usa-button-group')).toBeInTheDocument();
  });

  it('renders button labels', () => {
    render(<ButtonGroup items={ITEMS} />);
    expect(screen.getByText('Cancel')).toBeInTheDocument();
    expect(screen.getByText('Save')).toBeInTheDocument();
  });

  it('renders link items as <a> elements', () => {
    render(<ButtonGroup items={ITEMS} />);
    const link = screen.getByText('Docs').closest('a');
    expect(link).toHaveAttribute('href', '/docs');
  });

  it('applies variant class to buttons', () => {
    render(<ButtonGroup items={ITEMS} />);
    const cancelBtn = screen.getByText('Cancel').closest('button');
    expect(cancelBtn).toHaveClass('usa-button--outline');
  });

  it('applies segmented class when segmented=true', () => {
    render(<ButtonGroup items={ITEMS} segmented />);
    expect(
      document.querySelector('.usa-button-group--segmented')
    ).toBeInTheDocument();
  });

  it('renders disabled button with disabled attribute', () => {
    const items: ButtonGroupItem[] = [{ label: 'Locked', disabled: true }];
    render(<ButtonGroup items={items} />);
    expect(screen.getByText('Locked').closest('button')).toBeDisabled();
  });

  it('accepts items as a JSON string', () => {
    render(<ButtonGroup items={JSON.stringify(ITEMS)} />);
    expect(screen.getByText('Cancel')).toBeInTheDocument();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(<ButtonGroup items={ITEMS} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── Children support (BGC-1) ───────────────────────────────────────────────
  // LWC showcase files pass Button elements as React children to ButtonGroup,
  // not via the items prop. ButtonGroup must render children when provided so
  // sign-in submit buttons and wizard navigation buttons are not silently lost.

  it('[BGC-1] renders React children when no items prop is provided', () => {
    render(
      <ButtonGroup>
        <button type="submit" className="usa-button">Sign in</button>
        <button type="button" className="usa-button usa-button--unstyled">Forgot password?</button>
      </ButtonGroup>
    );
    expect(screen.getByText('Sign in')).toBeInTheDocument();
    expect(screen.getByText('Forgot password?')).toBeInTheDocument();
  });

  it('[BGC-1] children are wrapped in usa-button-group__item li elements', () => {
    render(
      <ButtonGroup>
        <button className="usa-button">Submit</button>
      </ButtonGroup>
    );
    const li = screen.getByText('Submit').closest('li');
    expect(li).toHaveClass('usa-button-group__item');
  });

  it('[BGC-1] items prop takes precedence over children when both provided', () => {
    render(
      <ButtonGroup items={[{ label: 'Via items' }]}>
        <button className="usa-button">Via children</button>
      </ButtonGroup>
    );
    expect(screen.getByText('Via items')).toBeInTheDocument();
    expect(screen.queryByText('Via children')).not.toBeInTheDocument();
  });

  // ── [SEC-4G] Link href sanitization in ButtonGroup ─────────────────────────
  // ButtonGroup link items accept an href prop from an external source (JSON
  // string or CMT record). Without sanitization a javascript: or data: URI
  // injected into the items array reaches the DOM unblocked.

  it('[SEC-4G] blocks javascript: href in link item', () => {
    const items: ButtonGroupItem[] = [{ label: 'Bad', href: 'javascript:alert(1)' }];
    render(<ButtonGroup items={items} />);
    const link = screen.getByRole('link', { name: 'Bad' });
    expect(link.getAttribute('href')).not.toMatch(/javascript/i);
    expect(link.getAttribute('href')).toBe('#');
  });

  it('[SEC-4G] blocks data: URI in link item', () => {
    const items: ButtonGroupItem[] = [{ label: 'Bad', href: 'data:text/html,<script>alert(1)</script>' }];
    render(<ButtonGroup items={items} />);
    const link = screen.getByRole('link', { name: 'Bad' });
    expect(link.getAttribute('href')).not.toMatch(/^data:/i);
    expect(link.getAttribute('href')).toBe('#');
  });

  it('[SEC-4G] passes safe https: href through unchanged', () => {
    const items: ButtonGroupItem[] = [{ label: 'Safe', href: 'https://example.gov/page' }];
    render(<ButtonGroup items={items} />);
    expect(screen.getByRole('link', { name: 'Safe' })).toHaveAttribute('href', 'https://example.gov/page');
  });

  // ── [A11Y-1] SC 4.1.2(i) — every rendered interactive item must have an accessible name ──
  // ButtonGroupItem.label and .ariaLabel are both optional today. When neither is
  // supplied the rendered <a> or <button> has empty text content and no aria-label —
  // a clear SC 4.1.2(i) violation. These tests are RED until the fix is applied.

  describe('[A11Y-1] SC 4.1.2(i) — interactive items require an accessible name', () => {
    it('link item without label or ariaLabel does not render a nameless anchor', () => {
      const items = [{ href: '/about' }] as unknown as ButtonGroupItem[];
      render(<ButtonGroup items={items} />);
      // Any anchor that IS rendered must have a non-empty accessible name.
      // RED: currently renders <a href="/about"></a> with no accessible name.
      // GREEN after fix: nameless item is skipped so forEach runs over [].
      screen.queryAllByRole('link').forEach((link) => {
        expect(link).toHaveAccessibleName();
      });
    });

    it('button item without label or ariaLabel does not render a nameless button', () => {
      const items = [{} as unknown as ButtonGroupItem];
      render(<ButtonGroup items={items} />);
      // RED: currently renders <button type="button"></button> with no accessible name.
      // GREEN after fix: nameless item is skipped.
      screen.queryAllByRole('button').forEach((btn) => {
        expect(btn).toHaveAccessibleName();
      });
    });
  });
});
