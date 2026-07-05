/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen, fireEvent } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Alert } from '../Alert';

describe('Alert', () => {
  it('renders without crashing', () => {
    render(<Alert />);
    expect(document.querySelector('.usa-alert')).toBeInTheDocument();
  });

  it('has the usa-alert root class', () => {
    render(<Alert />);
    expect(document.querySelector('.usa-alert')).toBeInTheDocument();
  });

  it('defaults to info variant', () => {
    render(<Alert />);
    expect(document.querySelector('.usa-alert--info')).toBeInTheDocument();
  });

  it('applies the correct variant class', () => {
    render(<Alert variant="warning" />);
    expect(document.querySelector('.usa-alert--warning')).toBeInTheDocument();
  });

  it('renders heading text', () => {
    render(<Alert heading="Watch out" />);
    expect(screen.getByText('Watch out')).toBeInTheDocument();
  });

  it('renders body HTML via dangerouslySetInnerHTML', () => {
    render(<Alert body="<p>Alert body text</p>" />);
    expect(screen.getByText('Alert body text')).toBeInTheDocument();
  });

  it('strips <script> tags from body (DOMPurify)', () => {
    render(<Alert body="<p>Safe</p><script>alert(1)</script>" />);
    expect(screen.getByText('Safe')).toBeInTheDocument();
    expect(document.querySelector('script')).not.toBeInTheDocument();
  });

  it('uses role=alert for error variant', () => {
    render(<Alert variant="error" />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('uses role=status for info variant', () => {
    render(<Alert variant="info" />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('adds usa-alert--slim class when slim=true', () => {
    render(<Alert slim />);
    expect(document.querySelector('.usa-alert--slim')).toBeInTheDocument();
  });

  it('adds usa-alert--no-icon class when noIcon=true', () => {
    render(<Alert noIcon />);
    expect(document.querySelector('.usa-alert--no-icon')).toBeInTheDocument();
  });

  it('renders children', () => {
    render(
      <Alert>
        <span>child node</span>
      </Alert>
    );
    expect(screen.getByText('child node')).toBeInTheDocument();
  });

  it('uses the specified headingLevel', () => {
    render(<Alert heading="Title" headingLevel="h3" />);
    expect(document.querySelector('h3.usa-alert__heading')).toBeInTheDocument();
  });

  // ── USWDS ALT-1: alert text must use <p>, not <div> ──────────────────────
  // The USWDS spec renders <p class="usa-alert__text">. Using <div> changes
  // semantic meaning; <div> is not announced as a paragraph by screen readers.
  // Ref: packages/usa-alert/src/usa-alert.twig lines 5-7

  it('[ALT-1] alert body text renders as <p class="usa-alert__text">', () => {
    render(<Alert body="<p>Body content</p>" />);
    expect(document.querySelector('p.usa-alert__text')).toBeInTheDocument();
  });

  it('[ALT-1] alert body text does not use a <div> for usa-alert__text', () => {
    render(<Alert body="<p>Body content</p>" />);
    expect(document.querySelector('div.usa-alert__text')).not.toBeInTheDocument();
  });

  // ── Dismissal ─────────────────────────────────────────────────────────────

  it('does not render a close button by default', () => {
    render(<Alert heading="Notice" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('renders a close button when allowClose=true', () => {
    render(<Alert heading="Notice" allowClose />);
    expect(screen.getByRole('button', { name: 'Close this alert' })).toBeInTheDocument();
  });

  it('uses a custom closeAriaLabel', () => {
    render(<Alert heading="Notice" allowClose closeAriaLabel="Dismiss" />);
    expect(screen.getByRole('button', { name: 'Dismiss' })).toBeInTheDocument();
  });

  it('removes the alert from DOM when close button is clicked', () => {
    render(<Alert heading="Dismissible" allowClose />);
    fireEvent.click(screen.getByRole('button', { name: 'Close this alert' }));
    expect(document.querySelector('.usa-alert')).not.toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    const onClose = vi.fn();
    render(<Alert heading="Notice" allowClose onClose={onClose} />);
    fireEvent.click(screen.getByRole('button', { name: 'Close this alert' }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('has no axe violations with allowClose button', async () => {
    const { container } = render(
      <Alert heading="Dismissible alert" allowClose variant="info" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <Alert
        heading="Important notice"
        body="<p>Please read this carefully.</p>"
        variant="info"
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── [FRAC-3A] FORBID_ATTR is incomplete — on* event attributes not in the
  // explicit denylist still survive if DOMPurify's profile-based stripping
  // is bypassed. Verify that onfocus / onkeydown / onblur are stripped.
  // These are defence-in-depth tests: DOMPurify's USE_PROFILES:{html:true}
  // already strips all on* attributes, but we want explicit regression cover.

  it('[FRAC-3A] onfocus attribute is stripped from body HTML', () => {
    const { container } = render(
      <Alert body='<span onfocus="alert(1)">text</span>' />
    );
    const span = container.querySelector('span');
    expect(span?.getAttribute('onfocus')).toBeNull();
  });

  it('[FRAC-3A] onkeydown attribute is stripped from body HTML', () => {
    const { container } = render(
      <Alert body='<span onkeydown="stealCookies()">text</span>' />
    );
    const span = container.querySelector('span');
    expect(span?.getAttribute('onkeydown')).toBeNull();
  });

  // ── [FRAC-3B] Interactive content passed via body string silently loses
  // all React event wiring. A developer who passes a <button> via the body
  // prop gets a visually correct button with no click handler — no error,
  // no warning. This test documents the limitation so developers understand
  // the correct pattern is to use children, not body, for interactive content.

  it('[FRAC-3B] button passed via body string renders but is not wired to React event system', () => {
    // DOMPurify allows <button> (not in FORBID_TAGS). The element renders in DOM.
    // No React onClick handler can be attached via a string — this is by design
    // (dangerouslySetInnerHTML is outside React's fiber tree).
    // This test documents the limitation: the button exists visually but is inert.
    render(<Alert body='<button type="button" id="injected-btn">Action</button>' />);
    const btn = document.getElementById('injected-btn');
    expect(btn).toBeInTheDocument(); // renders
    // Clicking it does nothing — no React handler is wired
    // (verified by absence of any side effect — we cannot assert "no click handler"
    // directly, but we verify it does not throw and remains inert)
    expect(() => fireEvent.click(btn!)).not.toThrow();
  });

  // ── [FRAC-3B] Correct pattern: interactive content must be passed as children

  it('[FRAC-3B] interactive children passed via children prop are wired to React event system', () => {
    const onClick = vi.fn();
    render(
      <Alert>
        <button type="button" onClick={onClick}>Action</button>
      </Alert>
    );
    fireEvent.click(screen.getByRole('button', { name: 'Action' }));
    expect(onClick).toHaveBeenCalledTimes(1); // correct pattern works
  });

  // ── HTML attribute passthrough (P2-9) ─────────────────────────────────────

  it('[P2-9] passes data-testid through to the root element', () => {
    render(<Alert data-testid="my-alert" />);
    expect(screen.getByTestId('my-alert')).toBeInTheDocument();
  });

  it('[P2-9] merges consumer className with USWDS classes', () => {
    render(<Alert className="custom-class" />);
    const el = document.querySelector('.usa-alert');
    expect(el).toHaveClass('usa-alert');
    expect(el).toHaveClass('custom-class');
  });

  it('[P2-9] passes aria-label through to the root element', () => {
    render(<Alert aria-label="Important notice" />);
    expect(document.querySelector('[aria-label="Important notice"]')).toBeInTheDocument();
  });
});
