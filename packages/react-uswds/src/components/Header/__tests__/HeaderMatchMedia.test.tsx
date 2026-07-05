/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * [GC-1] Header matchMedia listener cleanup tests.
 *
 * Verifies that the MediaQueryList 'change' event listener is removed on
 * unmount and that silent no-op addEventListener (simulating an LWS proxy
 * membrane trap) does not leak the handleChange → setNavOpen closure.
 *
 * jsdom does not define window.matchMedia, so we use Object.defineProperty
 * to install a mock before each test and restore the original (undefined)
 * after each test.
 */
/// <reference types="@testing-library/jest-dom" />
import { render, act } from '@testing-library/react';
import { Header } from '../Header';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function buildMockMql(initialMatches = false) {
  const listeners: Array<(e: MediaQueryListEvent) => void> = [];
  const mql = {
    matches: initialMatches,
    addEventListener: vi.fn((type: string, handler: (e: MediaQueryListEvent) => void) => {
      if (type === 'change') listeners.push(handler);
    }),
    removeEventListener: vi.fn((type: string, handler: (e: MediaQueryListEvent) => void) => {
      const idx = listeners.indexOf(handler);
      if (idx !== -1) listeners.splice(idx, 1);
    }),
    dispatchChange(matches: boolean) {
      listeners.forEach((l) => l({ matches } as MediaQueryListEvent));
    },
    get listenerCount() { return listeners.length; },
  };
  return mql;
}

function installMatchMedia(mql: ReturnType<typeof buildMockMql> | null) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: mql === null ? undefined : (_query: string) => mql,
  });
}

// ---------------------------------------------------------------------------
// [GC-1] Normal listener registration and cleanup
// ---------------------------------------------------------------------------

describe('[GC-1] Header matchMedia listener lifecycle', () => {
  afterEach(() => {
    // Restore jsdom default (undefined) after each test
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      configurable: true,
      value: undefined,
    });
  });

  it('registers a change listener on mount', () => {
    const mql = buildMockMql();
    installMatchMedia(mql);

    render(<Header />);

    expect(mql.addEventListener).toHaveBeenCalledWith('change', expect.any(Function));
    expect(mql.listenerCount).toBe(1);
  });

  it('[GC-1] removes the change listener on unmount — no closure leak', () => {
    const mql = buildMockMql();
    installMatchMedia(mql);

    const { unmount } = render(<Header />);
    expect(mql.listenerCount).toBe(1);

    unmount();

    // [GC-1] After unmount, the listener must be removed.
    // If removeEventListener is never called, the handleChange closure keeps
    // setNavOpen → the React fiber → the entire Header subtree alive in memory.
    expect(mql.removeEventListener).toHaveBeenCalledWith('change', expect.any(Function));
    expect(mql.listenerCount).toBe(0);
  });

  it('[GC-1] listener handler and removeEventListener receive the same function reference', () => {
    let registeredHandler: ((e: MediaQueryListEvent) => void) | null = null;
    let removedHandler: ((e: MediaQueryListEvent) => void) | null = null;

    const mql = {
      matches: false,
      addEventListener: vi.fn((_type: string, h: (e: MediaQueryListEvent) => void) => {
        registeredHandler = h;
      }),
      removeEventListener: vi.fn((_type: string, h: (e: MediaQueryListEvent) => void) => {
        removedHandler = h;
      }),
    };
    installMatchMedia(mql as ReturnType<typeof buildMockMql>);

    const { unmount } = render(<Header />);
    unmount();

    expect(registeredHandler).not.toBeNull();
    expect(removedHandler).not.toBeNull();
    // Same reference means removeEventListener actually removes what was added.
    // A new function reference means the GC-1 leak is present.
    expect(registeredHandler).toBe(removedHandler);
  });

  it('[GC-1] matchMedia throws (LWS membrane may block) — no error thrown', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      configurable: true,
      value: () => { throw new Error('LWS proxy membrane blocked matchMedia'); },
    });
    expect(() => render(<Header />)).not.toThrow();
  });

  it('[GC-1] addEventListener throwing silently (LWS trap) — mount and unmount do not throw', () => {
    const mql = {
      matches: false,
      addEventListener: vi.fn(() => { throw new Error('LWS blocked addEventListener'); }),
      removeEventListener: vi.fn(),
    };
    installMatchMedia(mql as ReturnType<typeof buildMockMql>);

    let unmount: () => void;
    expect(() => {
      const result = render(<Header />);
      unmount = result.unmount;
    }).not.toThrow();
    // Since addEventListener threw, the effect returned early — cleanup is a no-op
    expect(() => unmount()).not.toThrow();
  });

  it('[GC-1] removeEventListener throwing (LWS membrane) — unmount does not throw', () => {
    const mql = {
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(() => { throw new Error('LWS blocked removeEventListener'); }),
    };
    installMatchMedia(mql as ReturnType<typeof buildMockMql>);

    const { unmount } = render(<Header />);
    expect(() => unmount()).not.toThrow();
  });

  it('desktop breakpoint match closes nav (functional path)', () => {
    const mql = buildMockMql(false);
    installMatchMedia(mql);

    const { getByRole } = render(<Header />);
    const menuBtn = getByRole('button', { name: 'Menu' });

    // Open nav
    act(() => { menuBtn.click(); });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'true');

    // Simulate viewport crossing 1024px
    act(() => { mql.dispatchChange(true); });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
  });

  it('[GC-1] after unmount, dispatchChange does not invoke any listener', () => {
    const mql = buildMockMql(false);
    installMatchMedia(mql);

    const { unmount } = render(<Header />);
    unmount();

    // After unmount the listener is removed — dispatching must not throw and
    // must not invoke any closed-over setNavOpen on a dead fiber.
    expect(() => act(() => { mql.dispatchChange(true); })).not.toThrow();
    expect(mql.listenerCount).toBe(0);
  });

  it('[GC-1] matchMedia undefined (jsdom default) — no error thrown', () => {
    // Ensure the guard `typeof window.matchMedia !== 'function'` works correctly
    installMatchMedia(null); // sets matchMedia to undefined
    expect(() => render(<Header />)).not.toThrow();
  });
});
