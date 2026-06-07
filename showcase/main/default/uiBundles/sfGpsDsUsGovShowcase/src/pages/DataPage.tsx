/*
 * Copyright (c) 2026, salesforce.com, inc.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * DataPage — demonstrates four backing service patterns available to teams
 * building on this design system in a Salesforce UIBundle context.
 *
 * PATTERN 1 — GraphQL Query (Standard Data Layer)
 *   useGatewayQuery wraps gateway.get(). In production, GatewayProvider receives
 *   a GraphQLGateway backed by @salesforce/sdk-data, which handles enterprise
 *   auth and token management automatically. No manual OAuth flows required.
 *
 * PATTERN 2 — Schema-Aware Error Handling
 *   GatewayError carries fieldErrors for FLS violations or validation rule
 *   failures. Surface them with ErrorSummary so users see actionable messages.
 *
 * PATTERN 3 — Apex RPC (Escape Hatch)
 *   useGatewayMutation('report.export') calls gateway.post(). In production,
 *   swap MockGateway for LwcCallbackGateway and wire dispatch to an Apex
 *   @AuraEnabled method. Use this when GraphQL falls short: complex multi-object
 *   transactions, non-SObject data, or heavy procedural logic.
 *
 * PATTERN 4 — External Callout Orchestration (Named Credentials)
 *   React calls gateway.post('fec.sync'). In production this routes to an Apex
 *   controller that uses a Named Credential to call the external FEC REST API.
 *   External API keys never leave Salesforce.
 *   Chain: React → gateway.post → LwcCallbackGateway.dispatch → Apex @AuraEnabled
 *          → Named Credential → External API
 *
 * Dev setup: MockGateway handlers are registered at the bottom of this file in
 * a useEffect on the dev gateway exported from app.tsx. In a real app, handlers
 * live in the bootstrap layer alongside the gateway instantiation.
 */
import { useState, useEffect, useRef, type RefObject } from 'react';
import { useQueryClient } from '@tanstack/react-query';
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
  SiteAlert,
  ErrorSummary,
} from '@sfgps-ds/react-uswds';
import type { SortDirection } from '@sfgps-ds/react-uswds';
import { Spinner } from '@gov-ido/gov-components';
import {
  useGateway,
  useGatewayQuery,
  useGatewayMutation,
  usePlatformEvent,
  MockGateway,
} from '@sfgps-ds/react-bridge';
import type { GatewayError, EmpEnvelope } from '@sfgps-ds/react-bridge';

// ---------------------------------------------------------------------------
// Static reference data (filter options, glossary) — not fetched from the
// gateway; these are config values, not business data.
// ---------------------------------------------------------------------------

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

const GLOSSARY_TERMS = [
  { term: 'Raised', definition: 'Total contributions received by a candidate during the reporting period, including individual contributions, PAC contributions, and self-funding.' },
  { term: 'Spent', definition: 'Total disbursements made by a candidate committee, including operating expenditures, transfers, and loan repayments.' },
  { term: 'PAC', definition: 'Political Action Committee. An organization that pools campaign contributions from members and donates those funds to campaigns.' },
  { term: 'Cycle', definition: 'A two-year election cycle. Federal elections occur in even-numbered years.' },
  { term: 'Filing', definition: 'The official disclosure report submitted to the FEC detailing a committee\'s financial activity.' },
];

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface CandidateRow {
  candidate: string;
  party: string;
  state: string;
  raised: string;
  spent: string;
}

interface CandidatesResponse {
  rows: CandidateRow[];
  totalCount: number;
}

interface ExportResult {
  downloadUrl: string;
}

interface SyncResult {
  syncedAt: string;
  recordCount: number;
}

// PATTERN 5 — Pub/Sub event payload shape (mirrors the Platform Event fields).
// The Apex Flow or Trigger publishes this event when async processing completes.
// React only REACTS — the backend owns all decisions about when to publish.
interface FecSyncCompletePayload {
  Status__c: 'Success' | 'PartialFailure' | 'Failed';
  RecordCount__c: number;
  ErrorMessage__c?: string;
}

// ---------------------------------------------------------------------------
// MockGateway handler registration (dev only)
// In production this file has no knowledge of MockGateway — the real
// GraphQLGateway / LwcCallbackGateway is injected by the host.
// ---------------------------------------------------------------------------

const MOCK_ROWS: CandidateRow[] = [
  { candidate: 'Martinez, Elena', party: 'D', state: 'CA', raised: '$4,250,000', spent: '$3,800,000' },
  { candidate: 'Johnson, Robert',  party: 'R', state: 'TX', raised: '$3,900,000', spent: '$3,100,000' },
  { candidate: 'Williams, Sarah',  party: 'D', state: 'NY', raised: '$3,450,000', spent: '$2,900,000' },
  { candidate: 'Chen, David',      party: 'R', state: 'FL', raised: '$2,800,000', spent: '$2,400,000' },
  { candidate: 'Thompson, Lisa',   party: 'D', state: 'IL', raised: '$2,100,000', spent: '$1,850,000' },
  { candidate: 'Brown, Michael',   party: 'R', state: 'OH', raised: '$1,750,000', spent: '$1,500,000' },
];

function useRegisterMockHandlers(simulateErrorRef: RefObject<boolean>) {
  const gateway = useGateway();

  useEffect(() => {
    if (!(gateway instanceof MockGateway)) return;

    // PATTERN 1: GraphQL-style query handler
    // MockGateway handler signature: (params, body) => data (NOT GatewayResponse)
    // The MockGateway wraps the return value in { data } internally via withLatency.
    // simulateErrorRef lets the handler always read the latest toggle value without
    // re-registering, so the query client invalidation drives the refetch.
    gateway.on('candidates.list.get', async (params) => {
      if (simulateErrorRef.current) {
        // PATTERN 2: simulate a FLS / validation rule error.
        // Throw a GatewayError-shaped object; MockGateway propagates it as-is.
        const err: GatewayError = {
          code: 'GRAPHQL_ERROR',
          message: 'Field-level security violation: you do not have read access to Raised__c.',
          fieldErrors: { raised: ['Insufficient field-level security to read Raised__c'] },
        };
        throw err;
      }
      const rows = MOCK_ROWS.filter(
        () => !params?.cycle || true // pass-through all rows in dev
      );
      return { rows, totalCount: rows.length };
    });

    // PATTERN 3: Apex RPC escape-hatch handler (post)
    gateway.on('report.export.post', async (_params, body) => {
      await new Promise((r) => setTimeout(r, 1200)); // simulate async Apex callout
      const cycle = (body as Record<string, unknown>)?.cycle ?? 'all';
      return { downloadUrl: `/api/reports/${cycle}.csv` };
    });

    // PATTERN 4: External callout via Named Credential handler (post)
    gateway.on('fec.sync.post', async () => {
      await new Promise((r) => setTimeout(r, 1800)); // simulate external API roundtrip
      return { syncedAt: new Date().toISOString(), recordCount: 6 };
    });
  }, [gateway]); // eslint-disable-line react-hooks/exhaustive-deps
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

// Dev-only helper: simulates a FecSyncComplete__e Platform Event arriving.
// In production this button doesn't exist — events come from the backend only.
function SimulateEmpButton({ onSimulate }: { onSimulate: (msg: string) => void }) {
  const [replayId, setReplayId] = useState(100);

  const simulate = (status: FecSyncCompletePayload['Status__c']) => {
    const count = status === 'Success' ? 12 : 3;
    const msg =
      status === 'Success'
        ? `FEC sync complete: ${count} records imported`
        : `FEC sync finished with status "${status}"`;
    onSimulate(msg);
    setReplayId((id) => id + 1);
  };

  return (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '8px' }}>
      <span style={{ fontSize: '13px', color: '#71767a', alignSelf: 'center' }}>
        Simulate event:
      </span>
      <Button variant="outline" label="Success event" onClick={() => simulate('Success')} />
      <Button variant="outline" label="PartialFailure event" onClick={() => simulate('PartialFailure')} />
      <Button variant="outline" label="Failed event" onClick={() => simulate('Failed')} />
      <span style={{ fontSize: '11px', color: '#71767a', alignSelf: 'center' }}>
        replayId: {replayId}
      </span>
    </div>
  );
}

// In a deployed UIBundle, lwcEmpBridge pushes event envelopes via _setReactProps.
// The LWC host injects __emp__ as a prop; here we accept it as an optional prop
// so DataPage works both inside a UIBundle and standalone in the showcase.
interface DataPageProps {
  __emp__?: EmpEnvelope<FecSyncCompletePayload>;
}

export default function DataPage({ __emp__: empEnvelope }: DataPageProps = {}) {
  const [cycle, setCycle] = useState('2026');
  const [agency, setAgency] = useState('');
  const [agencyLabel, setAgencyLabel] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [panelOpen, setPanelOpen] = useState(false);
  const [sortField, setSortField] = useState('raised');
  const [sortDirection, setSortDirection] = useState<SortDirection>('descending');
  const [simulateError, setSimulateError] = useState(false);
  const simulateErrorRef = useRef(false);
  const [exportMessage, setExportMessage] = useState<string | null>(null);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  // Raw event payload — formatting lives in JSX, not in the event handler
  const [lastSyncEvent, setLastSyncEvent] = useState<FecSyncCompletePayload | null>(null);
  // Dev-only simulated event message (separate from the real empMessage derived from lastSyncEvent)
  const [simulatedEmpMessage, setSimulatedEmpMessage] = useState<string | null>(null);

  const queryClient = useQueryClient();

  // Register MockGateway handlers for local development
  useRegisterMockHandlers(simulateErrorRef);

  // ── PATTERN 5: Pub/Sub — Platform Event subscription ────────────────────────
  // In production: lwcEmpBridge subscribes to /event/FecSyncComplete__e and
  // pushes each message into React via _setReactProps({ __emp__: envelope }).
  // React ONLY reacts — the backend Flow/Trigger decides when to publish.
  //
  // Key architectural rule: onEvent must only update state or invalidate queries.
  // No conditional logic, no string formatting, no API calls.
  usePlatformEvent<FecSyncCompletePayload>({
    envelope: empEnvelope,
    channel: '/event/FecSyncComplete__e',
    onEvent: (payload) => {
      setLastSyncEvent(payload);
      queryClient.invalidateQueries({ queryKey: ['candidates'] });
    },
  });

  // Derive display message from raw event state — formatting in render, not in handler
  const empMessage = lastSyncEvent
    ? lastSyncEvent.Status__c === 'Success'
      ? `FEC sync complete: ${lastSyncEvent.RecordCount__c} records imported`
      : `FEC sync finished with status "${lastSyncEvent.Status__c}"${lastSyncEvent.ErrorMessage__c ? `: ${lastSyncEvent.ErrorMessage__c}` : ''}`
    : null;

  // ── PATTERN 1: GraphQL Query (Standard Data Layer) ──────────────────────────
  // In production: GatewayProvider receives a GraphQLGateway wired to
  // @salesforce/sdk-data. createDataSDK() handles enterprise auth automatically.
  // currentPage is included in the key so changing pages triggers a new fetch.
  const { data, isLoading, error } = useGatewayQuery<CandidatesResponse>(
    ['candidates', cycle, agency, currentPage],
    'candidates.list',
    { cycle, agency, page: currentPage }
  );

  // ── PATTERN 3: Apex RPC (Escape Hatch) ──────────────────────────────────────
  // In production: swap MockGateway for LwcCallbackGateway. The gateway.post()
  // call dispatches to an Apex @AuraEnabled method via the LWC host.
  // Use when: complex multi-object DML, non-SObject data, or heavy Apex logic.
  const { mutate: exportReport, isPending: isExporting } = useGatewayMutation<
    { cycle: string },
    ExportResult
  >('report.export');

  // ── PATTERN 4: External Callout Orchestration (Named Credentials) ────────────
  // In production: Apex controller receives this call and uses a Named Credential
  // to call the external API. External API keys never leave Salesforce.
  const { mutate: syncFec, isPending: isSyncing } = useGatewayMutation<
    Record<string, never>,
    SyncResult
  >('fec.sync');

  const breadcrumbItems = [
    { label: 'Home', href: '/home' },
    { label: 'Data Explorer', current: true },
  ];

  const segmentedButtons = [
    { label: 'Raised', variant: 'default' as const },
    { label: 'Spent', variant: 'outline' as const },
  ];

  // Build table rows from gateway response (same shape as the old static data)
  const tableRows = (data?.rows ?? []).map((r) => [
    { value: r.candidate, scope: 'row' as const },
    { value: r.party },
    { value: r.state },
    { value: r.raised },
    { value: r.spent },
  ]);

  const gatewayError = error as unknown as GatewayError | null;

  return (
    <div className="grid-container">
      <Breadcrumb items={breadcrumbItems} />

      <h1>Data Explorer</h1>

      {/* Dev toolbar — toggle error simulation */}
      {process.env.NODE_ENV !== 'production' && (
        <div style={{ padding: '12px', background: '#f0f0f0', marginBottom: '16px', borderRadius: '4px' }}>
          <strong>Dev tools: </strong>
          <Button
            variant="outline"
            label={simulateError ? 'Clear error simulation' : 'Simulate FLS error (Pattern 2)'}
            onClick={() => {
              const next = !simulateErrorRef.current;
              simulateErrorRef.current = next;
              setSimulateError(next);
              queryClient.removeQueries({ queryKey: ['candidates'] });
            }}
          />
        </div>
      )}

      {/* ── PATTERN 2: Schema-Aware Error Handling ────────────────────────── */}
      {/* Surface FLS violations and validation rule errors from GatewayError.fieldErrors */}
      {gatewayError?.fieldErrors && (
        <ErrorSummary
          heading="Unable to load data"
          errors={Object.entries(gatewayError.fieldErrors).flatMap(([field, messages]) =>
            messages.map((message) => ({ message, fieldId: field }))
          )}
        />
      )}
      {gatewayError && !gatewayError.fieldErrors && (
        <SiteAlert
          variant="emergency"
          heading="Data load failed"
          body={gatewayError.message}
        />
      )}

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

      {/* ── PATTERN 1 continued: loading / error / data states ────────────── */}
      <div style={{ marginTop: '16px', minHeight: '200px' }}>
        {isLoading ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '32px 0' }}>
            <Spinner label="Loading campaign finance data…" />
            <span>Loading…</span>
          </div>
        ) : !gatewayError && (
          <Table
            caption="Campaign finance summary"
            headers={TABLE_HEADERS}
            rows={tableRows}
            sortable
            sortField={sortField}
            sortDirection={sortDirection}
            onSortChange={(detail) => {
              setSortField(detail.field);
              setSortDirection(detail.direction);
            }}
            striped
          />
        )}
      </div>

      <div style={{ marginTop: '24px' }}>
        <Pagination
          currentPage={currentPage}
          totalPages={5}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* ── PATTERN 3: Apex RPC — Export report ───────────────────────────── */}
      {/* In production: LwcCallbackGateway.dispatch routes this to Apex @AuraEnabled */}
      <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <Button
          variant="secondary"
          label={isExporting ? 'Exporting…' : 'Export report (Apex RPC)'}
          disabled={isExporting}
          onClick={() =>
            exportReport(
              { cycle },
              {
                onSuccess: (result) =>
                  setExportMessage(`Report ready: ${result.downloadUrl}`),
                onError: () =>
                  setExportMessage('Export failed. Check Apex logs.'),
              }
            )
          }
        />
        {isExporting && <Spinner label="Exporting report…" size="sm" />}
        {exportMessage && <span style={{ color: 'green' }}>{exportMessage}</span>}
      </div>

      {/* ── PATTERN 4: External Callout via Named Credential ──────────────── */}
      {/* Chain: React → gateway.post → LwcCallbackGateway → Apex @AuraEnabled */}
      {/*        → Named Credential → External FEC API                          */}
      <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <Button
          variant="outline"
          label={isSyncing ? 'Syncing…' : 'Fetch live FEC data (Named Credential)'}
          disabled={isSyncing}
          onClick={() =>
            syncFec(
              {},
              {
                onSuccess: (result) =>
                  setSyncMessage(
                    `Synced ${result.recordCount} records at ${new Date(result.syncedAt).toLocaleTimeString()}`
                  ),
                onError: () =>
                  setSyncMessage('FEC sync failed. Check Named Credential config.'),
              }
            )
          }
        />
        {isSyncing && <Spinner label="Fetching FEC data…" size="sm" />}
        {syncMessage && <span style={{ color: 'green' }}>{syncMessage}</span>}
      </div>

      {/* ── PATTERN 5: Pub/Sub — Platform Event ───────────────────────────── */}
      {/* In production, lwcEmpBridge pushes __emp__ prop when empApi fires.   */}
      {/* In dev we simulate by wiring a fake envelope through component state. */}
      <div style={{ marginTop: '32px', padding: '16px', background: '#f8f8f8', borderLeft: '4px solid #0050d8' }}>
        <h2 style={{ margin: '0 0 8px' }}>Pattern 5: Pub/Sub — Platform Events & CDC</h2>
        <p style={{ margin: '0 0 12px', color: '#555', fontSize: '14px' }}>
          In production, an Apex Trigger or Flow publishes{' '}
          <code>/event/FecSyncComplete__e</code> after async processing.{' '}
          <code>lwcEmpBridge</code> subscribes via <code>lightning/empApi</code> and pushes
          the envelope to React as a prop. <code>usePlatformEvent</code> receives it and{' '}
          calls the <code>onEvent</code> handler — React only reacts, never decides.
        </p>
        {(empMessage ?? simulatedEmpMessage) && (
          <SiteAlert variant="info" heading="Platform Event received" body={(empMessage ?? simulatedEmpMessage)!} />
        )}
        {process.env.NODE_ENV !== 'production' && (
          <SimulateEmpButton onSimulate={setSimulatedEmpMessage} />
        )}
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
