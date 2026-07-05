/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React from 'react';
import { renderHook } from '@testing-library/react';
import { SfGpsDsUsGovProvider } from '../../context/SfGpsDsUsGovContext';
import { useAssets } from '../useAssets';

// Helper: build a wrapper that supplies a given assetsBasePath to the provider.
function makeWrapper(assetsBasePath: string) {
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <SfGpsDsUsGovProvider assetsBasePath={assetsBasePath}>
        {children}
      </SfGpsDsUsGovProvider>
    );
  };
}

describe('useAssets — URL construction', () => {
  it('spriteUrl is <assetsBasePath>/img/sprite.svg', () => {
    const { result } = renderHook(() => useAssets(), {
      wrapper: makeWrapper('/assets'),
    });
    expect(result.current.spriteUrl).toBe('/assets/img/sprite.svg');
  });

  it('flagUrl is <assetsBasePath>/img/us_flag_small.png', () => {
    const { result } = renderHook(() => useAssets(), {
      wrapper: makeWrapper('/assets'),
    });
    expect(result.current.flagUrl).toBe('/assets/img/us_flag_small.png');
  });

  it('dotGovIconUrl is <assetsBasePath>/img/icon-dot-gov.svg', () => {
    const { result } = renderHook(() => useAssets(), {
      wrapper: makeWrapper('/assets'),
    });
    expect(result.current.dotGovIconUrl).toBe('/assets/img/icon-dot-gov.svg');
  });

  it('httpsIconUrl is <assetsBasePath>/img/icon-https.svg', () => {
    const { result } = renderHook(() => useAssets(), {
      wrapper: makeWrapper('/assets'),
    });
    expect(result.current.httpsIconUrl).toBe('/assets/img/icon-https.svg');
  });

  it('fontsBaseUrl is <assetsBasePath>/fonts', () => {
    const { result } = renderHook(() => useAssets(), {
      wrapper: makeWrapper('/assets'),
    });
    expect(result.current.fontsBaseUrl).toBe('/assets/fonts');
  });
});

describe('useAssets — trailing slash normalization', () => {
  it('does not produce a double slash when assetsBasePath has a trailing slash', () => {
    const { result } = renderHook(() => useAssets(), {
      wrapper: makeWrapper('/assets/'),
    });
    expect(result.current.spriteUrl).toBe('/assets/img/sprite.svg');
    expect(result.current.flagUrl).toBe('/assets/img/us_flag_small.png');
  });

  it('handles multiple trailing slashes', () => {
    const { result } = renderHook(() => useAssets(), {
      wrapper: makeWrapper('/assets//'),
    });
    // Only the last slash is removed by the single replace(/\/$/, ""),
    // so "/assets//" becomes "/assets/" and the final URL has a double-slash.
    // This documents the known limitation of single-pass trailing-slash removal.
    expect(result.current.spriteUrl).toMatch(/\/\/img/);
  });
});

describe('useAssets — empty assetsBasePath', () => {
  it('spriteUrl starts with /img/ when assetsBasePath is empty', () => {
    const { result } = renderHook(() => useAssets(), {
      wrapper: makeWrapper(''),
    });
    expect(result.current.spriteUrl).toBe('/img/sprite.svg');
  });

  it('flagUrl starts with /img/ when assetsBasePath is empty', () => {
    const { result } = renderHook(() => useAssets(), {
      wrapper: makeWrapper(''),
    });
    expect(result.current.flagUrl).toBe('/img/us_flag_small.png');
  });

  it('fontsBaseUrl is /fonts when assetsBasePath is empty', () => {
    const { result } = renderHook(() => useAssets(), {
      wrapper: makeWrapper(''),
    });
    expect(result.current.fontsBaseUrl).toBe('/fonts');
  });
});

describe('useAssets — absolute CDN base path', () => {
  it('correctly prepends a full URL base', () => {
    const base = 'https://cdn.example.com/usgov';
    const { result } = renderHook(() => useAssets(), {
      wrapper: makeWrapper(base),
    });
    expect(result.current.spriteUrl).toBe(`${base}/img/sprite.svg`);
    expect(result.current.flagUrl).toBe(`${base}/img/us_flag_small.png`);
  });
});
