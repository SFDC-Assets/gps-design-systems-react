/**
 * StatTile — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-stat-tile, usa-stat-tile__value, usa-stat-tile__label,
 *            usa-stat-tile__context, usa-stat-tile__trend, usa-stat-tile__trend--up,
 *            usa-stat-tile__trend--down
 *   [A11Y]   Trend icon aria-hidden; trendLabel as sr-only; not interactive;
 *            no role="button" or link; no positive tabIndex; WCAG 1.4.3
 *   [LWS]    No inline handlers; no script injection
 *
 * Spec: docs/component-requirements/stat-tile.md
 *
 * HOW TO IMPLEMENT: Create StatTile.tsx in this directory. The component renders
 * a display-only metric tile: a large value, a descriptive label, an optional
 * context line, and an optional trend indicator with directional arrow, colored
 * by trendPositive. The component is purely presentational — no interactive
 * elements, no focus targets.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/stat-tile.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create StatTile.tsx alongside this file. All tests below will fail.
 * 4. Implement the component. Tests are your acceptance criteria.
 * 5. All tests must pass AND `axe(container)` must report zero violations.
 * 6. Do NOT modify the test file to make tests pass — fix the implementation.
 * ────────────────────────────────────────────────────────────────────────────
 */

import { render, screen } from '@testing-library/react';
import {
  axe,
  assertUSWDSClass,
  assertNoUSWDSClass,
  assertRootClass,
  assertNoInlineEventHandlers,
  assertNoScriptInjection,
  LWS_RULES,
} from '../../__tests__/setup/test-setup';
import { StatTile } from './StatTile';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('StatTile — USWDS class names', () => {
  test('root element has usa-stat-tile class', () => {
    const { container } = render(
      <StatTile value="69.8" label="Average days to complete claims" />
    );
    assertRootClass(container, 'usa-stat-tile');
  });

  test('value element has usa-stat-tile__value class', () => {
    const { container } = render(
      <StatTile value="69.8" label="Average days to complete claims" />
    );
    assertUSWDSClass(container, 'usa-stat-tile__value');
  });

  test('label element has usa-stat-tile__label class', () => {
    const { container } = render(
      <StatTile value="69.8" label="Average days to complete claims" />
    );
    assertUSWDSClass(container, 'usa-stat-tile__label');
  });

  test('trend up applies usa-stat-tile__trend--up class', () => {
    const { container } = render(
      <StatTile value="69.8" label="Days" trend="up" trendPositive trendValue="+5%" />
    );
    assertUSWDSClass(container, 'usa-stat-tile__trend--up');
  });

  test('trend down applies usa-stat-tile__trend--down class', () => {
    const { container } = render(
      <StatTile value="69.8" label="Days" trend="down" trendPositive={false} trendValue="-3%" />
    );
    assertUSWDSClass(container, 'usa-stat-tile__trend--down');
  });

  test('size="lg" applies size modifier class', () => {
    const { container } = render(
      <StatTile value="69.8" label="Days" size="lg" />
    );
    const valueEl = container.querySelector('.usa-stat-tile__value');
    // Size modifier should be on the root or value element
    const root = container.firstElementChild!;
    const hasLgClass =
      root.classList.contains('usa-stat-tile--lg') ||
      valueEl?.classList.contains('usa-stat-tile__value--lg');
    expect(hasLgClass).toBe(true);
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('StatTile — Rendering', () => {
  test('value and label both render', () => {
    render(<StatTile value="69.8" label="Average days to complete claims" />);
    expect(screen.getByText('69.8')).toBeInTheDocument();
    expect(screen.getByText('Average days to complete claims')).toBeInTheDocument();
  });

  test('context line renders in muted text when provided', () => {
    const { container } = render(
      <StatTile value="69.8" label="Days" context="As of June 2025" />
    );
    expect(screen.getByText('As of June 2025')).toBeInTheDocument();
    assertUSWDSClass(container, 'usa-stat-tile__context');
  });

  test('no context element when context prop absent', () => {
    const { container } = render(
      <StatTile value="69.8" label="Days" />
    );
    expect(container.querySelector('.usa-stat-tile__context')).toBeNull();
  });

  test('trend="up" + trendPositive=true: upward arrow rendered', () => {
    const { container } = render(
      <StatTile value="69.8" label="Days" trend="up" trendPositive trendValue="+5%" />
    );
    assertUSWDSClass(container, 'usa-stat-tile__trend');
    expect(screen.getByText('+5%')).toBeInTheDocument();
  });

  test('trend="down" + trendPositive=false: downward arrow rendered', () => {
    const { container } = render(
      <StatTile value="69.8" label="Days" trend="down" trendPositive={false} trendValue="-3 days" />
    );
    assertUSWDSClass(container, 'usa-stat-tile__trend--down');
    expect(screen.getByText('-3 days')).toBeInTheDocument();
  });

  test('no trend elements when trend prop absent', () => {
    const { container } = render(
      <StatTile value="69.8" label="Days" />
    );
    expect(container.querySelector('.usa-stat-tile__trend')).toBeNull();
    expect(container.querySelector('.usa-stat-tile__trend--up')).toBeNull();
    expect(container.querySelector('.usa-stat-tile__trend--down')).toBeNull();
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('StatTile — Accessibility', () => {
  test('trend icon has aria-hidden="true"', () => {
    const { container } = render(
      <StatTile value="69.8" label="Days" trend="up" trendPositive trendValue="+5%" />
    );
    const trendEl = container.querySelector('.usa-stat-tile__trend');
    const icon = trendEl?.querySelector('[aria-hidden="true"]');
    expect(icon).toBeInTheDocument();
  });

  test('trendLabel rendered as sr-only text', () => {
    const { container } = render(
      <StatTile
        value="69.8"
        label="Days"
        trend="down"
        trendPositive={false}
        trendValue="-5 days"
        trendLabel="decreased by 5 days"
      />
    );
    const srOnly = container.querySelector('.usa-sr-only');
    expect(srOnly).toBeInTheDocument();
    expect(srOnly).toHaveTextContent('decreased by 5 days');
  });

  test('not interactive: no role="button" or role="link"', () => {
    const { container } = render(
      <StatTile value="69.8" label="Days" />
    );
    expect(container.querySelector('[role="button"]')).toBeNull();
    expect(container.querySelector('[role="link"]')).toBeNull();
    expect(container.querySelector('a')).toBeNull();
    expect(container.querySelector('button')).toBeNull();
  });

  test('not interactive: no positive tabIndex', () => {
    const { container } = render(
      <StatTile value="69.8" label="Days" />
    );
    const allElements = container.querySelectorAll('[tabindex]');
    allElements.forEach((el) => {
      const tabIndex = parseInt(el.getAttribute('tabindex') || '0', 10);
      expect(tabIndex).not.toBeGreaterThan(0);
    });
  });

  test('axe: zero violations — default state', async () => {
    const { container } = render(
      <StatTile value="69.8" label="Average days to complete claims" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — with trend', async () => {
    const { container } = render(
      <StatTile
        value="69.8"
        label="Days"
        trend="up"
        trendPositive
        trendValue="+5%"
        trendLabel="increased by 5 percent"
        context="As of June 2025"
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('StatTile — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(
      <StatTile value="69.8" label="Days" trend="up" trendPositive trendValue="+5%" />
    );
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(
      <StatTile value="69.8" label="Days" />
    );
    assertNoScriptInjection(container);
  });
});
