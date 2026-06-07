/**
 * SummaryList — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-summary-list, usa-summary-list__row, __key, __value, __actions
 *   [A11Y]   dl/dt/dd semantics; unique "Change [key]" accessible names;
 *            heading level; empty value placeholder; keyboard operability
 *   [LWS]    No inline handlers; value content treated as text/ReactNode safely
 *
 * Spec: docs/component-requirements/summary-list.md
 *
 * HOW TO IMPLEMENT: Create SummaryList.tsx. Renders a <dl> of key-value rows.
 * Each row with a changeHref must have a "Change" link whose aria-label uniquely
 * identifies which field it changes — this is the primary accessibility constraint.
 */

import { render, screen } from '@testing-library/react';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { SummaryList } from './SummaryList';

const basicRows = [
  { key: 'Full name', value: 'Jane Smith' },
  { key: 'Email address', value: 'jane@example.gov' },
];

const rowsWithChange = [
  { key: 'Full name', value: 'Jane Smith', changeHref: '/step-1' },
  { key: 'Date of birth', value: 'June 15, 1985', changeHref: '/step-2' },
];

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('SummaryList — USWDS structure', () => {
  test('root has usa-summary-list class', () => {
    const { container } = render(<SummaryList rows={basicRows} />);
    assertUSWDSClass(container, 'usa-summary-list');
  });

  test('each row has usa-summary-list__row class', () => {
    const { container } = render(<SummaryList rows={basicRows} />);
    const rows = container.querySelectorAll('.usa-summary-list__row');
    expect(rows).toHaveLength(2);
  });

  test('key cell has usa-summary-list__key class', () => {
    const { container } = render(<SummaryList rows={basicRows} />);
    assertUSWDSClass(container, 'usa-summary-list__key');
  });

  test('value cell has usa-summary-list__value class', () => {
    const { container } = render(<SummaryList rows={basicRows} />);
    assertUSWDSClass(container, 'usa-summary-list__value');
  });

  test('Change link cell has usa-summary-list__actions class', () => {
    const { container } = render(<SummaryList rows={rowsWithChange} />);
    assertUSWDSClass(container, 'usa-summary-list__actions');
  });

  test('optional heading renders at the specified level', () => {
    const { container } = render(
      <SummaryList rows={basicRows} heading="Your contact details" headingLevel={3} />
    );
    const heading = container.querySelector('h3');
    expect(heading).not.toBeNull();
    expect(heading?.textContent).toBe('Your contact details');
  });

  test('no heading element when heading prop omitted', () => {
    const { container } = render(<SummaryList rows={basicRows} />);
    expect(container.querySelector('h1, h2, h3, h4')).toBeNull();
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('SummaryList — Rendering', () => {
  test('renders a <dl> element', () => {
    const { container } = render(<SummaryList rows={basicRows} />);
    expect(container.querySelector('dl')).not.toBeNull();
  });

  test('key text rendered in <dt>', () => {
    render(<SummaryList rows={basicRows} />);
    const dt = screen.getByText('Full name');
    expect(dt.tagName.toLowerCase()).toBe('dt');
  });

  test('value text rendered in <dd>', () => {
    render(<SummaryList rows={basicRows} />);
    const dd = screen.getByText('Jane Smith');
    expect(dd.tagName.toLowerCase()).toBe('dd');
  });

  test('Change link renders when changeHref provided', () => {
    render(<SummaryList rows={rowsWithChange} />);
    const links = screen.getAllByRole('link', { name: /change/i });
    expect(links).toHaveLength(2);
  });

  test('Change link href is correct', () => {
    render(<SummaryList rows={rowsWithChange} />);
    const links = screen.getAllByRole('link', { name: /change full name/i });
    expect(links[0]).toHaveAttribute('href', '/step-1');
  });

  test('no Change link when changeHref omitted', () => {
    render(<SummaryList rows={basicRows} />);
    expect(screen.queryAllByRole('link')).toHaveLength(0);
  });

  test('empty value renders em-dash placeholder', () => {
    const { container } = render(
      <SummaryList rows={[{ key: 'Phone', value: '' }]} />
    );
    const dd = container.querySelector('dd');
    expect(dd?.textContent?.trim()).toBe('—');
  });

  test('ReactNode value renders correctly', () => {
    const rows = [{ key: 'Address', value: <span data-testid="addr">123 Main St</span> }];
    render(<SummaryList rows={rows} />);
    expect(screen.getByTestId('addr')).toBeInTheDocument();
  });

  test('bordered variant: rows have a border class (default true)', () => {
    const { container } = render(<SummaryList rows={basicRows} bordered />);
    const rows = container.querySelectorAll('.usa-summary-list__row');
    rows.forEach((row) => {
      expect(row.classList.toString()).toMatch(/border|bordered/);
    });
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('SummaryList — Accessibility', () => {
  test('Change links have unique accessible names including the field key', () => {
    render(<SummaryList rows={rowsWithChange} />);
    const nameLink = screen.getByRole('link', { name: /change full name/i });
    const dobLink = screen.getByRole('link', { name: /change date of birth/i });
    expect(nameLink).toBeInTheDocument();
    expect(dobLink).toBeInTheDocument();
  });

  test('multiple Change links are distinguishable — no two have the same accessible name', () => {
    render(<SummaryList rows={rowsWithChange} />);
    const links = screen.getAllByRole('link');
    const names = links.map((l) => l.getAttribute('aria-label') ?? l.textContent ?? '');
    const unique = new Set(names);
    expect(unique.size).toBe(names.length);
  });

  test('custom changeLabel uses key for accessible name', () => {
    const rows = [{ key: 'Email', value: 'j@e.gov', changeHref: '/email', changeLabel: 'Update' }];
    render(<SummaryList rows={rows} />);
    // The accessible name should still reference the key even with custom label text
    const link = screen.getByRole('link', { name: /Update.*Email|Email.*Update/i });
    expect(link).toBeInTheDocument();
  });

  test('axe: zero violations — basic rows', async () => {
    const { container } = render(<SummaryList rows={basicRows} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — rows with Change links', async () => {
    const { container } = render(<SummaryList rows={rowsWithChange} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — with heading', async () => {
    const { container } = render(
      <SummaryList rows={basicRows} heading="Your details" headingLevel={2} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('SummaryList — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(<SummaryList rows={rowsWithChange} />);
    assertNoInlineEventHandlers(container);
  });
});
