/*
 * Copyright (c) 2026, salesforce.com, inc.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { useState } from 'react';
import {
  Banner,
  Header,
  Nav,
  Footer,
  useAccStyleTokens,
  Alert,
  Section,
} from '@sfgps-ds/react-uswds';
import { AgentforceWidget } from '@sfgps-ds/react-uswds/agentforce';
import type { NavItem } from '@sfgps-ds/react-uswds';

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/home', current: false },
  { label: 'Services', href: '#services', items: [
    { label: 'Benefits', href: '#benefits' },
    { label: 'Grants', href: '#grants' },
    { label: 'Permits', href: '#permits' },
  ]},
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

/**
 * AccInlineLayout — full-page composition demo.
 *
 * Shows a realistic integration of Banner + Header + Nav + inline
 * AgentforceWidget + Footer. The ACC SDK is mocked in E2E via the Vite alias
 * so no live Salesforce org is required.
 *
 * Controls:
 *   - "Activate assistant" button sets a mock frontdoorUrl and mounts the widget
 *   - "Reset" clears the widget back to idle
 *   - A status bar below the widget shows the last onReady / onError event
 */
export default function AccInlineLayoutPage() {
  const [frontdoorUrl, setFrontdoorUrl] = useState('');
  const [lastEvent, setLastEvent] = useState('idle');

  const styleTokens = useAccStyleTokens();

  function handleActivate() {
    setFrontdoorUrl('mock-valid');
    setLastEvent('');
  }

  function handleError() {
    setFrontdoorUrl('mock-error');
    setLastEvent('');
  }

  function handleReset() {
    setFrontdoorUrl('');
    setLastEvent('idle');
  }

  return (
    <div data-testid="acc-inline-layout">
      {/* ── Gov trust bar ─────────────────────────────────────────────────── */}
      <Banner type="gov" />

      {/* ── Site header + primary nav ──────────────────────────────────────── */}
      <Header
        agencyName="U.S. Digital Service Agency"
        agencyLogoAlt="Agency logo"
        agencyUrl="/"
        nav={
          <Nav
            ariaLabel="Primary navigation"
            items={NAV_ITEMS}
          />
        }
      />

      {/* ── Main content ──────────────────────────────────────────────────── */}
      <main id="main-content" tabIndex={-1}>
        <Section>
          <div className="grid-container" style={{ padding: '32px 0' }}>
            <h1>Virtual Assistant</h1>
            <p className="usa-prose">
              Get help from our AI-powered assistant. Ask about benefits,
              services, or how to navigate the site.
            </p>

            <Alert
              variant="info"
              heading="E2E fixture — no live org"
              headingLevel="h2"
              body="The ACC SDK is mocked. Use the controls below to exercise mount/ready/error states."
              slim
            />

            {/* ── Widget controls ─────────────────────────────────────────── */}
            <div
              style={{ marginTop: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}
              data-testid="widget-controls"
            >
              <button
                className="usa-button"
                onClick={handleActivate}
                data-testid="activate-btn"
              >
                Activate assistant
              </button>
              <button
                className="usa-button usa-button--secondary"
                onClick={handleError}
                data-testid="trigger-error-btn"
              >
                Trigger error
              </button>
              <button
                className="usa-button usa-button--outline"
                onClick={handleReset}
                data-testid="reset-btn"
              >
                Reset
              </button>
            </div>

            {/* ── Inline widget container ──────────────────────────────────── */}
            <div
              style={{
                marginTop: '32px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                minHeight: '480px',
              }}
              data-testid="widget-container"
            >
              <AgentforceWidget
                frontdoorUrl={frontdoorUrl}
                agentId="0Xx000000000001AAA"
                salesforceOrigin="https://mock.my.salesforce.com"
                agentLabel="USWDS Virtual Assistant"
                mode="inline"
                width="100%"
                height={460}
                styleTokens={styleTokens}
                onReady={() => setLastEvent('ready')}
                onError={(msg) => setLastEvent(`error: ${msg}`)}
              />
            </div>

            {/* ── Last event status ─────────────────────────────────────────── */}
            <p
              data-testid="last-event"
              style={{ marginTop: '12px', color: '#555' }}
            >
              Widget status: <strong>{lastEvent || 'initializing'}</strong>
            </p>
          </div>
        </Section>
      </main>

      {/* ── Site footer ───────────────────────────────────────────────────── */}
      <Footer
        variant="slim"
        showReturnToTop
        primary={
          <div className="usa-footer__primary-content">
            <nav aria-label="Footer navigation">
              <ul className="usa-list usa-list--unstyled" style={{ display: 'flex', gap: '24px', margin: 0 }}>
                <li><a className="usa-footer__primary-link" href="#">About</a></li>
                <li><a className="usa-footer__primary-link" href="#">Accessibility</a></li>
                <li><a className="usa-footer__primary-link" href="#">Privacy policy</a></li>
                <li><a className="usa-footer__primary-link" href="#">Contact</a></li>
              </ul>
            </nav>
          </div>
        }
        secondary={
          <p className="usa-footer__logo-heading">
            U.S. Digital Service Agency
          </p>
        }
      />
    </div>
  );
}
