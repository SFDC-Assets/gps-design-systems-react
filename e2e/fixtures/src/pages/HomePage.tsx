/*
 * Copyright (c) 2026, salesforce.com, inc.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { Link } from 'react-router-dom';
import { Hero, CardGroup, Card, Tag, Alert } from '@sfgps-ds/react-uswds';

export default function HomePage() {
  return (
    <div>
      <Hero
        heading="USWDS React Components"
        paragraph="A fully accessible React implementation of the U.S. Web Design System, built for Salesforce Experience Cloud."
        buttonText="Browse components"
        buttonHref="/civic"
      />

      <div className="grid-container" style={{ marginTop: '32px' }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
          <Tag label="USWDS 3.13" variant="big" />
          <Tag label="React 18" variant="big" />
          <Tag label="WCAG 2.1 AA" variant="big" />
        </div>

        <h2 style={{ marginTop: '32px' }}>Component Categories</h2>

        <Alert
          variant="info"
          heading="Getting started"
          headingLevel="h3"
          body="Load <code>uswds.min.css</code> via the <code>SfGpsDsUsGovProvider</code> before using components. All USWDS tokens and utility classes are then available globally."
          slim
        />

        <CardGroup>
          <Card
            heading="Alerts"
            body="<p>Alert, SiteAlert, and ErrorSummary components for informing users about important changes or conditions.</p>"
            headingLevel="h3"
          >
            <Link to="/banner">View Alerts</Link>
          </Card>
          <Card
            heading="Forms"
            body="<p>Input, Select, ComboBox, Textarea, Checkbox, Radio, DatePicker, and CharacterCount for data collection.</p>"
            headingLevel="h3"
          >
            <Link to="/combobox">View Forms</Link>
          </Card>
          <Card
            heading="Navigation"
            body="<p>Nav, Breadcrumb, Sidenav, InPageNav, Pagination, and StepIndicator for wayfinding.</p>"
            headingLevel="h3"
          >
            <Link to="/nav">View Navigation</Link>
          </Card>
          <Card
            heading="Content"
            body="<p>Card, CardGroup, Accordion, Collection, ProseBlock, SummaryBox, and ProcessList for structured content display.</p>"
            headingLevel="h3"
          >
            <Link to="/civic">View Content</Link>
          </Card>
          <Card
            heading="Data"
            body="<p>Table with sortable columns, Pagination, and Tag chips for presenting tabular data sets.</p>"
            headingLevel="h3"
          >
            <Link to="/data">View Data</Link>
          </Card>
          <Card
            heading="Overlays"
            body="<p>Modal and SidePanel components for focused interactions outside the main page flow.</p>"
            headingLevel="h3"
          >
            <Link to="/modal">View Overlays</Link>
          </Card>
        </CardGroup>
      </div>
    </div>
  );
}
