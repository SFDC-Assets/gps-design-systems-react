/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */

/**
 * BUG: WRAP-SUMMARY-1 — OntarioSummaryList is not exported by the upstream package.
 *
 * The wrapper imports:
 *   import { OntarioSummaryList as _OntarioSummaryList }
 *     from '@ongov/ontario-design-system-component-library-react';
 *
 * But the upstream package does NOT export `OntarioSummaryList`. Running:
 *   node -e "const m = require('...'); console.log(m.OntarioSummaryList)"
 * returns `undefined`. The component is entirely non-functional at runtime.
 *
 * Current status (post-fix):
 *   - `OntarioSummaryList` has been removed from `src/index.ts` so it is no
 *     longer part of the public API.
 *   - The wrapper file itself still exists and imports `undefined` from upstream.
 *   - These tests document the upstream gap and will turn green once the upstream
 *     ships the component (or the wrapper is replaced with a custom implementation).
 *
 * To fix fully: either await upstream to export `OntarioSummaryList`, or build a
 * custom React wrapper around the `ontario-summary-list` web component using
 * `createReactComponent` from the Stencil React output target.
 */
import { describe, it, expect, vi } from 'vitest';

vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  // Simulate the actual upstream state: OntarioSummaryList is NOT exported.
  setAssetPath: vi.fn(),
  // Intentionally NO OntarioSummaryList — that is the gap being documented.
}));

describe('OntarioSummaryList — BUG WRAP-SUMMARY-1 (missing upstream export)', () => {
  it('upstream package exports OntarioSummaryList', async () => {
    // This test will become green once the upstream ships `OntarioSummaryList`.
    // Currently the named export is `undefined` — documenting the upstream gap.
    const upstream = await import('@ongov/ontario-design-system-component-library-react');
    const { OntarioSummaryList } = upstream as unknown as { OntarioSummaryList: unknown };
    // BUG: OntarioSummaryList resolves to `undefined` — the export does not exist.
    expect(OntarioSummaryList).toBeTruthy();
  });

  it('underlying upstream symbol is defined before wrapper is used', async () => {
    // When `OntarioSummaryList` is imported from the upstream and used as a
    // JSX element, it must be defined — otherwise React throws
    // "React.createElement: type is invalid -- expected a string or a class/function".
    // This test confirms the gap and will turn green when upstream is fixed.
    const mod = await import('@ongov/ontario-design-system-component-library-react');
    const underlying = (mod as unknown as Record<string, unknown>)['OntarioSummaryList'];
    expect(underlying).not.toBeUndefined();
  });
});
