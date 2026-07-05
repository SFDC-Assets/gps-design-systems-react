/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { renderHook } from '@testing-library/react';
import { useAccStyleTokens } from '../useAccStyleTokens';

// Helper: set a CSS custom property on document.documentElement and
// return a cleanup function that removes it.
function setCssVar(name: string, value: string): () => void {
  document.documentElement.style.setProperty(name, value);
  return () => document.documentElement.style.removeProperty(name);
}

describe('useAccStyleTokens — CSS var mapping', () => {
  it('maps --theme-color-primary to primaryColor', () => {
    const cleanup = setCssVar('--theme-color-primary', '#0050d8');
    const { result } = renderHook(() => useAccStyleTokens());
    expect(result.current.primaryColor).toBe('#0050d8');
    cleanup();
  });

  it('maps --theme-color-base-ink to textColor', () => {
    const cleanup = setCssVar('--theme-color-base-ink', '#1b1b1b');
    const { result } = renderHook(() => useAccStyleTokens());
    expect(result.current.textColor).toBe('#1b1b1b');
    cleanup();
  });

  it('maps --theme-font-sans to fontFamily', () => {
    const cleanup = setCssVar('--theme-font-sans', 'Source Sans Pro, sans-serif');
    const { result } = renderHook(() => useAccStyleTokens());
    expect(result.current.fontFamily).toBe('Source Sans Pro, sans-serif');
    cleanup();
  });

  it('omits keys whose CSS var is not set', () => {
    // Ensure the property is absent
    document.documentElement.style.removeProperty('--theme-color-warning');
    const { result } = renderHook(() => useAccStyleTokens());
    expect(result.current).not.toHaveProperty('warningColor');
  });
});

describe('useAccStyleTokens — overrides', () => {
  it('override takes precedence over computed value', () => {
    const cleanup = setCssVar('--theme-color-primary', '#0050d8');
    const { result } = renderHook(() =>
      useAccStyleTokens({ primaryColor: '#ff0000' })
    );
    expect(result.current.primaryColor).toBe('#ff0000');
    cleanup();
  });

  it('override can add keys not in TOKEN_MAP', () => {
    const { result } = renderHook(() =>
      useAccStyleTokens({ customBrandColor: '#abcdef' })
    );
    expect(result.current.customBrandColor).toBe('#abcdef');
  });

  it('returns empty object when no CSS vars are set and no overrides', () => {
    // Clear all vars that TOKEN_MAP references
    const vars = [
      '--theme-color-primary', '--theme-color-primary-dark', '--theme-color-primary-light',
      '--theme-color-base-lightest', '--theme-color-base-ink', '--theme-color-base',
      '--theme-color-primary-vivid', '--theme-color-secondary', '--theme-color-secondary-dark',
      '--theme-font-sans', '--theme-body-font-size',
      '--theme-color-error', '--theme-color-warning', '--theme-color-success',
    ];
    vars.forEach((v) => document.documentElement.style.removeProperty(v));
    const { result } = renderHook(() => useAccStyleTokens());
    expect(Object.keys(result.current)).toHaveLength(0);
  });
});

describe('useAccStyleTokens — SSR safety', () => {
  it('returns an object (does not throw) when window is available', () => {
    const { result } = renderHook(() => useAccStyleTokens());
    expect(typeof result.current).toBe('object');
  });
});

describe('useAccStyleTokens — scopeElement parameter', () => {
  it('reads from scopeElement instead of document.documentElement when provided', () => {
    // Create a detached element and set a custom property on it — not on :root.
    const scopeEl = document.createElement('div');
    document.body.appendChild(scopeEl);
    scopeEl.style.setProperty('--theme-color-primary', '#ff0000');

    const { result } = renderHook(() =>
      useAccStyleTokens(undefined, scopeEl)
    );

    // The scoped element has the token; document.documentElement does not.
    expect(result.current.primaryColor).toBe('#ff0000');

    document.body.removeChild(scopeEl);
  });

  it('does not bleed tokens from document.documentElement when scopeElement is set to an unrelated element', () => {
    // Set a token on :root but use a scopeEl that does NOT inherit it
    // (a detached element inherits from the stacking context, but we can
    // verify the scopeElement path is taken by checking a prop only set there).
    document.documentElement.style.setProperty('--theme-color-primary', '#0000ff');
    const scopeEl = document.createElement('div');
    // Do NOT append to document so it doesn't inherit from :root
    // (detached elements return empty string for computed custom props)
    const { result } = renderHook(() =>
      useAccStyleTokens(undefined, scopeEl)
    );
    // detached element — property not inherited — should be absent or empty
    expect(result.current.primaryColor ?? '').toBe('');
    document.documentElement.style.removeProperty('--theme-color-primary');
  });

  it('falls back to document.documentElement when scopeElement is undefined', () => {
    document.documentElement.style.setProperty('--theme-color-primary', '#00ff00');
    const { result } = renderHook(() => useAccStyleTokens());
    expect(result.current.primaryColor).toBe('#00ff00');
    document.documentElement.style.removeProperty('--theme-color-primary');
  });
});
