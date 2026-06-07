/**
 * Toast — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-toast, usa-toast--success, usa-toast--error, usa-toast--warning,
 *            usa-toast--info, usa-toast__close
 *   [A11Y]   aria-live="polite" for success/info; aria-live="assertive" for error/warning;
 *            close button aria-label; icon aria-hidden; WCAG 2.1 AA (axe-core)
 *   [LWS]    LWS-001 no inline handlers; LWS-006 no script injection
 *
 * Spec: docs/component-requirements/toast.md
 *
 * HOW TO IMPLEMENT: Create Toast.tsx in this directory. The component wraps
 * `sonner` for portal rendering, stacking, and timer management. Apply USWDS
 * severity styles and class names on top of Sonner's rendering. Each toast
 * shows a severity icon + message + optional action button + close button.
 * Test the component API, not Sonner internals.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/toast.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create Toast.tsx alongside this file. All tests below will fail.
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
import { Toast } from './Toast';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('Toast — USWDS class names', () => {
  test('toast element has usa-toast class', () => {
    const { container } = render(
      <Toast message="File saved" severity="success" onDismiss={() => {}} />
    );
    assertUSWDSClass(container, 'usa-toast');
  });

  test('severity="success" applies usa-toast--success modifier', () => {
    const { container } = render(
      <Toast message="Saved" severity="success" onDismiss={() => {}} />
    );
    assertUSWDSClass(container, 'usa-toast--success');
  });

  test('severity="error" applies usa-toast--error modifier', () => {
    const { container } = render(
      <Toast message="Failed" severity="error" onDismiss={() => {}} />
    );
    assertUSWDSClass(container, 'usa-toast--error');
  });

  test('severity="warning" applies usa-toast--warning modifier', () => {
    const { container } = render(
      <Toast message="Warning" severity="warning" onDismiss={() => {}} />
    );
    assertUSWDSClass(container, 'usa-toast--warning');
  });

  test('severity="info" applies usa-toast--info modifier', () => {
    const { container } = render(
      <Toast message="Info" severity="info" onDismiss={() => {}} />
    );
    assertUSWDSClass(container, 'usa-toast--info');
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('Toast — Rendering', () => {
  test('message text renders', () => {
    render(<Toast message="File saved successfully" severity="success" onDismiss={() => {}} />);
    expect(screen.getByText('File saved successfully')).toBeInTheDocument();
  });

  test('close button (x) present', () => {
    render(<Toast message="Test" severity="info" onDismiss={() => {}} />);
    expect(screen.getByRole('button', { name: /dismiss/i })).toBeInTheDocument();
  });

  test('action button present when action prop provided', () => {
    render(
      <Toast
        message="Item deleted"
        severity="info"
        onDismiss={() => {}}
        action={{ label: 'Undo', onClick: () => {} }}
      />
    );
    expect(screen.getByRole('button', { name: 'Undo' })).toBeInTheDocument();
  });

  test('no action button when action prop omitted', () => {
    render(<Toast message="Test" severity="info" onDismiss={() => {}} />);
    expect(screen.queryByRole('button', { name: 'Undo' })).not.toBeInTheDocument();
  });
});

// ─── Behavior / Interactions ───────────────────────────────────────────────

describe('Toast — Interactions', () => {
  test('clicking close button fires onDismiss', async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();
    render(<Toast message="Test" severity="info" onDismiss={onDismiss} />);
    await user.click(screen.getByRole('button', { name: /dismiss/i }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  test('clicking action button fires action.onClick', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Toast
        message="Deleted"
        severity="info"
        onDismiss={() => {}}
        action={{ label: 'Undo', onClick }}
      />
    );
    await user.click(screen.getByRole('button', { name: 'Undo' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test('duration=0: toast persists (no auto-dismiss timer set)', () => {
    // With duration=0, the toast should not set an auto-dismiss timer.
    // We verify it is still visible after render (we cannot easily test
    // the absence of setTimeout without mocking timers, but the component
    // should remain in DOM).
    vi.useFakeTimers();
    render(<Toast message="Persistent" severity="info" duration={0} onDismiss={() => {}} />);
    vi.advanceTimersByTime(60000); // 60 seconds
    expect(screen.getByText('Persistent')).toBeInTheDocument();
    vi.useRealTimers();
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('Toast — Accessibility', () => {
  test('severity="error": has aria-live="assertive"', () => {
    const { container } = render(
      <Toast message="Error occurred" severity="error" onDismiss={() => {}} />
    );
    const liveRegion = container.querySelector('[aria-live="assertive"]');
    expect(liveRegion).not.toBeNull();
  });

  test('severity="success": has aria-live="polite"', () => {
    const { container } = render(
      <Toast message="Saved" severity="success" onDismiss={() => {}} />
    );
    const liveRegion = container.querySelector('[aria-live="polite"]');
    expect(liveRegion).not.toBeNull();
  });

  test('severity="warning": has aria-live="assertive"', () => {
    const { container } = render(
      <Toast message="Check input" severity="warning" onDismiss={() => {}} />
    );
    const liveRegion = container.querySelector('[aria-live="assertive"]');
    expect(liveRegion).not.toBeNull();
  });

  test('severity="info": has aria-live="polite"', () => {
    const { container } = render(
      <Toast message="Info" severity="info" onDismiss={() => {}} />
    );
    const liveRegion = container.querySelector('[aria-live="polite"]');
    expect(liveRegion).not.toBeNull();
  });

  test('icon has aria-hidden="true"', () => {
    const { container } = render(
      <Toast message="Test" severity="warning" onDismiss={() => {}} />
    );
    const icon = container.querySelector('.usa-icon, [data-testid="toast-icon"], svg');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
  });

  test('close button has type="button"', () => {
    render(<Toast message="Test" severity="info" onDismiss={() => {}} />);
    const btn = screen.getByRole('button', { name: /dismiss/i });
    expect(btn).toHaveAttribute('type', 'button');
  });

  test('axe: zero violations', async () => {
    const { container } = render(
      <Toast
        message="File saved successfully"
        severity="success"
        onDismiss={() => {}}
        action={{ label: 'Undo', onClick: () => {} }}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('Toast — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(
      <Toast
        message="Test"
        severity="info"
        onDismiss={() => {}}
        action={{ label: 'Undo', onClick: () => {} }}
      />
    );
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(
      <Toast message="Test" severity="info" onDismiss={() => {}} />
    );
    assertNoScriptInjection(container);
  });
});
