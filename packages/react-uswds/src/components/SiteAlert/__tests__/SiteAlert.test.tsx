/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen, fireEvent } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { SiteAlert } from '../SiteAlert';

describe('SiteAlert', () => {
  it('renders without crashing', () => {
    render(<SiteAlert />);
    expect(document.querySelector('.usa-site-alert')).toBeInTheDocument();
  });

  it('has the usa-site-alert root class', () => {
    render(<SiteAlert />);
    expect(document.querySelector('.usa-site-alert')).toBeInTheDocument();
  });

  it('defaults to info variant', () => {
    render(<SiteAlert />);
    expect(document.querySelector('.usa-site-alert--info')).toBeInTheDocument();
  });

  it('applies warning variant class', () => {
    render(<SiteAlert variant="warning" />);
    expect(
      document.querySelector('.usa-site-alert--warning')
    ).toBeInTheDocument();
  });

  it('renders heading text', () => {
    render(<SiteAlert heading="System maintenance" />);
    expect(screen.getByText('System maintenance')).toBeInTheDocument();
  });

  it('renders body HTML via dangerouslySetInnerHTML', () => {
    render(<SiteAlert body="<p>Alert details here</p>" />);
    expect(screen.getByText('Alert details here')).toBeInTheDocument();
  });

  it('strips <script> tags from body (DOMPurify)', () => {
    render(<SiteAlert body="<p>Safe</p><script>evil()</script>" />);
    expect(screen.getByText('Safe')).toBeInTheDocument();
    expect(document.querySelector('script')).not.toBeInTheDocument();
  });

  it('does not show dismiss button when dismissible=false', () => {
    render(<SiteAlert />);
    expect(
      screen.queryByRole('button', { name: /close alert/i })
    ).not.toBeInTheDocument();
  });

  it('shows dismiss button when dismissible=true', () => {
    render(<SiteAlert dismissible />);
    expect(
      screen.getByRole('button', { name: /close alert/i })
    ).toBeInTheDocument();
  });

  it('dismisses the alert on close button click', () => {
    render(<SiteAlert dismissible heading="Dismiss me" />);
    fireEvent.click(screen.getByRole('button', { name: /close alert/i }));
    expect(document.querySelector('.usa-site-alert')).not.toBeInTheDocument();
  });

  it('fires onUswdsdismiss when dismissed', () => {
    const onDismiss = vi.fn();
    render(<SiteAlert dismissible onUswdsdismiss={onDismiss} />);
    fireEvent.click(screen.getByRole('button', { name: /close alert/i }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('renders children', () => {
    render(
      <SiteAlert>
        <span>child content</span>
      </SiteAlert>
    );
    expect(screen.getByText('child content')).toBeInTheDocument();
  });

  it('uses role=alert for warning variant (assertive)', () => {
    render(<SiteAlert variant="warning" />);
    expect(document.querySelector('section.usa-site-alert')).toHaveAttribute(
      'role',
      'alert'
    );
  });

  it('uses role=status for info variant (polite)', () => {
    render(<SiteAlert variant="info" />);
    expect(document.querySelector('section.usa-site-alert')).toHaveAttribute(
      'role',
      'status'
    );
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <SiteAlert variant="info" heading="Info notice">
        <p>Site alert body content.</p>
      </SiteAlert>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── USWDS ALT-1: site alert body text must use <p>, not <div> ───────────
  // Ref: packages/usa-alert/src/usa-alert.twig lines 5-7

  it('[ALT-1] site alert body text renders as <p class="usa-alert__text">', () => {
    render(<SiteAlert body="<p>Body content</p>" />);
    expect(document.querySelector('p.usa-alert__text')).toBeInTheDocument();
  });

  it('[ALT-1] site alert body text does not use a <div> for usa-alert__text', () => {
    render(<SiteAlert body="<p>Body content</p>" />);
    expect(document.querySelector('div.usa-alert__text')).not.toBeInTheDocument();
  });

  // ── USWDS structural conformance ────────────────────────────────────────────
  // USWDS template: heading is always <h2 class="usa-alert__heading">.
  // Using <h3> inverts heading hierarchy on pages where SiteAlert appears before
  // the page <h1>. Ref: uswds3.13/packages/usa-site-alert/src/usa-site-alert.twig

  it('[USWDS M2] heading renders as h2, not h3', () => {
    render(<SiteAlert heading="System notice" />);
    const heading = document.querySelector('.usa-alert__heading');
    expect(heading).toBeInTheDocument();
    expect(heading!.tagName).toBe('H2');
  });

  it('[USWDS M2] heading is still labelled with usa-alert__heading class', () => {
    render(<SiteAlert heading="System notice" />);
    expect(document.querySelector('h2.usa-alert__heading')).toBeInTheDocument();
  });

  // ── Live region restructure (MED-04) ─────────────────────────────────────
  // After dismiss the live region outer div is still in the DOM as an empty
  // container. If the outer div carried role="alert" (assertive), that lingering
  // empty assertive live region can suppress future AT announcements or trigger
  // spurious speech. The fix: outer div uses aria-live/aria-atomic; role="alert"
  // or role="status" is on the inner <section> which is removed on dismiss.

  it('[MED-04] outer wrapper uses aria-live, not role', () => {
    const { container } = render(<SiteAlert variant="warning" />);
    const outer = container.firstChild as HTMLElement;
    expect(outer).toHaveAttribute('aria-live', 'assertive');
    expect(outer).not.toHaveAttribute('role');
  });

  it('[MED-04] outer wrapper uses aria-live=polite for info variant', () => {
    const { container } = render(<SiteAlert variant="info" />);
    const outer = container.firstChild as HTMLElement;
    expect(outer).toHaveAttribute('aria-live', 'polite');
    expect(outer).not.toHaveAttribute('role');
  });

  it('[MED-04] outer wrapper has aria-atomic=true', () => {
    const { container } = render(<SiteAlert />);
    const outer = container.firstChild as HTMLElement;
    expect(outer).toHaveAttribute('aria-atomic', 'true');
  });

  it('[MED-04] role is on the inner section element, not the outer wrapper', () => {
    const { container } = render(<SiteAlert variant="warning" />);
    const outer = container.firstChild as HTMLElement;
    expect(outer.tagName).toBe('DIV');
    expect(outer).not.toHaveAttribute('role');
    expect(document.querySelector('section.usa-site-alert')).toHaveAttribute(
      'role',
      'alert'
    );
  });

  it('[MED-04] after dismiss, the outer live region div remains but carries no role', () => {
    const { container } = render(
      <SiteAlert variant="warning" dismissible heading="Notice" />
    );
    fireEvent.click(screen.getByRole('button', { name: /close alert/i }));
    const outer = container.firstChild as HTMLElement;
    expect(outer).toBeInTheDocument();
    expect(outer).not.toHaveAttribute('role');
    expect(document.querySelector('section.usa-site-alert')).not.toBeInTheDocument();
  });
});
