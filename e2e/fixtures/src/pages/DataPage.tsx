/*
 * Copyright (c) 2026, salesforce.com, inc.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { useState } from 'react';
import {
  Select,
  ComboBox,
  Button,
  ButtonGroup,
  Table,
  Tag,
  Pagination,
  SidePanel,
  Tooltip,
  Breadcrumb,
} from '@sfgps-ds/react-uswds';
import type { SortDirection } from '@sfgps-ds/react-uswds';

const CYCLE_OPTIONS = [
  { value: '', label: '- Select -' },
  { value: '2026', label: '2026' },
  { value: '2024', label: '2024' },
  { value: '2022', label: '2022' },
  { value: '2020', label: '2020' },
];

const AGENCY_OPTIONS = [
  { value: 'dod', label: 'Department of Defense' },
  { value: 'doe', label: 'Department of Energy' },
  { value: 'doi', label: 'Department of the Interior' },
  { value: 'doj', label: 'Department of Justice' },
  { value: 'dol', label: 'Department of Labor' },
  { value: 'dos', label: 'Department of State' },
  { value: 'dot', label: 'Department of Transportation' },
  { value: 'ed', label: 'Department of Education' },
  { value: 'hhs', label: 'Department of Health & Human Services' },
  { value: 'va', label: 'Department of Veterans Affairs' },
];

const TABLE_HEADERS = [
  { title: 'Candidate', field: 'candidate', sortable: true },
  { title: 'Party', field: 'party', sortable: true },
  { title: 'State', field: 'state', sortable: true },
  { title: 'Raised', field: 'raised', sortable: true },
  { title: 'Spent', field: 'spent', sortable: true },
];

const TABLE_ROWS = [
  [{ value: 'Martinez, Elena', scope: 'row' }, { value: 'D' }, { value: 'CA' }, { value: '$4,250,000' }, { value: '$3,800,000' }],
  [{ value: 'Johnson, Robert', scope: 'row' }, { value: 'R' }, { value: 'TX' }, { value: '$3,900,000' }, { value: '$3,100,000' }],
  [{ value: 'Williams, Sarah', scope: 'row' }, { value: 'D' }, { value: 'NY' }, { value: '$3,450,000' }, { value: '$2,900,000' }],
  [{ value: 'Chen, David', scope: 'row' }, { value: 'R' }, { value: 'FL' }, { value: '$2,800,000' }, { value: '$2,400,000' }],
  [{ value: 'Thompson, Lisa', scope: 'row' }, { value: 'D' }, { value: 'IL' }, { value: '$2,100,000' }, { value: '$1,850,000' }],
  [{ value: 'Brown, Michael', scope: 'row' }, { value: 'R' }, { value: 'OH' }, { value: '$1,750,000' }, { value: '$1,500,000' }],
];

const GLOSSARY_TERMS = [
  { term: 'Raised', definition: 'Total contributions received by a candidate during the reporting period, including individual contributions, PAC contributions, and self-funding.' },
  { term: 'Spent', definition: 'Total disbursements made by a candidate committee, including operating expenditures, transfers, and loan repayments.' },
  { term: 'PAC', definition: 'Political Action Committee. An organization that pools campaign contributions from members and donates those funds to campaigns.' },
  { term: 'Cycle', definition: 'A two-year election cycle. Federal elections occur in even-numbered years.' },
  { term: 'Filing', definition: 'The official disclosure report submitted to the FEC detailing a committee\'s financial activity.' },
];

export default function DataPage() {
  const [cycle, setCycle] = useState('2026');
  const [agency, setAgency] = useState('');
  const [agencyLabel, setAgencyLabel] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [panelOpen, setPanelOpen] = useState(false);
  const [sortField, setSortField] = useState('raised');
  const [sortDirection, setSortDirection] = useState<SortDirection>('descending');

  const breadcrumbItems = [
    { label: 'Home', href: '/home' },
    { label: 'Data Explorer', current: true },
  ];

  const segmentedButtons = [
    { label: 'Raised', variant: 'default' as const },
    { label: 'Spent', variant: 'outline' as const },
  ];

  return (
    <div className="grid-container">
      <Breadcrumb items={breadcrumbItems} />

      <h1>Data Explorer</h1>

      <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-end', flexWrap: 'wrap', marginBottom: '24px' }}>
        <div style={{ minWidth: '200px' }}>
          <Select
            fieldName="cycle"
            label="Election cycle"
            options={CYCLE_OPTIONS}
            value={cycle}
            onChange={setCycle}
          />
        </div>
        <div style={{ minWidth: '280px' }}>
          <ComboBox
            fieldName="agency"
            label="Agency"
            options={AGENCY_OPTIONS}
            value={agency}
            onChange={(val, label) => { setAgency(val); setAgencyLabel(label); }}
          />
        </div>
        <Button variant="default" label="Apply filters" />
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <Tag label={`Cycle: ${cycle}`} />
        {agency && <Tag label={`Agency: ${agencyLabel}`} />}
      </div>

      <div style={{ marginBottom: '16px' }}>
        <ButtonGroup items={segmentedButtons} segmented />
      </div>

      <Tooltip label="Data sourced from FEC filings, updated quarterly" position="top">
        <span style={{ cursor: 'help', textDecoration: 'underline dotted' }}>
          Campaign finance data
        </span>
      </Tooltip>

      <div style={{ marginTop: '16px' }}>
        <Table
          caption="Campaign finance summary"
          headers={TABLE_HEADERS}
          rows={TABLE_ROWS}
          sortable
          sortField={sortField}
          sortDirection={sortDirection}
          onSortChange={(detail) => {
            setSortField(detail.field);
            setSortDirection(detail.direction);
          }}
          striped
        />
      </div>

      <div style={{ marginTop: '24px' }}>
        <Pagination
          currentPage={currentPage}
          totalPages={5}
          onPageChange={setCurrentPage}
        />
      </div>

      <div style={{ marginTop: '24px' }}>
        <Button
          variant="outline"
          label="Open Glossary"
          onClick={() => setPanelOpen(true)}
        />
      </div>

      <SidePanel
        isOpen={panelOpen}
        onClose={() => setPanelOpen(false)}
        heading="Glossary"
        side="right"
      >
        <dl>
          {GLOSSARY_TERMS.map((item) => (
            <div key={item.term} style={{ marginBottom: '16px' }}>
              <dt><strong>{item.term}</strong></dt>
              <dd style={{ marginLeft: 0, marginTop: '4px' }}>{item.definition}</dd>
            </div>
          ))}
        </dl>
      </SidePanel>
    </div>
  );
}
