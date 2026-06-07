/*
 * Copyright (c) 2026, salesforce.com, inc.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * ProgramPage — also serves as the Architecture Principles reference page.
 *
 * THE MOST IMPORTANT RULE IN THIS ARCHITECTURE:
 *
 *   Business logic does NOT belong in the React UI layer.
 *
 *   A button click in React should do exactly one thing: pass data to the
 *   backend via gateway.post(resource, data). It must NEVER:
 *     ✗ Validate inputs beyond basic HTML/TypeScript type safety
 *     ✗ Make conditional decisions ("if status === X, do Y")
 *     ✗ Orchestrate multi-step operations
 *     ✗ Call multiple APIs in sequence
 *     ✗ Retry failed operations
 *     ✗ Compute derived state that belongs in the data model
 *
 *   All of that belongs in the Salesforce backend:
 *     Layer 1 — Validation Rules, Required Fields, Duplicate Rules
 *     Layer 2 — Flows (Triggered/Record-Triggered), Approval Processes
 *     Layer 3 — Apex Triggers, @InvocableMethod, Queueable/Batch Apex
 *
 *   React receives the results of backend decisions via:
 *     - GatewayResponse (synchronous: GraphQL query / Apex RPC response)
 *     - Platform Events / CDC via usePlatformEvent (asynchronous: Flow completes,
 *       async job finishes, external callout returns)
 *
 *   This is the headless-style contract. The UI is a thin presentation layer.
 *   The backend is the source of truth for all business rules.
 */
import {
  SiteAlert,
  Hero,
  CardGroup,
  Card,
  Collection,
  Tag,
  Button,
  ProcessList,
} from '@sfgps-ds/react-uswds';

const CHANGELOG_ITEMS = [
  {
    title: 'v2.4.0 — Modal focus trap improvements',
    href: '#changelog-v240',
    description: 'Enhanced keyboard navigation within forced modals and fixed LWS proxy compatibility.',
    date: '2026-06-01',
    dateStr: 'June 1, 2026',
    tags: [{ label: 'Release' }],
  },
  {
    title: 'Fix: ComboBox cursor position reset',
    href: '#changelog-combobox-fix',
    description: 'Resolved an issue where the cursor jumped to the end of the input on each keystroke.',
    date: '2026-05-28',
    dateStr: 'May 28, 2026',
    tags: [{ label: 'Fix' }],
  },
  {
    title: 'New: SidePanel component',
    href: '#changelog-sidepanel',
    description: 'Added sliding panel overlay component with left/right positioning and focus trap.',
    date: '2026-05-15',
    dateStr: 'May 15, 2026',
    tags: [{ label: 'Feature', isNew: true }],
  },
  {
    title: 'Updated: Accessibility testing guide',
    href: '#changelog-a11y-guide',
    description: 'Expanded screen reader testing procedures and added VoiceOver troubleshooting section.',
    date: '2026-05-10',
    dateStr: 'May 10, 2026',
    tags: [{ label: 'Docs' }],
  },
];

const EVENTS_ITEMS = [
  {
    title: 'USWDS Monthly Call',
    href: '#event-monthly-call',
    description: 'Review of upcoming 3.14 release and community Q&A session.',
    date: '2026-06-20',
    dateStr: 'June 20, 2026',
  },
  {
    title: 'Accessibility Office Hours',
    href: '#event-a11y-office-hours',
    description: 'Open session for teams to get WCAG compliance guidance from the design system team.',
    date: '2026-06-25',
    dateStr: 'June 25, 2026',
  },
  {
    title: 'Component Contribution Workshop',
    href: '#event-contribution-workshop',
    description: 'Learn how to contribute new components to the open-source library.',
    date: '2026-07-01',
    dateStr: 'July 1, 2026',
  },
  {
    title: 'Annual Design System Summit',
    href: '#event-summit',
    description: 'Full-day virtual conference on federal design system adoption and best practices.',
    date: '2026-07-15',
    dateStr: 'July 15, 2026',
  },
];

export default function ProgramPage() {
  return (
    <div>
      <SiteAlert
        variant="info"
        heading="2026 Public Preview now open"
        body="The next generation of the design system is available for early access. Try the new components and share feedback."
        dismissible
        ariaLabel="Public preview announcement"
      />

      <Hero
        heading="Federal Risk and Authorization Management Program"
        paragraph="Standardized approach to security assessment, authorization, and continuous monitoring for cloud products and services."
        buttonText="Get started"
        buttonHref="#vendors"
      />

      <div className="grid-container" style={{ marginTop: '48px' }}>
        <div style={{ display: 'flex', gap: '48px', justifyContent: 'center', textAlign: 'center', marginBottom: '48px' }}>
          <div>
            <span className="usa-display" style={{ fontSize: '3rem', fontWeight: 700, display: 'block' }}>51</span>
            <span className="text-base">Components</span>
          </div>
          <div>
            <span className="usa-display" style={{ fontSize: '3rem', fontWeight: 700, display: 'block' }}>54</span>
            <span className="text-base">Tests</span>
          </div>
          <div>
            <span className="usa-display" style={{ fontSize: '3rem', fontWeight: 700, display: 'block' }}>AA</span>
            <span className="text-base">WCAG 2.1</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
          <div>
            <h2>Changelog</h2>
            <Collection items={CHANGELOG_ITEMS} headingLevel="h3" />
          </div>
          <div>
            <h2>Upcoming Events</h2>
            <Collection items={EVENTS_ITEMS} headingLevel="h3" />
          </div>
        </div>

        <h2 id="vendors" style={{ marginTop: '48px' }}>Authorized Vendors</h2>

        <CardGroup>
          <Card
            heading="CloudFirst Solutions"
            headingLevel="h3"
            body="<p>FedRAMP High authorized. Provides cloud infrastructure and managed security services for federal agencies.</p>"
          >
            <Tag label="High" />
          </Card>
          <Card
            heading="GovSecure Platform"
            headingLevel="h3"
            body="<p>FedRAMP Moderate authorized. Identity and access management platform tailored for government workflows.</p>"
          >
            <Tag label="Moderate" />
          </Card>
          <Card
            heading="DataShield Analytics"
            headingLevel="h3"
            body="<p>FedRAMP Moderate authorized. Business intelligence and reporting suite with continuous monitoring.</p>"
          >
            <Tag label="Moderate" />
          </Card>
          <Card
            heading="SecureComm Networks"
            headingLevel="h3"
            body="<p>FedRAMP High authorized. Encrypted communications platform for inter-agency collaboration.</p>"
          >
            <Tag label="High" />
          </Card>
        </CardGroup>

        <div style={{ marginTop: '32px' }}>
          <Button variant="outline" label="View all programs" />
        </div>

        {/* ── Architecture Principles ─────────────────────────────────────── */}
        <div style={{ marginTop: '64px', borderTop: '2px solid #dfe1e2', paddingTop: '48px' }}>
          <h2>Architecture Principles</h2>
          <SiteAlert
            variant="info"
            heading="Rule #1: Business logic belongs in the backend, not in React"
            body="A button click in React must only call gateway.post(resource, data). All validation, conditional logic, and orchestration happens in Salesforce Flows, Triggers, and Apex. React receives results — it never decides."
            ariaLabel="Architecture rule announcement"
          />

          <div style={{ marginTop: '32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
            <div>
              <h3>What React does</h3>
              <ProcessList
                items={[
                  { heading: 'Render data from the gateway', description: 'Display query results from useGatewayQuery. Present loading, empty, and error states.' },
                  { heading: 'Collect user input', description: 'Gather form field values. Basic HTML type validation only (required, pattern, maxlength).' },
                  { heading: 'Submit to the backend', description: 'Call gateway.post(resource, body) on submit. One call. No orchestration logic in the handler.' },
                  { heading: 'React to backend events', description: 'Use usePlatformEvent to receive Platform Events / CDC. Call queryClient.invalidateQueries() or update state. Never filter, branch, or decide based on event content.' },
                ]}
              />
            </div>
            <div>
              <h3>What the backend does</h3>
              <ProcessList
                items={[
                  { heading: 'Layer 1 — Validation', description: 'Validation Rules, Required Fields, Duplicate Rules. These fire before any DML. A failed rule returns a fieldError — React surfaces it via ErrorSummary.' },
                  { heading: 'Layer 2 — Orchestration', description: 'Record-Triggered Flows, Approval Processes. Conditional branching, multi-object updates, email alerts. React never knows this happened.' },
                  { heading: 'Layer 3 — Complex logic', description: 'Apex Triggers, @InvocableMethod, Queueable/Batch Apex. External callouts via Named Credentials. Long-running async jobs.' },
                  { heading: 'Layer 4 — Notifications', description: 'Flow or Apex publishes a Platform Event when async work completes. usePlatformEvent receives it. React refreshes the view.' },
                ]}
              />
            </div>
          </div>

          <div style={{ marginTop: '32px' }}>
            <h3>The correct sequence for every feature</h3>
            <div style={{ background: '#f0f0f0', padding: '16px', borderRadius: '4px', fontFamily: 'monospace', fontSize: '13px', lineHeight: 1.8 }}>
              <div>1. User clicks button in React</div>
              <div style={{ paddingLeft: '24px', color: '#0050d8' }}>gateway.post(&apos;case.update&apos;, {`{ id, status: 'Closed' }`})</div>
              <div>2. LwcCallbackGateway dispatches to Apex @AuraEnabled method</div>
              <div>3. Apex writes the record (DML)</div>
              <div>4. Validation Rule fires — if it fails, Apex returns fieldErrors</div>
              <div style={{ paddingLeft: '24px', color: '#0050d8' }}>React surfaces fieldErrors via ErrorSummary — no if/else needed</div>
              <div>5. If DML succeeds, Record-Triggered Flow runs (Layer 2)</div>
              <div>6. Flow publishes CaseUpdate__e Platform Event</div>
              <div>7. lwcEmpBridge receives the event → _setReactProps({`{ __emp__: envelope }`})</div>
              <div style={{ paddingLeft: '24px', color: '#0050d8' }}>usePlatformEvent fires onEvent → queryClient.invalidateQueries()</div>
              <div>8. TanStack Query refetches — table updates without a page refresh</div>
            </div>
          </div>

          <div style={{ marginTop: '32px' }}>
            <h3>Anti-patterns to avoid</h3>
            <CardGroup>
              <Card
                heading="Business logic in onSubmit"
                headingLevel="h4"
                body="<p><strong>Wrong:</strong> if (formData.amount > 10000) { callApexA(); } else { callApexB(); }<br/><strong>Right:</strong> gateway.post('payment.create', formData) — Apex decides which path to take.</p>"
              />
              <Card
                heading="Chained gateway calls"
                headingLevel="h4"
                body="<p><strong>Wrong:</strong> await gateway.post('case.update'); await gateway.post('notification.send');<br/><strong>Right:</strong> gateway.post('case.update') — the Flow handles notifications automatically.</p>"
              />
              <Card
                heading="Frontend retry loops"
                headingLevel="h4"
                body="<p><strong>Wrong:</strong> while (!success) { await gateway.post(...); }<br/><strong>Right:</strong> gateway.post() once. Salesforce Platform handles idempotency and retries at the Queueable/Batch layer.</p>"
              />
            </CardGroup>
          </div>
        </div>
      </div>
    </div>
  );
}
