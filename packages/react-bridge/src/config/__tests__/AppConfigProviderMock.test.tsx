/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React from 'react';
import { renderHook } from '@testing-library/react';
import {
  AppConfigProvider,
  useConfig,
  useFeatureFlag,
  mockConfig,
} from '../__mocks__/AppConfigProvider';

function wrapper({ children }: { children: React.ReactNode }) {
  return <AppConfigProvider>{children}</AppConfigProvider>;
}

describe('AppConfigProvider mock', () => {
  it('mock exports AppConfigProvider, useConfig, useFeatureFlag, mockConfig', () => {
    expect(AppConfigProvider).toBeDefined();
    expect(useConfig).toBeDefined();
    expect(useFeatureFlag).toBeDefined();
    expect(mockConfig).toBeDefined();
  });

  it('useConfig returns mockConfig', () => {
    const { result } = renderHook(() => useConfig(), { wrapper });
    expect(result.current.orgId).toBe(mockConfig.orgId);
  });

  it('useFeatureFlag reads mockConfig featureFlags', () => {
    const { result } = renderHook(() => useFeatureFlag('newDashboard'), { wrapper });
    expect(result.current).toBe(mockConfig.featureFlags['newDashboard']);
  });

  it('mockConfig has all required fields', () => {
    expect(mockConfig.orgId).toBeDefined();
    expect(mockConfig.userId).toBeDefined();
    expect(mockConfig.isProduction).toBe(false);
    expect(typeof mockConfig.featureFlags).toBe('object');
  });
});
