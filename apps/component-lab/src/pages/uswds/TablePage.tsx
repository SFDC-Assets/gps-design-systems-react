import { useState } from 'react';
import { Table } from '@sfgps-ds/react-uswds';
import type { TableHeader, TableCell, SortDirection } from '@sfgps-ds/react-uswds';

const HEADERS: TableHeader[] = [
  { title: 'Name', field: 'name', sortable: true },
  { title: 'Role', field: 'role', sortable: true },
  { title: 'Location', field: 'location', sortable: false },
];

const ROWS: TableCell[][] = [
  [{ value: 'Alice', scope: 'row' }, { value: 'Engineer' }, { value: 'New York' }],
  [{ value: 'Bob', scope: 'row' }, { value: 'Designer' }, { value: 'Chicago' }],
  [{ value: 'Carol', scope: 'row' }, { value: 'Manager' }, { value: 'San Francisco' }],
];

export default function TablePage() {
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('ascending');

  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Table</h1>

      <h2>Standard table</h2>
      <Table headers={HEADERS} rows={ROWS} />

      <h2 style={{ marginTop: '32px' }}>Scrollable table</h2>
      <Table headers={HEADERS} rows={ROWS} scrollable />

      <h2 style={{ marginTop: '32px' }}>Sortable table</h2>
      <Table
        headers={HEADERS}
        rows={ROWS}
        sortable
        sortField={sortField}
        sortDirection={sortDirection}
        onSortChange={(detail) => {
          setSortField(detail.field);
          setSortDirection(detail.direction);
        }}
      />
    </main>
  );
}
