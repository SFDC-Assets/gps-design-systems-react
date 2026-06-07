/*
 * Copyright (c) 2026, salesforce.com, inc.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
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
} from '@sfgps-ds/react-uswds';

export default function AuthPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  const errors = [
    { message: 'Invalid credentials. Please check your email and password.', fieldId: 'auth-email' },
    { message: 'Account may be locked after 3 failed attempts.', fieldId: 'auth-password' },
  ];

  return (
    <div className="grid-container">
      <h1>Sign in to your account</h1>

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
