/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React from 'react';
import { renderHook } from '@testing-library/react';
import { SfGpsDsUsGovProvider, useSfGpsDsUsGov } from '../SfGpsDsUsGovContext';

// ---------------------------------------------------------------------------
// useSfGpsDsUsGov inside a Provider
// ---------------------------------------------------------------------------
describe('useSfGpsDsUsGov inside a Provider', () => {
  it('returns the assetsBasePath value passed to the Provider', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <SfGpsDsUsGovProvider assetsBasePath="/static/assets">
        {children}
      </SfGpsDsUsGovProvider>
    );

    const { result } = renderHook(() => useSfGpsDsUsGov(), { wrapper });
    expect(result.current.assetsBasePath).toBe('/static/assets');
  });

  it('returns the isPreview value passed to the Provider', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <SfGpsDsUsGovProvider assetsBasePath="/assets" isPreview={true}>
        {children}
      </SfGpsDsUsGovProvider>
    );

    const { result } = renderHook(() => useSfGpsDsUsGov(), { wrapper });
    expect(result.current.isPreview).toBe(true);
  });

  it('isPreview defaults to false when not passed to Provider', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <SfGpsDsUsGovProvider assetsBasePath="/assets">
        {children}
      </SfGpsDsUsGovProvider>
    );

    const { result } = renderHook(() => useSfGpsDsUsGov(), { wrapper });
    expect(result.current.isPreview).toBe(false);
  });

  it('reflects both assetsBasePath and isPreview when both are provided', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <SfGpsDsUsGovProvider
        assetsBasePath="https://cdn.example.com/usgov"
        isPreview={false}
      >
        {children}
      </SfGpsDsUsGovProvider>
    );

    const { result } = renderHook(() => useSfGpsDsUsGov(), { wrapper });
    expect(result.current.assetsBasePath).toBe('https://cdn.example.com/usgov');
    expect(result.current.isPreview).toBe(false);
  });

  it('returns the userLocale value passed to the Provider', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <SfGpsDsUsGovProvider assetsBasePath="/assets" userLocale="fr-FR">
        {children}
      </SfGpsDsUsGovProvider>
    );

    const { result } = renderHook(() => useSfGpsDsUsGov(), { wrapper });
    expect(result.current.userLocale).toBe('fr-FR');
  });

  it('userLocale is undefined when not passed to Provider', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <SfGpsDsUsGovProvider assetsBasePath="/assets">
        {children}
      </SfGpsDsUsGovProvider>
    );

    const { result } = renderHook(() => useSfGpsDsUsGov(), { wrapper });
    expect(result.current.userLocale).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// useSfGpsDsUsGov outside a Provider (context defaults)
// ---------------------------------------------------------------------------
describe('useSfGpsDsUsGov outside a Provider', () => {
  it('returns an empty string for assetsBasePath', () => {
    const { result } = renderHook(() => useSfGpsDsUsGov());
    expect(result.current.assetsBasePath).toBe('');
  });

  it('returns false for isPreview', () => {
    const { result } = renderHook(() => useSfGpsDsUsGov());
    expect(result.current.isPreview).toBe(false);
  });

  it('returns undefined for userLocale', () => {
    const { result } = renderHook(() => useSfGpsDsUsGov());
    expect(result.current.userLocale).toBeUndefined();
  });
});
