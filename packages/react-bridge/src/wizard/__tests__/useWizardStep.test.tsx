/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { renderHook, act } from '@testing-library/react';
import { z } from 'zod';
import { useWizardStep } from '../useWizardStep';
import { createWizardStore } from '../createWizardStore';

const schema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  email: z.string().email('Enter a valid email address'),
});

type Payload = { firstName: string; email: string; caseReason: string };

const PAYLOAD: Payload = { firstName: '', email: '', caseReason: '' };

function setup(overrides: Partial<Payload> = {}, onNext = vi.fn(), updatePayload = vi.fn()) {
  return renderHook(() =>
    useWizardStep({
      schema,
      storePayload: { ...PAYLOAD, ...overrides },
      updatePayload,
      onNext,
    })
  );
}

describe('useWizardStep', () => {
  it('returns register, errors, and handleStepSubmit', () => {
    const { result } = setup();
    expect(result.current.register).toBeTypeOf('function');
    expect(result.current.handleStepSubmit).toBeTypeOf('function');
    expect(result.current.errors).toBeDefined();
  });

  it('does not call updatePayload or onNext when validation fails', async () => {
    const onNext = vi.fn();
    const updatePayload = vi.fn();
    const { result } = setup({}, onNext, updatePayload);

    await act(async () => {
      await result.current.handleStepSubmit();
    });

    expect(updatePayload).not.toHaveBeenCalled();
    expect(onNext).not.toHaveBeenCalled();
  });

  it('calls updatePayload then onNext when validation passes', async () => {
    const onNext = vi.fn();
    const updatePayload = vi.fn();
    const { result } = setup({ firstName: 'Jane', email: 'jane@example.gov' }, onNext, updatePayload);

    await act(async () => {
      await result.current.handleStepSubmit();
    });

    expect(updatePayload).toHaveBeenCalledOnce();
    expect(updatePayload).toHaveBeenCalledWith(
      expect.objectContaining({ firstName: 'Jane', email: 'jane@example.gov' })
    );
    expect(onNext).toHaveBeenCalledOnce();
  });

  it('pre-populates defaultValues from storePayload (back navigation)', () => {
    const { result } = setup({ firstName: 'Existing', email: 'x@gov.gov' });
    // watch() reflects defaultValues on first render
    const watched = result.current.watch();
    expect(watched.firstName).toBe('Existing');
    expect(watched.email).toBe('x@gov.gov');
  });

  it('exposes validation errors for failed fields', async () => {
    const { result } = setup({ firstName: 'J', email: 'not-an-email' });

    await act(async () => {
      await result.current.handleStepSubmit();
    });

    expect(result.current.errors.firstName?.message).toMatch(/2 characters/);
    expect(result.current.errors.email?.message).toMatch(/valid email/);
  });

  // Gap 5: remount reads latest store values (back-then-forward navigation)
  it('reinitialises defaultValues from updated storePayload when the hook remounts', () => {
    const store = createWizardStore({ firstName: '', email: '', caseReason: '' });

    // User fills step 1, advances, then comes back — store has the saved values
    act(() => { store.getState().updatePayload({ firstName: 'Jane', email: 'jane@example.gov' }); });

    // Simulate remount by rendering a fresh hook with the current store payload
    const { result } = renderHook(() =>
      useWizardStep({
        schema,
        storePayload: store.getState().payload,
        updatePayload: store.getState().updatePayload,
        onNext: vi.fn(),
      })
    );

    const watched = result.current.watch();
    expect(watched.firstName).toBe('Jane');
    expect(watched.email).toBe('jane@example.gov');
  });

  // Gap 6: schema with .transform() — updatePayload receives transformed value
  it('passes the Zod-transformed value to updatePayload, not the raw input', async () => {
    const transformSchema = z.object({
      firstName: z.string().min(2).transform((v) => v.trim().toUpperCase()),
      email: z.string().email(),
    });

    const updatePayload = vi.fn();
    const onNext = vi.fn();

    const { result } = renderHook(() =>
      useWizardStep({
        schema: transformSchema,
        storePayload: { firstName: '  jane  ', email: 'jane@example.gov', caseReason: '' },
        updatePayload,
        onNext,
      })
    );

    await act(async () => { await result.current.handleStepSubmit(); });

    expect(updatePayload).toHaveBeenCalledWith(
      expect.objectContaining({ firstName: 'JANE' })
    );
  });
});
