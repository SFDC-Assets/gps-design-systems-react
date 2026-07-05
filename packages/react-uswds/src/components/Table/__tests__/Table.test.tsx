/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen, fireEvent } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Table } from '../Table';
import type { TableHeader, TableCell } from '../Table';

const HEADERS: TableHeader[] = [
  { title: 'Name', field: 'name', sortable: true },
  { title: 'Age', field: 'age', sortable: true },
  { title: 'City', field: 'city' },
];

const ROWS: TableCell[][] = [
  [{ value: 'Alice' }, { value: '30' }, { value: 'Austin' }],
  [{ value: 'Bob' }, { value: '25' }, { value: 'Boston' }],
];

describe('Table', () => {
  it('renders without crashing', () => {
    render(<Table />);
    expect(document.querySelector('.usa-table')).toBeInTheDocument();
  });

  it('has the usa-table class', () => {
    render(<Table headers={HEADERS} rows={ROWS} />);
    expect(document.querySelector('.usa-table')).toBeInTheDocument();
  });

  it('renders column headers', () => {
    render(<Table headers={HEADERS} rows={ROWS} />);
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Age')).toBeInTheDocument();
    expect(screen.getByText('City')).toBeInTheDocument();
  });

  it('renders row data', () => {
    render(<Table headers={HEADERS} rows={ROWS} />);
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
  });

  it('renders a caption when provided', () => {
    render(<Table caption="People table" headers={HEADERS} rows={ROWS} />);
    expect(screen.getByText('People table')).toBeInTheDocument();
  });

  it('renders sort buttons for sortable columns', () => {
    render(<Table headers={HEADERS} rows={ROWS} sortable sortField="name" />);
    // Name and Age are sortable; City is not
    const nameBtn = screen.getByRole('button', { name: 'Name' });
    expect(nameBtn).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Age' })).toBeInTheDocument();
  });

  it('sets aria-sort on the active sort column', () => {
    render(
      <Table
        headers={HEADERS}
        rows={ROWS}
        sortable
        sortField="name"
        sortDirection="ascending"
      />
    );
    const nameTh = screen.getByRole('button', { name: 'Name' }).closest('th');
    expect(nameTh).toHaveAttribute('aria-sort', 'ascending');
  });

  it('fires onSortChange when a sortable header is clicked', () => {
    const onSortChange = vi.fn();
    render(
      <Table
        headers={HEADERS}
        rows={ROWS}
        sortable
        sortField="name"
        sortDirection="ascending"
        onSortChange={onSortChange}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: 'Name' }));
    expect(onSortChange).toHaveBeenCalledWith({
      field: 'name',
      direction: 'descending',
    });
  });

  it('fires onSortChange with ascending when clicking a different column', () => {
    const onSortChange = vi.fn();
    render(
      <Table
        headers={HEADERS}
        rows={ROWS}
        sortable
        sortField="name"
        sortDirection="ascending"
        onSortChange={onSortChange}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: 'Age' }));
    expect(onSortChange).toHaveBeenCalledWith({
      field: 'age',
      direction: 'ascending',
    });
  });

  it('wraps in scrollable container when scrollable=true', () => {
    render(<Table headers={HEADERS} rows={ROWS} scrollable />);
    expect(
      document.querySelector('.usa-table-container--scrollable')
    ).toBeInTheDocument();
  });

  // USWDS requires tabindex="0" on the scrollable container so keyboard users
  // can scroll it. Ref: uswds3.13/packages/usa-table (scrollable pattern).
  it('[USWDS] scrollable container has tabindex="0" for keyboard scrolling', () => {
    render(<Table headers={HEADERS} rows={ROWS} scrollable />);
    expect(
      document.querySelector('.usa-table-container--scrollable')
    ).toHaveAttribute('tabindex', '0');
  });

  // ── SC 4.1.2(i) A11Y-3: scrollable container must have an accessible name ──
  // tabIndex={0} puts the element in the tab order. WCAG SC 4.1.2 requires every
  // keyboard-focusable UI component to have an accessible name so AT users know
  // what they have focused. Without role="region" + aria-label, screen readers
  // announce a generic unnamed element.
  // WCAG SC 4.1.2 (Name) — Level A.

  it('[A11Y-3] scrollable container has role="region" for landmark semantics', () => {
    render(<Table headers={HEADERS} rows={ROWS} scrollable caption="People table" />);
    expect(
      document.querySelector('.usa-table-container--scrollable')
    ).toHaveAttribute('role', 'region');
  });

  it('[A11Y-3] scrollable container has an accessible name via aria-label', () => {
    render(<Table headers={HEADERS} rows={ROWS} scrollable caption="People table" />);
    const container = document.querySelector('.usa-table-container--scrollable');
    expect(container).toHaveAttribute('aria-label');
    expect(container!.getAttribute('aria-label')).toBeTruthy();
  });

  it('[A11Y-3] scrollable container aria-label falls back when caption is omitted', () => {
    render(<Table headers={HEADERS} rows={ROWS} scrollable />);
    const container = document.querySelector('.usa-table-container--scrollable');
    expect(container).toHaveAttribute('aria-label');
    expect(container!.getAttribute('aria-label')).toBeTruthy();
  });

  it('adds usa-table--striped when striped=true', () => {
    render(<Table striped />);
    expect(document.querySelector('.usa-table--striped')).toBeInTheDocument();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <Table headers={HEADERS} rows={ROWS} caption="User data" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('adds usa-table--bordered when bordered=true', () => {
    render(<Table bordered />);
    expect(document.querySelector('.usa-table--bordered')).toBeInTheDocument();
  });

  it('adds usa-table--stacked when stacked=true', () => {
    render(<Table stacked />);
    expect(document.querySelector('.usa-table--stacked')).toBeInTheDocument();
  });

  it('adds usa-table--stacked-header when stackedHeader=true', () => {
    render(<Table stackedHeader />);
    expect(
      document.querySelector('.usa-table--stacked-header')
    ).toBeInTheDocument();
  });

  it('sets data-label on data cells matching their column header title', () => {
    render(<Table headers={HEADERS} rows={ROWS} />);
    const cells = document.querySelectorAll('td');
    expect(cells[0]).toHaveAttribute('data-label', 'Name');
  });

  // ── USWDS TBL-1: data-sortable must be a boolean attribute (no value) ────
  // USWDS JS checks attribute presence, not value.
  // Ref: packages/usa-table/src/usa-table--sortable/usa-table--sortable.twig line 12

  it('[TBL-1] sortable column th has data-sortable as a boolean attribute (no value)', () => {
    render(<Table headers={HEADERS} rows={ROWS} sortable sortField="name" />);
    const nameTh = screen.getByRole('button', { name: 'Name' }).closest('th');
    // Boolean attribute: getAttribute returns "" (empty string), not "true"
    expect(nameTh).toHaveAttribute('data-sortable');
    expect(nameTh!.getAttribute('data-sortable')).toBe('');
  });

  // ── USWDS TBL-2: sortable <th> must have role="columnheader" ─────────────
  // Required for AT to correctly announce column sort controls.
  // Ref: packages/usa-table/src/usa-table--sortable/usa-table--sortable.twig lines 12-15

  it('[TBL-2] sortable column header has role="columnheader"', () => {
    render(<Table headers={HEADERS} rows={ROWS} sortable sortField="name" />);
    const nameTh = screen.getByRole('button', { name: 'Name' }).closest('th');
    expect(nameTh).toHaveAttribute('role', 'columnheader');
  });

  // ── USWDS TBL-3: sortable table must have aria-live announcement region ──
  // Required for WCAG 4.1.3 (Status Messages): sort operations must be announced
  // to screen readers.
  // Ref: packages/usa-table/src/usa-table--sortable/usa-table--sortable.twig lines 92-94

  it('[TBL-3] sortable table renders an aria-live="polite" announcement region', () => {
    render(<Table headers={HEADERS} rows={ROWS} sortable sortField="name" />);
    const region = document.querySelector('.usa-table__announcement-region');
    expect(region).toBeInTheDocument();
    expect(region).toHaveAttribute('aria-live', 'polite');
  });

  it('[TBL-3] announcement region has usa-sr-only class', () => {
    render(<Table headers={HEADERS} rows={ROWS} sortable sortField="name" />);
    const region = document.querySelector('.usa-table__announcement-region');
    expect(region).toHaveClass('usa-sr-only');
  });

  it("sets aria-sort='none' on inactive sortable columns", () => {
    render(
      <Table
        headers={HEADERS}
        rows={ROWS}
        sortable
        sortField="name"
        sortDirection="ascending"
      />
    );
    const ageTh = screen.getByRole('button', { name: 'Age' }).closest('th');
    expect(ageTh).toHaveAttribute('aria-sort', 'none');
  });
});
