/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { act } from '@testing-library/react';
import { createWizardStore } from '../createWizardStore';

interface TestPayload {
  firstName: string;
  lastName: string;
  email: string;
  caseReason: string;
}

const INITIAL: TestPayload = {
  firstName: '',
  lastName: '',
  email: '',
  caseReason: '',
};

function makeStore() {
  return createWizardStore<TestPayload>(INITIAL);
}

describe('createWizardStore', () => {
  it('initialises with the provided payload', () => {
    const store = makeStore();
    expect(store.getState().payload).toEqual(INITIAL);
  });

  it('updatePayload merges step data without replacing unrelated fields', () => {
    const store = makeStore();
    act(() => {
      store.getState().updatePayload({ firstName: 'Jane', lastName: 'Smith' });
    });
    const { payload } = store.getState();
    expect(payload.firstName).toBe('Jane');
    expect(payload.lastName).toBe('Smith');
    // Fields not in this step are preserved
    expect(payload.email).toBe('');
    expect(payload.caseReason).toBe('');
  });

  it('updatePayload called across two steps accumulates both payloads', () => {
    const store = makeStore();
    act(() => {
      store.getState().updatePayload({ firstName: 'Jane', lastName: 'Smith' });
    });
    act(() => {
      store.getState().updatePayload({ email: 'jane@example.gov', caseReason: 'inquiry' });
    });
    expect(store.getState().payload).toEqual({
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane@example.gov',
      caseReason: 'inquiry',
    });
  });

  it('reset restores the initial payload', () => {
    const store = makeStore();
    act(() => {
      store.getState().updatePayload({ firstName: 'Jane', email: 'jane@example.gov' });
    });
    act(() => {
      store.getState().reset();
    });
    expect(store.getState().payload).toEqual(INITIAL);
  });

  it('reset does not mutate the original initialPayload reference', () => {
    const initial = { ...INITIAL };
    const store = createWizardStore(initial);
    act(() => { store.getState().updatePayload({ firstName: 'X' }); });
    act(() => { store.getState().reset(); });
    // The module-scope initial object must not be mutated
    expect(initial.firstName).toBe('');
  });

  it('each store instance is independent', () => {
    const a = makeStore();
    const b = makeStore();
    act(() => { a.getState().updatePayload({ firstName: 'Alice' }); });
    expect(b.getState().payload.firstName).toBe('');
  });

  // Gap 4: updatePayload with an empty object must be a no-op
  it('updatePayload with an empty object leaves all existing values untouched', () => {
    const store = makeStore();
    act(() => {
      store.getState().updatePayload({ firstName: 'Jane', email: 'jane@example.gov' });
    });
    act(() => {
      // A naive Object.assign({}, {}) implementation would wipe payload here
      store.getState().updatePayload({});
    });
    expect(store.getState().payload.firstName).toBe('Jane');
    expect(store.getState().payload.email).toBe('jane@example.gov');
  });
});
