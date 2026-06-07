/**
 * NotificationBanner — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-notification-banner, usa-notification-banner--success,
 *            usa-notification-banner__heading, usa-notification-banner__body,
 *            usa-notification-banner__close
 *   [A11Y]   role="region" / role="alert"; aria-labelledby; aria-label;
 *            dismiss button aria-label; WCAG 2.1 AA (axe-core)
 *   [LWS]    LWS-001 no inline handlers; LWS-005 sessionStorage usage
 *
 * Spec: docs/component-requirements/notification-banner.md
 *
 * HOW TO IMPLEMENT: Create NotificationBanner.tsx in this directory. The component
 * renders a full-width <section> banner for service-level messages. It supports
 * default and success variants, optional dismiss (with sessionStorage persistence),
 * and role="region" (default) or role="alert" semantics. When a storageKey is
 * present and has been previously dismissed, the component renders null.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/notification-banner.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create NotificationBanner.tsx alongside this file. All tests below will fail.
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
import { NotificationBanner } from './NotificationBanner';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('NotificationBanner — USWDS class names', () => {
  test('root element has usa-notification-banner class', () => {
    const { container } = render(
      <NotificationBanner heading="Test">Content</NotificationBanner>
    );
    assertRootClass(container, 'usa-notification-banner');
  });

  test('variant="success" applies usa-notification-banner--success modifier', () => {
    const { container } = render(
      <NotificationBanner heading="Success" variant="success">
        Service restored.
      </NotificationBanner>
    );
    assertUSWDSClass(container, 'usa-notification-banner--success');
  });

  test('default variant does NOT have --success modifier', () => {
    const { container } = render(
      <NotificationBanner heading="Info">Content</NotificationBanner>
    );
    assertNoUSWDSClass(container, 'usa-notification-banner--success');
  });

  test('heading element has usa-notification-banner__heading class', () => {
    const { container } = render(
      <NotificationBanner heading="Announcement">Content</NotificationBanner>
    );
    assertUSWDSClass(container, 'usa-notification-banner__heading');
  });

  test('body wrapper has usa-notification-banner__body class', () => {
    const { container } = render(
      <NotificationBanner heading="Test">Body content</NotificationBanner>
    );
    assertUSWDSClass(container, 'usa-notification-banner__body');
  });

  test('dismiss button has usa-notification-banner__close class when dismissible', () => {
    const { container } = render(
      <NotificationBanner dismissible onDismiss={() => {}}>
        Content
      </NotificationBanner>
    );
    assertUSWDSClass(container, 'usa-notification-banner__close');
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('NotificationBanner — Rendering', () => {
  test('renders heading text when heading prop provided', () => {
    render(
      <NotificationBanner heading="Service announcement">
        Processing times may be longer than usual.
      </NotificationBanner>
    );
    expect(screen.getByText('Service announcement')).toBeInTheDocument();
  });

  test('renders children content', () => {
    render(
      <NotificationBanner heading="Notice">
        Processing times may be longer than usual.
      </NotificationBanner>
    );
    expect(screen.getByText('Processing times may be longer than usual.')).toBeInTheDocument();
  });

  test('renders null when storageKey present in sessionStorage (previously dismissed)', () => {
    sessionStorage.setItem('grant-notice', 'dismissed');
    const { container } = render(
      <NotificationBanner storageKey="grant-notice" dismissible>
        Content
      </NotificationBanner>
    );
    expect(container.firstElementChild).toBeNull();
    sessionStorage.removeItem('grant-notice');
  });

  test('no close button when dismissible=false (default)', () => {
    render(<NotificationBanner heading="Test">Content</NotificationBanner>);
    expect(screen.queryByRole('button', { name: /dismiss/i })).not.toBeInTheDocument();
  });

  test('close button present when dismissible=true', () => {
    render(
      <NotificationBanner dismissible onDismiss={() => {}}>
        Content
      </NotificationBanner>
    );
    expect(screen.getByRole('button', { name: /dismiss/i })).toBeInTheDocument();
  });
});

// ─── Behavior / Interactions ───────────────────────────────────────────────

describe('NotificationBanner — Interactions', () => {
  test('clicking close button fires onDismiss callback', async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();
    render(
      <NotificationBanner dismissible onDismiss={onDismiss}>
        Content
      </NotificationBanner>
    );
    await user.click(screen.getByRole('button', { name: /dismiss/i }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  test('clicking close button removes banner from DOM', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <NotificationBanner dismissible onDismiss={() => {}}>
        Content
      </NotificationBanner>
    );
    await user.click(screen.getByRole('button', { name: /dismiss/i }));
    expect(container.querySelector('.usa-notification-banner')).toBeNull();
  });

  test('storageKey + dismiss: sessionStorage.setItem called with dismissed flag', async () => {
    const user = userEvent.setup();
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');
    render(
      <NotificationBanner dismissible storageKey="maintenance-notice" onDismiss={() => {}}>
        Content
      </NotificationBanner>
    );
    await user.click(screen.getByRole('button', { name: /dismiss/i }));
    expect(setItemSpy).toHaveBeenCalledWith('maintenance-notice', 'dismissed');
    setItemSpy.mockRestore();
    sessionStorage.removeItem('maintenance-notice');
  });

  test('on re-mount with storageKey already dismissed: renders null immediately', () => {
    sessionStorage.setItem('test-banner', 'dismissed');
    const { container } = render(
      <NotificationBanner dismissible storageKey="test-banner" onDismiss={() => {}}>
        Content
      </NotificationBanner>
    );
    expect(container.firstElementChild).toBeNull();
    sessionStorage.removeItem('test-banner');
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('NotificationBanner — Accessibility', () => {
  test('role="region" is the default role', () => {
    render(
      <NotificationBanner heading="Service update">Content</NotificationBanner>
    );
    expect(screen.getByRole('region')).toBeInTheDocument();
  });

  test('role="alert" when role prop is "alert"', () => {
    render(
      <NotificationBanner heading="Urgent" role="alert">
        System maintenance starting now.
      </NotificationBanner>
    );
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  test('aria-labelledby points to heading id when heading is provided', () => {
    render(
      <NotificationBanner heading="Notice" id="test-banner">
        Content
      </NotificationBanner>
    );
    const region = screen.getByRole('region');
    const headingId = region.getAttribute('aria-labelledby');
    expect(headingId).toBeTruthy();
    const heading = document.getElementById(headingId!);
    expect(heading).not.toBeNull();
    expect(heading!.textContent).toBe('Notice');
  });

  test('aria-label="Important notice" when no heading provided', () => {
    render(<NotificationBanner>Content without heading</NotificationBanner>);
    const region = screen.getByRole('region');
    expect(region).toHaveAttribute('aria-label', 'Important notice');
  });

  test('dismiss button has aria-label="Dismiss notification"', () => {
    render(
      <NotificationBanner dismissible onDismiss={() => {}}>
        Content
      </NotificationBanner>
    );
    const btn = screen.getByRole('button', { name: /dismiss notification/i });
    expect(btn).toBeInTheDocument();
    expect(btn).toHaveAttribute('type', 'button');
  });

  test('axe: zero violations — default variant', async () => {
    const { container } = render(
      <NotificationBanner heading="Test notice">
        This is important information.
      </NotificationBanner>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — success variant', async () => {
    const { container } = render(
      <NotificationBanner heading="Service restored" variant="success">
        All systems operational.
      </NotificationBanner>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — dismissible variant', async () => {
    const { container } = render(
      <NotificationBanner heading="Dismissible" dismissible onDismiss={() => {}}>
        Can be dismissed.
      </NotificationBanner>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('NotificationBanner — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(
      <NotificationBanner heading="Test" dismissible onDismiss={() => {}}>
        Content
      </NotificationBanner>
    );
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(
      <NotificationBanner heading="Test">Content</NotificationBanner>
    );
    assertNoScriptInjection(container);
  });

  test('LWS-005: sessionStorage.setItem called on dismiss when storageKey provided', async () => {
    const user = userEvent.setup();
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');
    render(
      <NotificationBanner dismissible storageKey="lws-test" onDismiss={() => {}}>
        Content
      </NotificationBanner>
    );
    await user.click(screen.getByRole('button', { name: /dismiss/i }));
    expect(setItemSpy).toHaveBeenCalledWith('lws-test', 'dismissed');
    setItemSpy.mockRestore();
    sessionStorage.removeItem('lws-test');
  });

  test('LWS-005: sessionStorage NOT written when storageKey is absent', async () => {
    const user = userEvent.setup();
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');
    render(
      <NotificationBanner dismissible onDismiss={() => {}}>
        Content
      </NotificationBanner>
    );
    await user.click(screen.getByRole('button', { name: /dismiss/i }));
    expect(setItemSpy).not.toHaveBeenCalled();
    setItemSpy.mockRestore();
  });

  test('[LWS-SS1] when sessionStorage.getItem throws (LWS membrane), banner still renders', () => {
    // Simulate LWS blocking sessionStorage access
    const getItemSpy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('LWS: sessionStorage access denied');
    });
    // Should render without crashing — graceful degradation
    expect(() => {
      render(
        <NotificationBanner dismissible storageKey="lws-crash-test" onDismiss={() => {}}>
          Content
        </NotificationBanner>
      );
    }).not.toThrow();
    // Banner should still be in the DOM (cannot know if dismissed, so show by default)
    expect(screen.getByRole('button', { name: /dismiss/i })).toBeInTheDocument();
    getItemSpy.mockRestore();
  });

  test('[LWS-SS2] when sessionStorage.setItem throws, onDismiss callback still fires', async () => {
    const user = userEvent.setup();
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('LWS: sessionStorage write denied');
    });
    const onDismiss = vi.fn();
    render(
      <NotificationBanner dismissible storageKey="lws-write-test" onDismiss={onDismiss}>
        Content
      </NotificationBanner>
    );
    await user.click(screen.getByRole('button', { name: /dismiss/i }));
    // The callback must fire even though storage write failed
    expect(onDismiss).toHaveBeenCalledTimes(1);
    setItemSpy.mockRestore();
  });
});

// ─── Additional A11y (augmented) ──────────────────────────────────────────

describe('NotificationBanner — A11y (augmented)', () => {
  test('[A11Y-HL] when no heading provided, aria-labelledby is absent (no dangling reference)', () => {
    render(<NotificationBanner>Content without heading</NotificationBanner>);
    const region = screen.getByRole('region');
    // Without a heading, aria-labelledby must NOT be set (would point to non-existent element)
    expect(region.getAttribute('aria-labelledby')).toBeNull();
    // Instead, aria-label fallback must be present
    expect(region).toHaveAttribute('aria-label');
  });

  test('[SC-4.1.3] role="alert" variant element has role="alert"', () => {
    render(
      <NotificationBanner heading="Urgent" role="alert">
        Immediate attention required.
      </NotificationBanner>
    );
    // role="alert" implies aria-live="assertive" — verify the correct role is set
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });
});
