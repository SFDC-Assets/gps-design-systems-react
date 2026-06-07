/**
 * CriticalAlert — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-critical-alert
 *   [A11Y]   role="alert"; aria-labelledby pointing to heading; icon aria-hidden;
 *            action button semantics; WCAG 2.1 AA (axe-core)
 *   [LWS]    LWS-001 no inline handlers; LWS-006 no script injection
 *
 * Spec: docs/component-requirements/critical-alert.md
 *
 * HOW TO IMPLEMENT: Create CriticalAlert.tsx in this directory. The component
 * renders the highest-severity alert variant — non-dismissible, persistent, and
 * reserved for safety-critical or legally mandatory messages. It has role="alert"
 * for immediate screen reader announcement, a required heading, body content,
 * and optional action buttons. It cannot be closed or hidden.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/critical-alert.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create CriticalAlert.tsx alongside this file. All tests below will fail.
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
  assertRootClass,
  assertNoInlineEventHandlers,
  assertNoScriptInjection,
  LWS_RULES,
} from '../../__tests__/setup/test-setup';
import { CriticalAlert } from './CriticalAlert';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('CriticalAlert — USWDS class names', () => {
  test('root element has usa-critical-alert class', () => {
    const { container } = render(
      <CriticalAlert heading="Evacuation Required">
        Leave the building immediately.
      </CriticalAlert>
    );
    assertRootClass(container, 'usa-critical-alert');
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('CriticalAlert — Rendering', () => {
  test('heading renders as required prop', () => {
    render(
      <CriticalAlert heading="Evacuation Required">
        Leave the building immediately.
      </CriticalAlert>
    );
    expect(screen.getByText('Evacuation Required')).toBeInTheDocument();
  });

  test('children body content renders', () => {
    render(
      <CriticalAlert heading="Emergency">
        Follow evacuation routes posted on each floor.
      </CriticalAlert>
    );
    expect(screen.getByText('Follow evacuation routes posted on each floor.')).toBeInTheDocument();
  });

  test('no close/dismiss button present (non-dismissible)', () => {
    const { container } = render(
      <CriticalAlert heading="Alert">Content</CriticalAlert>
    );
    expect(screen.queryByRole('button', { name: /close/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /dismiss/i })).not.toBeInTheDocument();
    // Also verify no element with common close patterns
    expect(container.querySelector('[aria-label*="close" i]')).toBeNull();
    expect(container.querySelector('[aria-label*="dismiss" i]')).toBeNull();
  });

  test('action buttons rendered when actions prop provided', () => {
    render(
      <CriticalAlert
        heading="Emergency"
        actions={[
          { label: 'Call emergency services', href: 'tel:911' },
          { label: 'View evacuation map', onClick: () => {} },
        ]}
      >
        Content
      </CriticalAlert>
    );
    expect(screen.getByText('Call emergency services')).toBeInTheDocument();
    expect(screen.getByText('View evacuation map')).toBeInTheDocument();
  });

  test('action button with href renders as link', () => {
    render(
      <CriticalAlert
        heading="Emergency"
        actions={[{ label: 'Call 911', href: 'tel:911' }]}
      >
        Content
      </CriticalAlert>
    );
    const link = screen.getByRole('link', { name: 'Call 911' });
    expect(link).toHaveAttribute('href', 'tel:911');
  });

  test('no action section when actions prop omitted', () => {
    const { container } = render(
      <CriticalAlert heading="Alert">Content</CriticalAlert>
    );
    expect(container.querySelectorAll('a[href], button')).toHaveLength(0);
  });
});

// ─── Behavior / Interactions ───────────────────────────────────────────────

describe('CriticalAlert — Interactions', () => {
  test('clicking action button with onClick fires callback', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <CriticalAlert
        heading="Emergency"
        actions={[{ label: 'Acknowledge', onClick }]}
      >
        Content
      </CriticalAlert>
    );
    await user.click(screen.getByRole('button', { name: 'Acknowledge' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('CriticalAlert — Accessibility', () => {
  test('root element has role="alert" for immediate screen reader announcement', () => {
    render(
      <CriticalAlert heading="Emergency">Content</CriticalAlert>
    );
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  test('aria-labelledby on root points to heading id', () => {
    render(
      <CriticalAlert heading="Evacuation Required" id="critical-1">
        Content
      </CriticalAlert>
    );
    const alert = screen.getByRole('alert');
    const labelledBy = alert.getAttribute('aria-labelledby');
    expect(labelledBy).toBeTruthy();
    const heading = document.getElementById(labelledBy!);
    expect(heading).not.toBeNull();
    expect(heading!.textContent).toBe('Evacuation Required');
  });

  test('icon has aria-hidden="true"', () => {
    const { container } = render(
      <CriticalAlert heading="Alert">Content</CriticalAlert>
    );
    const icon = container.querySelector('.usa-icon, [data-testid="critical-icon"], svg');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
  });

  test('heading level is configurable (renders correct heading tag)', () => {
    const { container } = render(
      <CriticalAlert heading="Alert">Content</CriticalAlert>
    );
    // Default heading level should be h2
    const h2 = container.querySelector('h2');
    expect(h2).not.toBeNull();
    expect(h2!.textContent).toBe('Alert');
  });

  test('axe: zero violations', async () => {
    const { container } = render(
      <CriticalAlert
        heading="System Failure"
        id="axe-test"
        actions={[{ label: 'Contact support', onClick: () => {} }]}
      >
        All services are currently unavailable. Please contact support immediately.
      </CriticalAlert>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('CriticalAlert — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(
      <CriticalAlert
        heading="Alert"
        actions={[{ label: 'Act', onClick: () => {} }]}
      >
        Content
      </CriticalAlert>
    );
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(
      <CriticalAlert heading="Alert">Content</CriticalAlert>
    );
    assertNoScriptInjection(container);
  });
});
