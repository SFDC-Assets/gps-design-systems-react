/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */

export interface TableHeader {
  title: string;
  field?: string;
  sortable?: boolean;
}

export interface TableCell {
  value: string;
  /** When present, this cell renders as a <th scope="row"> */
  scope?: string;
}

export type SortDirection = 'ascending' | 'descending';

export interface SortChangeDetail {
  field: string;
  direction: SortDirection;
}

export interface TableProps {
  caption?: string;
  headers?: TableHeader[];
  rows?: TableCell[][];
  scrollable?: boolean;
  bordered?: boolean;
  striped?: boolean;
  stacked?: boolean;
  stackedHeader?: boolean;
  sortable?: boolean;
  sortField?: string;
  sortDirection?: SortDirection;
  onSortChange?: (detail: SortChangeDetail) => void;
}

export function Table({
  caption = '',
  headers = [],
  rows = [],
  scrollable = false,
  bordered = false,
  striped = false,
  stacked = false,
  stackedHeader = false,
  sortable = false,
  sortField = '',
  sortDirection = 'ascending',
  onSortChange,
}: TableProps) {
  const currentDirection: SortDirection =
    sortDirection === 'descending' ? 'descending' : 'ascending';

  const computedHeaders = headers.map((h, i) => {
    const isSortable = sortable && !!h.sortable;
    const ariaSort: 'ascending' | 'descending' | 'none' | undefined = isSortable
      ? h.field === sortField
        ? currentDirection
        : 'none'
      : undefined;
    return { ...h, key: i, isSortable, ariaSort };
  });

  const computedRows = rows.map((row, ri) =>
    row.map((cell, ci) => ({
      ...cell,
      key: `${ri}-${ci}`,
      isHeader: !!cell.scope,
      dataLabel: headers[ci]?.title ?? '',
    }))
  );

  function handleSortClick(field: string) {
    const direction: SortDirection =
      field === sortField && currentDirection === 'ascending'
        ? 'descending'
        : 'ascending';
    onSortChange?.({ field, direction });
  }

  const tableClassName = [
    'usa-table',
    bordered ? 'usa-table--bordered' : '',
    striped ? 'usa-table--striped' : '',
    stacked ? 'usa-table--stacked' : '',
    stackedHeader ? 'usa-table--stacked-header' : '',
    sortable ? 'usa-table--sortable' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const tableEl = (
    <table className={tableClassName}>
      {caption && <caption>{caption}</caption>}
      <thead>
        <tr>
          {computedHeaders.map((header) => (
            <th
              key={header.key}
              scope="col"
              role={header.isSortable ? 'columnheader' : undefined}
              {...(header.isSortable ? { 'data-sortable': '' } : {})}
              aria-sort={header.ariaSort}
            >
              {header.isSortable ? (
                <button
                  type="button"
                  data-field={header.field}
                  onClick={() => handleSortClick(header.field ?? '')}
                >
                  {header.title}
                </button>
              ) : (
                header.title
              )}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {computedRows.map((cells, ri) => (
          <tr key={ri}>
            {cells.map((cell) =>
              cell.isHeader ? (
                <th key={cell.key} scope="row">
                  {cell.value}
                </th>
              ) : (
                <td key={cell.key} data-label={cell.dataLabel}>
                  {cell.value}
                </td>
              )
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );

  const announcementRegion = sortable ? (
    <div
      className="usa-table__announcement-region usa-sr-only"
      aria-live="polite"
      aria-atomic="true"
    />
  ) : null;

  if (scrollable) {
    return (
      <>
        <div
          className="usa-table-container--scrollable"
          tabIndex={0}
          role="region"
          aria-label={caption || 'Scrollable table'}
        >
          {tableEl}
        </div>
        {announcementRegion}
      </>
    );
  }

  if (sortable) {
    return (
      <>
        {tableEl}
        {announcementRegion}
      </>
    );
  }

  return tableEl;
}
