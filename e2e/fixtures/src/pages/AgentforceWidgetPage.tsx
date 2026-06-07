/*
 * Copyright (c) 2026, salesforce.com, inc.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { useState } from 'react';
import { AgentforceWidget } from '@sfgps-ds/react-uswds/agentforce';
import { useAccStyleTokens } from '@sfgps-ds/react-uswds';
import { Button, Alert, Input } from '@sfgps-ds/react-uswds';

/**
 * E2E fixture page for AgentforceWidget.
 *
 * Uses a mock frontdoorUrl so tests can exercise mount/error/idle states
 * without a live Salesforce org. The ACC SDK is mocked at the module level
 * in e2e/fixtures/src/mocks/acc-sdk.ts so embedAgentforceClient does not
 * actually attempt a Lightning Out connection.
 */
export default function AgentforceWidgetPage() {
  const [frontdoorUrl, setFrontdoorUrl] = useState('');
  const [pendingUrl, setPendingUrl] = useState('');
  const [mode, setMode] = useState<'floating' | 'inline'>('inline');
  const [lastEvent, setLastEvent] = useState('');

  const styleTokens = useAccStyleTokens();

  function handleActivate() {
    setFrontdoorUrl(pendingUrl);
    setLastEvent('');
  }

  function handleReset() {
    setFrontdoorUrl('');
    setPendingUrl('');
    setLastEvent('idle');
  }

  return (
    <div className="grid-container" style={{ padding: '32px' }}>
      <h1>AgentforceWidget fixture</h1>

      <Alert
        variant="info"
        heading="E2E fixture — no live org"
        headingLevel="h2"
        body="The ACC SDK is mocked in this fixture. embedAgentforceClient() is replaced with a stub that fires onReady or onError based on the frontdoorUrl value."
      />

      <div style={{ marginTop: '24px', display: 'flex', gap: '16px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
        <div style={{ minWidth: '320px' }}>
          <Input
            fieldName="frontdoor-url"
            label="frontdoorUrl (use 'mock-valid' or 'mock-error')"
            value={pendingUrl}
            onChange={setPendingUrl}
          />
        </div>
        <Button label="Activate widget" onClick={handleActivate} />
        <Button variant="outline" label="Reset" onClick={handleReset} />
      </div>

      <div style={{ marginTop: '16px', display: 'flex', gap: '12px' }}>
        <Button
          variant={mode === 'inline' ? 'default' : 'outline'}
          label="Inline mode"
          onClick={() => setMode('inline')}
        />
        <Button
          variant={mode === 'floating' ? 'default' : 'outline'}
          label="Floating mode"
          onClick={() => setMode('floating')}
        />
      </div>

      {lastEvent && (
        <p data-testid="last-event" style={{ marginTop: '12px' }}>
          Last event: <strong>{lastEvent}</strong>
        </p>
      )}

      <div style={{ marginTop: '32px', border: '1px solid #ddd', minHeight: '200px' }}>
        <AgentforceWidget
          frontdoorUrl={frontdoorUrl}
          agentId="0Xx000000000001AAA"
          salesforceOrigin="https://mock.my.salesforce.com"
          agentLabel="USWDS Assistant"
          mode={mode}
          width={400}
          height={500}
          styleTokens={styleTokens}
          onReady={() => setLastEvent('ready')}
          onError={(msg) => setLastEvent(`error: ${msg}`)}
        />
      </div>
    </div>
  );
}
