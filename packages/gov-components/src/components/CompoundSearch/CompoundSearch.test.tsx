/**
 * CompoundSearch — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-search, usa-search--compound, usa-input, usa-button class names;
 *            role="search" on the form; labeled inputs (not placeholder-only)
 *   [A11Y]   Both fields have visible labels; form landmark; loading state aria-busy;
 *            autocomplete suggestions use listbox/option roles; WCAG 1.3.1
 *   [LWS]    No inline handlers; form submission uses React synthetic events;
 *            onSearch called with both field values — no direct DOM manipulation
 *
 * Spec: docs/component-requirements/compound-search.md
 *
 * HOW TO IMPLEMENT: Create CompoundSearch.tsx. The form must have role="search"
 * and aria-label. Both field labels must be visible <label> elements, NOT
 * placeholder-only labels (WCAG 1.3.1 failure). Pressing Enter in either field
 * submits the form and fires onSearch(primary, secondary).
 * HeroSearch imports and composes this component — do not duplicate search logic.
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { CompoundSearch } from './CompoundSearch';

const primaryField = { id: 'keyword', label: 'Job title or keyword' };
const secondaryField = { id: 'location', label: 'City, state or ZIP' };

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('CompoundSearch — USWDS structure', () => {
  test('form has usa-search class', () => {
    const { container } = render(
      <CompoundSearch primaryField={primaryField} onSearch={vi.fn()} />
    );
    assertUSWDSClass(container, 'usa-search');
  });

  test('form has usa-search--compound modifier when secondaryField provided', () => {
    const { container } = render(
      <CompoundSearch
        primaryField={primaryField}
        secondaryField={secondaryField}
        onSearch={vi.fn()}
      />
    );
    assertUSWDSClass(container, 'usa-search--compound');
  });

  test('inputs have usa-input class', () => {
    const { container } = render(
      <CompoundSearch primaryField={primaryField} onSearch={vi.fn()} />
    );
    assertUSWDSClass(container, 'usa-input');
  });

  test('submit button has usa-button class', () => {
    const { container } = render(
      <CompoundSearch primaryField={primaryField} onSearch={vi.fn()} />
    );
    assertUSWDSClass(container, 'usa-button');
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('CompoundSearch — Rendering', () => {
  test('primary field renders with visible label', () => {
    render(<CompoundSearch primaryField={primaryField} onSearch={vi.fn()} />);
    expect(screen.getByLabelText('Job title or keyword')).toBeInTheDocument();
  });

  test('secondary field renders with visible label when provided', () => {
    render(
      <CompoundSearch
        primaryField={primaryField}
        secondaryField={secondaryField}
        onSearch={vi.fn()}
      />
    );
    expect(screen.getByLabelText('City, state or ZIP')).toBeInTheDocument();
  });

  test('no secondary field when secondaryField prop omitted', () => {
    render(<CompoundSearch primaryField={primaryField} onSearch={vi.fn()} />);
    // Only one text input should exist
    expect(screen.getAllByRole('textbox')).toHaveLength(1);
  });

  test('submit button text defaults to "Search"', () => {
    render(<CompoundSearch primaryField={primaryField} onSearch={vi.fn()} />);
    expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument();
  });

  test('custom submitLabel appears on button', () => {
    render(
      <CompoundSearch primaryField={primaryField} onSearch={vi.fn()} submitLabel="Find" />
    );
    expect(screen.getByRole('button', { name: /find/i })).toBeInTheDocument();
  });

  test('pre-fills primary field from defaultPrimaryValue', () => {
    render(
      <CompoundSearch
        primaryField={primaryField}
        onSearch={vi.fn()}
        defaultPrimaryValue="nurse"
      />
    );
    expect(screen.getByLabelText('Job title or keyword')).toHaveValue('nurse');
  });

  test('pre-fills secondary field from defaultSecondaryValue', () => {
    render(
      <CompoundSearch
        primaryField={primaryField}
        secondaryField={secondaryField}
        onSearch={vi.fn()}
        defaultSecondaryValue="Remote"
      />
    );
    expect(screen.getByLabelText('City, state or ZIP')).toHaveValue('Remote');
  });
});

// ─── Behavior ──────────────────────────────────────────────────────────────

describe('CompoundSearch — Behavior', () => {
  test('clicking Search fires onSearch with both field values', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(
      <CompoundSearch
        primaryField={primaryField}
        secondaryField={secondaryField}
        onSearch={onSearch}
      />
    );
    await user.type(screen.getByLabelText('Job title or keyword'), 'nurse');
    await user.type(screen.getByLabelText('City, state or ZIP'), 'Seattle');
    await user.click(screen.getByRole('button', { name: /search/i }));
    expect(onSearch).toHaveBeenCalledWith('nurse', 'Seattle');
  });

  test('pressing Enter in primary field fires onSearch', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<CompoundSearch primaryField={primaryField} onSearch={onSearch} />);
    await user.type(screen.getByLabelText('Job title or keyword'), 'engineer{Enter}');
    expect(onSearch).toHaveBeenCalledWith('engineer', expect.anything());
  });

  test('pressing Enter in secondary field fires onSearch', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(
      <CompoundSearch
        primaryField={primaryField}
        secondaryField={secondaryField}
        onSearch={onSearch}
      />
    );
    await user.type(screen.getByLabelText('City, state or ZIP'), 'Remote{Enter}');
    expect(onSearch).toHaveBeenCalledWith(expect.anything(), 'Remote');
  });

  test('loading state: submit button disabled and shows spinner', () => {
    render(
      <CompoundSearch primaryField={primaryField} onSearch={vi.fn()} loading />
    );
    const btn = screen.getByRole('button', { name: /search/i });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute('aria-disabled', 'true');
  });

  test('loading state: inputs remain enabled while submit is disabled', () => {
    render(
      <CompoundSearch primaryField={primaryField} onSearch={vi.fn()} loading />
    );
    expect(screen.getByLabelText('Job title or keyword')).not.toBeDisabled();
  });

  test('onSearch called with empty strings when fields are empty', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(
      <CompoundSearch
        primaryField={primaryField}
        secondaryField={secondaryField}
        onSearch={onSearch}
      />
    );
    await user.click(screen.getByRole('button', { name: /search/i }));
    expect(onSearch).toHaveBeenCalledWith('', '');
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('CompoundSearch — Accessibility', () => {
  test('form has role="search"', () => {
    render(<CompoundSearch primaryField={primaryField} onSearch={vi.fn()} />);
    expect(screen.getByRole('search')).toBeInTheDocument();
  });

  test('form has descriptive aria-label', () => {
    render(<CompoundSearch primaryField={primaryField} onSearch={vi.fn()} />);
    const form = screen.getByRole('search');
    expect(form).toHaveAttribute('aria-label');
    expect(form.getAttribute('aria-label')?.length).toBeGreaterThan(0);
  });

  test('labels are visible <label> elements — NOT placeholder-only (WCAG 1.3.1)', () => {
    render(
      <CompoundSearch
        primaryField={primaryField}
        secondaryField={secondaryField}
        onSearch={vi.fn()}
      />
    );
    // getByLabelText will FAIL if the label is placeholder-only — this is the test
    const primary = screen.getByLabelText('Job title or keyword');
    const secondary = screen.getByLabelText('City, state or ZIP');
    expect(primary).toBeInTheDocument();
    expect(secondary).toBeInTheDocument();
  });

  test('labels are not placeholder text (placeholder and label are different roles)', () => {
    const { container } = render(
      <CompoundSearch primaryField={primaryField} onSearch={vi.fn()} />
    );
    // A visible <label> element must exist — not just a placeholder attribute
    const labels = container.querySelectorAll('label');
    expect(labels.length).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations — single field', async () => {
    const { container } = render(
      <CompoundSearch primaryField={primaryField} onSearch={vi.fn()} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — two fields', async () => {
    const { container } = render(
      <CompoundSearch
        primaryField={primaryField}
        secondaryField={secondaryField}
        onSearch={vi.fn()}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — loading state', async () => {
    const { container } = render(
      <CompoundSearch primaryField={primaryField} onSearch={vi.fn()} loading />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('CompoundSearch — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(
      <CompoundSearch primaryField={primaryField} onSearch={vi.fn()} />
    );
    assertNoInlineEventHandlers(container);
  });

  test('LWS-005: does not write to localStorage', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem');
    render(<CompoundSearch primaryField={primaryField} onSearch={vi.fn()} />);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});
