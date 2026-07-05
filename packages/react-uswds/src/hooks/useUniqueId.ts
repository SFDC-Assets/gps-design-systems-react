/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { useId } from 'react';

/**
 * Returns a stable unique ID for the lifetime of the component.
 *
 * Uses React.useId() (React 18+) which is:
 *   - Stable across re-renders and Concurrent Mode interruptions
 *   - SSR hydration-safe: server and client produce the same ID for the same
 *     ordinal position in the tree, preventing LWR SSR hydration mismatches
 *   - Guaranteed unique within a tree by ordinal position (zero collision probability)
 *
 * Prior implementation used Math.random() + useState, which produced
 * non-deterministic IDs that broke SSR hydration and axe-core snapshot CI.
 * Math.random() has no LWS constraint — the migration is a correctness fix.
 * See ARCHITECTURE.md §4.2 Decision 5.
 */
export function useUniqueId(prefix: string): string {
  const reactId = useId();
  // useId() returns ':r0:', ':r1:', etc. Strip colons for use in HTML id attributes,
  // which technically permit colons but cause CSS selector escaping issues.
  return `${prefix}-${reactId.replace(/:/g, '')}`;
}
