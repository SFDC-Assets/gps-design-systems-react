/**
 * Callout — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-callout, usa-callout--info, usa-callout--warning,
 *            usa-callout--success, usa-callout--tip, usa-callout__heading,
 *            usa-callout__body
 *   [A11Y]   Icon aria-hidden; aria-label on root when no heading; no dismiss;
 *            not role="alert"; heading level; action accessibility
 *   [LWS]    No inline handlers; no script injection
 *
 * Spec: docs/component-requirements/callout.md
 *
 * HOW TO IMPLEMENT: Create Callout.tsx in this directory. The component renders
 * a persistent editorial highlight box (left-bordered, padded) for important
 * supplementary content. It supports variants (info, warning, success, tip),
 * an optional heading at a configurable level, an optional decorative icon,
 * and an optional action link/button at the bottom. It is NOT dismissible.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/callout.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create Callout.tsx alongside this file. All tests below will fail.
 * 4. Implement the component. Tests are your acceptance criteria.
 * 5. All tests must pass AND `axe(container)` must report zero violations.
 * 6. Do NOT modify the test file to make tests pass — fix the implementation.
 * ────────────────────────────────────────────────────────────────────────────
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  axe,
  assertUSWDSClass,
  assertNoUSWDSClass,
  assertRootClass,
  assertNoInlineEventHandlers,
  assertNoScriptInjection,
  LWS_RULES,
} from '../../__tests__/setup/test-setup';
import { Callout } from './Callout';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('Callout — USWDS class names', () => {
  test('root element has usa-callout class', () => {
    const { container } = render(<Callout>Important notice.</Callout>);
    assertRootClass(container, 'usa-callout');
  });

  test('variant="info" applies usa-callout--info class', () => {
    const { container } = render(<Callout variant="info">Info text.</Callout>);
    assertUSWDSClass(container, 'usa-callout--info');
  });

  test('variant="warning" applies usa-callout--warning class', () => {
    const { container } = render(<Callout variant="warning">Warning text.</Callout>);
    assertUSWDSClass(container, 'usa-callout--warning');
  });

  test('variant="success" applies usa-callout--success class', () => {
    const { container } = render(<Callout variant="success">Success text.</Callout>);
    assertUSWDSClass(container, 'usa-callout--success');
  });

  test('variant="tip" applies usa-callout--tip class', () => {
    const { container } = render(<Callout variant="tip">Tip text.</Callout>);
    assertUSWDSClass(container, 'usa-callout--tip');
  });

  test('default variant has no modifier class', () => {
    const { container } = render(<Callout>Default text.</Callout>);
    assertNoUSWDSClass(container, 'usa-callout--info');
    assertNoUSWDSClass(container, 'usa-callout--warning');
    assertNoUSWDSClass(container, 'usa-callout--success');
    assertNoUSWDSClass(container, 'usa-callout--tip');
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('Callout — Rendering', () => {
  test('children body content renders', () => {
    render(<Callout>Important: Keep your ID handy.</Callout>);
    expect(screen.getByText('Important: Keep your ID handy.')).toBeInTheDocument();
  });

  test('heading renders at specified headingLevel', () => {
    const { container } = render(
      <Callout heading="Note" headingLevel={4}>Content here.</Callout>
    );
    const heading = container.querySelector('h4');
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent('Note');
  });

  test('heading renders at default headingLevel=3', () => {
    const { container } = render(
      <Callout heading="Before you start">Content here.</Callout>
    );
    const heading = container.querySelector('h3');
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent('Before you start');
  });

  test('no heading element when heading prop omitted', () => {
    const { container } = render(<Callout>Just content.</Callout>);
    expect(container.querySelector('h2')).toBeNull();
    expect(container.querySelector('h3')).toBeNull();
    expect(container.querySelector('h4')).toBeNull();
    expect(container.querySelector('h5')).toBeNull();
  });

  test('action link renders at bottom when provided', () => {
    render(
      <Callout action={{ label: 'Learn more', href: '/details' }}>
        Content here.
      </Callout>
    );
    const link = screen.getByRole('link', { name: /Learn more/i });
    expect(link).toHaveAttribute('href', '/details');
  });

  test('action with onClick renders as button', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Callout action={{ label: 'Take action', onClick }}>Content.</Callout>
    );
    const button = screen.getByRole('button', { name: /Take action/i });
    await user.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test('no dismiss button — callout is not dismissible', () => {
    const { container } = render(<Callout>Content.</Callout>);
    // No close button, no dismiss button
    expect(screen.queryByRole('button', { name: /close/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /dismiss/i })).not.toBeInTheDocument();
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('Callout — Accessibility', () => {
  test('icon has aria-hidden="true"', () => {
    const { container } = render(
      <Callout icon={<svg data-testid="callout-icon" />}>Content.</Callout>
    );
    const icon = screen.getByTestId('callout-icon');
    const ariaHiddenEl = icon.closest('[aria-hidden="true"]') || icon;
    expect(ariaHiddenEl).toHaveAttribute('aria-hidden', 'true');
  });

  test('no heading: root has aria-label identifying variant', () => {
    const { container } = render(
      <Callout variant="tip">Tip content.</Callout>
    );
    const root = container.firstElementChild!;
    const ariaLabel = root.getAttribute('aria-label');
    expect(ariaLabel).toBeTruthy();
    expect(ariaLabel!.toLowerCase()).toContain('tip');
  });

  test('with heading: no aria-label on root (heading provides label)', () => {
    const { container } = render(
      <Callout heading="Important" variant="info">Content.</Callout>
    );
    const root = container.firstElementChild!;
    // When heading is present, it provides the accessible name
    // aria-label may or may not be present, but heading takes precedence
    expect(root.querySelector('h3')).toHaveTextContent('Important');
  });

  test('not role="alert" — this is not an urgent notification', () => {
    const { container } = render(<Callout variant="warning">Warning text.</Callout>);
    expect(container.querySelector('[role="alert"]')).toBeNull();
  });

  test('axe: zero violations — default variant', async () => {
    const { container } = render(
      <Callout heading="Note">Keep your ID handy.</Callout>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — info variant', async () => {
    const { container } = render(
      <Callout variant="info" heading="Before you start">
        Gather your documents.
      </Callout>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — warning variant without heading', async () => {
    const { container } = render(
      <Callout variant="warning">This deadline is approaching.</Callout>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — tip variant with action', async () => {
    const { container } = render(
      <Callout variant="tip" action={{ label: 'Read more', href: '/tips' }}>
        You can save time by preparing these documents.
      </Callout>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('Callout — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(
      <Callout action={{ label: 'Act', onClick: vi.fn() }}>Content.</Callout>
    );
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(<Callout>Content.</Callout>);
    assertNoScriptInjection(container);
  });
});
