/*
 * Copyright (c) 2026, salesforce.com, inc.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * AuthPage — demonstrates enterprise auth init via AppConfigProvider.
 *
 * In a deployed UIBundle, SFDC_ENV is injected by the LWR host and mapped
 * into __APP_CONFIG__ (see app.tsx). AppConfigProvider validates the config
 * with Zod and surfaces it through useConfig().
 *
 * Key point: createDataSDK() (used inside GraphQLGateway) handles enterprise
 * token management automatically when running inside a UIBundle. No manual
 * OAuth flows are needed — the SDK reads the session from the LWR runtime
 * context. useConfig() gives components access to the same org/user context
 * without reaching outside the React tree.
 */
import { useState } from 'react';
import {
  CardGroup,
  Card,
  Input,
  PasswordToggle,
  Button,
  ErrorSummary,
  Modal,
  SiteAlert,
} from '@sfgps-ds/react-uswds';
import { useConfig } from '@sfgps-ds/react-bridge';

export default function AuthPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  // Auth init pattern: read org/user context injected by the LWR host.
  // In dev (isProduction: false) the config defaults to empty strings; show a
  // dev notice in place of the real session indicators.
  const { orgId, userId, userLocale, isProduction } = useConfig();

  const errors = [
    { message: 'Invalid credentials. Please check your email and password.', fieldId: 'auth-email' },
    { message: 'Account may be locked after 3 failed attempts.', fieldId: 'auth-password' },
  ];

  return (
    <div className="grid-container">
      <h1>Sign in to your account</h1>

      {/* Auth init context chip — shows LWR-injected org/user in production.
          In dev (isProduction: false) a notice explains the pattern instead. */}
      {isProduction ? (
        <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', fontSize: '14px', color: '#555' }}>
          <span>Org: <code>{orgId}</code></span>
          <span>User: <code>{userId}</code></span>
          <span>Locale: <code>{userLocale}</code></span>
        </div>
      ) : (
        <SiteAlert
          variant="info"
          heading="Dev mode — auth context from AppConfigProvider"
          body="In a deployed UIBundle, SFDC_ENV is injected by the LWR host and mapped into AppConfigProvider. useConfig() gives components orgId, userId, and userLocale without any manual OAuth flow. createDataSDK() (used by GraphQLGateway) reads the same session automatically."
        />
      )}

      <h2 style={{ marginTop: '32px' }}>Choose your audience</h2>
      <CardGroup>
        <Card
          heading="Individuals"
          headingLevel="h3"
          body="<p>Access your personal account to manage benefits, taxes, and identification.</p>"
        />
        <Card
          heading="Agencies"
          headingLevel="h3"
          body="<p>Federal, state, and local government agency portal for identity management.</p>"
        />
        <Card
          heading="Developers"
          headingLevel="h3"
          body="<p>API documentation, sandbox environments, and integration guides.</p>"
        />
      </CardGroup>

      <div style={{ maxWidth: '480px', marginTop: '48px' }}>
        <h2>Sign in</h2>

        <ErrorSummary
          heading="There is a problem"
          errors={errors}
        />

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setModalOpen(true);
          }}
          style={{ marginTop: '24px' }}
        >
          <Input
            fieldName="email"
            label="Email address"
            type="email"
            value={email}
            onChange={setEmail}
          />

          <div style={{ marginTop: '16px' }}>
            <PasswordToggle
              fieldName="password"
              label="Password"
              value={password}
              onChange={setPassword}
            />
          </div>

          <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Button variant="default" type="submit" label="Sign in" />
            <Button variant="unstyled" label="Forgot password" />
            <Button variant="secondary" label="Create account" />
          </div>
        </form>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        heading="Session expiring"
        description="Your session will expire in 5 minutes due to inactivity. Would you like to stay logged in?"
        forced
        footer={
          <Button
            variant="default"
            label="Stay logged in"
            onClick={() => setModalOpen(false)}
          />
        }
      />
    </div>
  );
}
