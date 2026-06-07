/**
 * ExpandableAlert — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-alert, usa-alert--{severity}, usa-alert--expandable,
 *            usa-alert__expand-toggle, usa-alert__detail
 *   [A11Y]   aria-expanded; aria-controls; focus management on expand/collapse;
 *            severity icon aria-hidden; WCAG 2.1 AA (axe-core)
 *   [LWS]    LWS-001 no inline handlers; LWS-006 no script injection
 *
 * Spec: docs/component-requirements/expandable-alert.md
 *
 * HOW TO IMPLEMENT: Create ExpandableAlert.tsx in this directory. The component
 * renders a USWDS Alert with severity styling that can expand/collapse to reveal
 * additional detail content. Heading and summary are always visible; children
 * are hidden behind a toggle button. Focus moves to detail panel on expand and
 * returns to toggle on collapse.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/expandable-alert.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create ExpandableAlert.tsx alongside this file. All tests below will fail.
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
import { ExpandableAlert } from './ExpandableAlert';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('ExpandableAlert — USWDS class names', () => {
  test('root element has usa-alert class', () => {
    const { container } = render(
      <ExpandableAlert heading="Check" severity="warning">
        Details
      </ExpandableAlert>
    );
    assertRootClass(container, 'usa-alert');
  });

  test('severity modifier usa-alert--warning applied', () => {
    const { container } = render(
      <ExpandableAlert heading="Warning" severity="warning">
        Details
      </ExpandableAlert>
    );
    assertUSWDSClass(container, 'usa-alert--warning');
  });

  test('severity modifier usa-alert--error applied', () => {
    const { container } = render(
      <ExpandableAlert heading="Error" severity="error">
        Details
      </ExpandableAlert>
    );
    assertUSWDSClass(container, 'usa-alert--error');
  });

  test('severity modifier usa-alert--success applied', () => {
    const { container } = render(
      <ExpandableAlert heading="Success" severity="success">
        Details
      </ExpandableAlert>
    );
    assertUSWDSClass(container, 'usa-alert--success');
  });

  test('severity modifier usa-alert--info applied', () => {
    const { container } = render(
      <ExpandableAlert heading="Info" severity="info">
        Details
      </ExpandableAlert>
    );
    assertUSWDSClass(container, 'usa-alert--info');
  });

  test('expandable modifier usa-alert--expandable applied', () => {
    const { container } = render(
      <ExpandableAlert heading="Alert" severity="info">
        Details
      </ExpandableAlert>
    );
    assertUSWDSClass(container, 'usa-alert--expandable');
  });

  test('toggle button has usa-alert__expand-toggle class', () => {
    const { container } = render(
      <ExpandableAlert heading="Alert" severity="info">
        Details
      </ExpandableAlert>
    );
    assertUSWDSClass(container, 'usa-alert__expand-toggle');
  });

  test('detail panel has usa-alert__detail class when expanded', () => {
    const { container } = render(
      <ExpandableAlert heading="Alert" severity="info" defaultOpen>
        Details here
      </ExpandableAlert>
    );
    assertUSWDSClass(container, 'usa-alert__detail');
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('ExpandableAlert — Rendering', () => {
  test('heading is always visible', () => {
    render(
      <ExpandableAlert heading="Check your information" severity="warning">
        Details here
      </ExpandableAlert>
    );
    expect(screen.getByText('Check your information')).toBeInTheDocument();
  });

  test('children hidden on mount when defaultOpen=false', () => {
    render(
      <ExpandableAlert heading="Alert" severity="warning" defaultOpen={false}>
        Hidden detail content
      </ExpandableAlert>
    );
    expect(screen.queryByText('Hidden detail content')).not.toBeVisible();
  });

  test('children visible when defaultOpen=true', () => {
    render(
      <ExpandableAlert heading="Alert" severity="warning" defaultOpen={true}>
        Visible detail content
      </ExpandableAlert>
    );
    expect(screen.getByText('Visible detail content')).toBeVisible();
  });

  test('summary text visible in both collapsed and expanded states', async () => {
    const user = userEvent.setup();
    render(
      <ExpandableAlert
        heading="Issue"
        severity="warning"
        summary="Your application has an issue."
      >
        Detailed instructions here
      </ExpandableAlert>
    );
    // Visible when collapsed
    expect(screen.getByText('Your application has an issue.')).toBeVisible();

    // Click to expand
    const toggle = screen.getByRole('button', { name: /more information/i });
    await user.click(toggle);

    // Still visible when expanded
    expect(screen.getByText('Your application has an issue.')).toBeVisible();
  });

  test('"More information" label shown when collapsed', () => {
    render(
      <ExpandableAlert heading="Alert" severity="info">
        Details
      </ExpandableAlert>
    );
    expect(screen.getByRole('button', { name: /more information/i })).toBeInTheDocument();
  });
});

// ─── Behavior / Interactions ───────────────────────────────────────────────

describe('ExpandableAlert — Interactions', () => {
  test('click toggle: children visible and aria-expanded="true"', async () => {
    const user = userEvent.setup();
    render(
      <ExpandableAlert heading="Alert" severity="warning">
        Detail content
      </ExpandableAlert>
    );
    const toggle = screen.getByRole('button', { name: /more information/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await user.click(toggle);

    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Detail content')).toBeVisible();
  });

  test('click toggle shows "Less information" label when expanded', async () => {
    const user = userEvent.setup();
    render(
      <ExpandableAlert heading="Alert" severity="info">
        Details
      </ExpandableAlert>
    );
    const toggle = screen.getByRole('button', { name: /more information/i });
    await user.click(toggle);

    expect(screen.getByRole('button', { name: /less information/i })).toBeInTheDocument();
  });

  test('click toggle again: children hidden; aria-expanded="false"; "More information" label', async () => {
    const user = userEvent.setup();
    render(
      <ExpandableAlert heading="Alert" severity="info">
        Details
      </ExpandableAlert>
    );
    const toggle = screen.getByRole('button', { name: /more information/i });
    await user.click(toggle); // expand
    await user.click(screen.getByRole('button', { name: /less information/i })); // collapse

    const collapseBtn = screen.getByRole('button', { name: /more information/i });
    expect(collapseBtn).toHaveAttribute('aria-expanded', 'false');
  });

  test('onToggle(true) fires on expand', async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    render(
      <ExpandableAlert heading="Alert" severity="info" onToggle={onToggle}>
        Details
      </ExpandableAlert>
    );
    await user.click(screen.getByRole('button', { name: /more information/i }));
    expect(onToggle).toHaveBeenCalledWith(true);
  });

  test('onToggle(false) fires on collapse', async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    render(
      <ExpandableAlert heading="Alert" severity="info" onToggle={onToggle} defaultOpen>
        Details
      </ExpandableAlert>
    );
    await user.click(screen.getByRole('button', { name: /less information/i }));
    expect(onToggle).toHaveBeenCalledWith(false);
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('ExpandableAlert — Accessibility', () => {
  test('toggle button has aria-expanded="false" initially when collapsed', () => {
    render(
      <ExpandableAlert heading="Alert" severity="info">
        Details
      </ExpandableAlert>
    );
    const toggle = screen.getByRole('button', { name: /more information/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  test('toggle button has aria-controls pointing to detail panel id', () => {
    const { container } = render(
      <ExpandableAlert heading="Alert" severity="info" defaultOpen>
        Details
      </ExpandableAlert>
    );
    const toggle = screen.getByRole('button', { name: /less information/i });
    const controlsId = toggle.getAttribute('aria-controls');
    expect(controlsId).toBeTruthy();
    const panel = container.querySelector(`#${controlsId}`);
    expect(panel).not.toBeNull();
  });

  test('focus moves to detail panel on expand', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <ExpandableAlert heading="Alert" severity="info">
        Details
      </ExpandableAlert>
    );
    const toggle = screen.getByRole('button', { name: /more information/i });
    await user.click(toggle);

    const controlsId = toggle.getAttribute('aria-controls');
    const panel = container.querySelector(`#${controlsId}`);
    expect(document.activeElement).toBe(panel);
  });

  test('focus returns to toggle on collapse', async () => {
    const user = userEvent.setup();
    render(
      <ExpandableAlert heading="Alert" severity="info" defaultOpen>
        Details
      </ExpandableAlert>
    );
    const toggle = screen.getByRole('button', { name: /less information/i });
    await user.click(toggle);

    expect(document.activeElement).toBe(screen.getByRole('button', { name: /more information/i }));
  });

  test('severity icon has aria-hidden="true"', () => {
    const { container } = render(
      <ExpandableAlert heading="Alert" severity="warning">
        Details
      </ExpandableAlert>
    );
    const icon = container.querySelector('.usa-icon, [data-testid="severity-icon"], svg');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
  });

  test('axe: zero violations — collapsed state', async () => {
    const { container } = render(
      <ExpandableAlert heading="Check info" severity="warning">
        Detailed instructions for resolution.
      </ExpandableAlert>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — expanded state', async () => {
    const { container } = render(
      <ExpandableAlert heading="Check info" severity="warning" defaultOpen>
        Detailed instructions for resolution.
      </ExpandableAlert>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('ExpandableAlert — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(
      <ExpandableAlert heading="Alert" severity="info">
        Content
      </ExpandableAlert>
    );
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(
      <ExpandableAlert heading="Alert" severity="info">
        Content
      </ExpandableAlert>
    );
    assertNoScriptInjection(container);
  });
});
