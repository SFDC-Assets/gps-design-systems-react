/*
 * Copyright (c) 2026, salesforce.com, inc.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import {
  SiteAlert,
  Hero,
  CardGroup,
  Card,
  Collection,
  Tag,
  Button,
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
      </div>
    </div>
  );
}
