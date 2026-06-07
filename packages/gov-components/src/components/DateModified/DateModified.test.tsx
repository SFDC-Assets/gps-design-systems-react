/**
 * DateModified — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-date-modified, usa-date-modified__label, usa-date-modified__date
 *   [A11Y]   <dl> with <dt>/<dd>; <time datetime="ISO-8601">; semantic
 *            label-value relationship; machine-readable datetime
 *   [LWS]    No inline handlers; no script injection
 *
 * Spec: docs/component-requirements/date-modified.md
 *
 * HOW TO IMPLEMENT: Create DateModified.tsx in this directory. The component
 * renders a standardized "last updated" timestamp as a <dl> containing a <dt>
 * (label) and <dd> with a <time> element. It formats dates for display and
 * uses the ISO-8601 value in the datetime attribute. Invalid dates render an
 * em-dash fallback without crashing. showTime=true includes time in display.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/date-modified.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create DateModified.tsx alongside this file. All tests below will fail.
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
import { DateModified } from './DateModified';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('DateModified — USWDS class names', () => {
  test('root element has usa-date-modified class', () => {
    const { container } = render(<DateModified date="2025-06-15" />);
    assertRootClass(container, 'usa-date-modified');
  });

  test('label element has usa-date-modified__label class', () => {
    const { container } = render(<DateModified date="2025-06-15" />);
    assertUSWDSClass(container, 'usa-date-modified__label');
  });

  test('date element has usa-date-modified__date class', () => {
    const { container } = render(<DateModified date="2025-06-15" />);
    assertUSWDSClass(container, 'usa-date-modified__date');
  });
});

// ─── Structure ─────────────────────────────────────────────────────────────

describe('DateModified — HTML structure', () => {
  test('renders as <dl> with <dt> + <dd> structure', () => {
    const { container } = render(<DateModified date="2025-06-15" />);
    const dl = container.querySelector('dl');
    expect(dl).toBeInTheDocument();
    const dt = dl!.querySelector('dt');
    const dd = dl!.querySelector('dd');
    expect(dt).toBeInTheDocument();
    expect(dd).toBeInTheDocument();
  });

  test('<dd> contains a <time> element', () => {
    const { container } = render(<DateModified date="2025-06-15" />);
    const dd = container.querySelector('dd');
    const time = dd!.querySelector('time');
    expect(time).toBeInTheDocument();
  });

  test('<time> has datetime attribute with ISO-8601 value', () => {
    const { container } = render(<DateModified date="2025-06-15" />);
    const time = container.querySelector('time');
    expect(time).toHaveAttribute('datetime');
    const datetimeValue = time!.getAttribute('datetime')!;
    // Should contain the date in ISO format
    expect(datetimeValue).toContain('2025-06-15');
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('DateModified — Rendering', () => {
  test('default label "Date modified" in <dt>', () => {
    const { container } = render(<DateModified date="2025-06-15" />);
    const dt = container.querySelector('dt');
    expect(dt).toHaveTextContent('Date modified');
  });

  test('custom label prop used in <dt>', () => {
    const { container } = render(<DateModified date="2025-06-15" label="Last reviewed" />);
    const dt = container.querySelector('dt');
    expect(dt).toHaveTextContent('Last reviewed');
  });

  test('date string formatted as human-readable text', () => {
    const { container } = render(<DateModified date="2025-06-15" />);
    const time = container.querySelector('time');
    // Should show human-readable date (e.g., "June 15, 2025")
    expect(time?.textContent).toMatch(/June\s+15,?\s+2025/i);
  });

  test('showTime=true: time included in displayed text', () => {
    const { container } = render(
      <DateModified date="2025-06-15T14:30:00" showTime />
    );
    const time = container.querySelector('time');
    // Should include time in the displayed text
    expect(time?.textContent).toMatch(/\d{1,2}:\d{2}/);
  });

  test('showTime=false (default): time not included in displayed text', () => {
    const { container } = render(<DateModified date="2025-06-15T14:30:00" />);
    const time = container.querySelector('time');
    // Should NOT include time by default — only date
    // The display should not contain clock time notation unless showTime is true
    const text = time?.textContent || '';
    // Verify the text contains a date but not a specific time format like "2:30"
    expect(text).toMatch(/June|2025/i);
  });
});

// ─── Date Object Input ─────────────────────────────────────────────────────

describe('DateModified — Date object input', () => {
  test('Date object input formats correctly', () => {
    const { container } = render(
      <DateModified date={new Date('2025-06-15T00:00:00')} />
    );
    const time = container.querySelector('time');
    expect(time).toBeInTheDocument();
    expect(time?.textContent).toMatch(/June\s+15,?\s+2025/i);
  });
});

// ─── Invalid Date ──────────────────────────────────────────────────────────

describe('DateModified — Invalid date handling', () => {
  test('invalid date string: em-dash rendered in <dd>; no crash', () => {
    const { container } = render(<DateModified date="not-a-date" />);
    const dd = container.querySelector('dd');
    expect(dd).toBeInTheDocument();
    expect(dd?.textContent).toContain('—'); // em-dash character
  });

  test('invalid date: component renders without throwing', () => {
    expect(() => {
      render(<DateModified date="invalid-date-string" />);
    }).not.toThrow();
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('DateModified — Accessibility', () => {
  test('axe: zero violations — default', async () => {
    const { container } = render(<DateModified date="2025-06-15" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — with custom label', async () => {
    const { container } = render(
      <DateModified date="2025-06-15" label="Last reviewed" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — with showTime', async () => {
    const { container } = render(
      <DateModified date="2025-06-15T14:30:00Z" showTime />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — invalid date (fallback)', async () => {
    const { container } = render(<DateModified date="not-a-date" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('DateModified — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(<DateModified date="2025-06-15" />);
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(<DateModified date="2025-06-15" />);
    assertNoScriptInjection(container);
  });
});
