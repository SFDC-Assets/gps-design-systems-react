/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Regression tests for stripProxy — the LWS membrane serializer.
 * Guards against silent data corruption for types that JSON.parse/stringify
 * handles incorrectly or throws on.
 */
import { stripProxy } from '../main/default/lwc/lwcConfigUtils/lwcConfigUtils.js';

describe('stripProxy — primitive passthrough', () => {
  it('passes through null', () => expect(stripProxy(null)).toBeNull());
  it('passes through string', () => expect(stripProxy('hello')).toBe('hello'));
  it('passes through number', () => expect(stripProxy(42)).toBe(42));
  it('passes through boolean true', () => expect(stripProxy(true)).toBe(true));
  it('passes through boolean false', () => expect(stripProxy(false)).toBe(false));
  it('passes through undefined as undefined', () => expect(stripProxy(undefined)).toBeUndefined());
});

describe('stripProxy — plain objects and arrays', () => {
  it('copies a flat object', () => {
    expect(stripProxy({ a: 1, b: 'two' })).toEqual({ a: 1, b: 'two' });
  });

  it('deep-copies a nested object', () => {
    const input = { outer: { inner: { value: 42 } } };
    const result = stripProxy(input);
    expect(result).toEqual({ outer: { inner: { value: 42 } } });
    // Must be a new object, not the same reference (proxy stripped)
    expect(result).not.toBe(input);
  });

  it('copies a flat array', () => {
    expect(stripProxy([1, 2, 3])).toEqual([1, 2, 3]);
  });

  it('deep-copies a nested array', () => {
    expect(stripProxy([[1, 2], [3, 4]])).toEqual([[1, 2], [3, 4]]);
  });

  it('strips undefined values from objects', () => {
    const result = stripProxy({ a: 1, b: undefined }) as Record<string, unknown>;
    expect(result).toHaveProperty('a', 1);
    expect(result).not.toHaveProperty('b');
  });

  it('strips function values from objects', () => {
    const result = stripProxy({ a: 1, fn: () => 'x' }) as Record<string, unknown>;
    expect(result).toHaveProperty('a', 1);
    expect(result).not.toHaveProperty('fn');
  });

  it('strips symbol values from objects', () => {
    const result = stripProxy({ a: 1, s: Symbol('x') }) as Record<string, unknown>;
    expect(result).toHaveProperty('a', 1);
    expect(result).not.toHaveProperty('s');
  });
});

describe('stripProxy — Date normalization', () => {
  it('converts Date to ISO string', () => {
    const d = new Date('2026-01-15T12:00:00.000Z');
    expect(stripProxy(d)).toBe('2026-01-15T12:00:00.000Z');
  });

  it('converts nested Date to ISO string', () => {
    const result = stripProxy({ ts: new Date('2026-01-15T12:00:00.000Z') }) as Record<string, unknown>;
    expect(result.ts).toBe('2026-01-15T12:00:00.000Z');
  });
});

describe('stripProxy — Map normalization', () => {
  it('converts a Map to a plain object', () => {
    const m = new Map([['key1', 'val1'], ['key2', 42]]);
    expect(stripProxy(m)).toEqual({ key1: 'val1', key2: 42 });
  });

  it('returns empty object for empty Map', () => {
    expect(stripProxy(new Map())).toEqual({});
  });
});

describe('stripProxy — Set normalization', () => {
  it('converts a Set to an array', () => {
    const s = new Set([1, 2, 3]);
    expect(stripProxy(s)).toEqual([1, 2, 3]);
  });

  it('returns empty array for empty Set', () => {
    expect(stripProxy(new Set())).toEqual([]);
  });
});

describe('stripProxy — BigInt normalization', () => {
  it('converts BigInt to decimal string (no throw, no data loss for safe integers)', () => {
    // Use BigInt('9007199254740993') — the numeric literal 9007199254740993
    // loses precision before BigInt() sees it (JS float64 rounds to MAX_SAFE_INTEGER).
    expect(stripProxy(BigInt('9007199254740993'))).toBe('9007199254740993');
  });

  it('converts BigInt in nested object', () => {
    const result = stripProxy({ cursor: BigInt(42) }) as Record<string, unknown>;
    expect(result.cursor).toBe('42');
  });
});

describe('stripProxy — circular reference protection', () => {
  it('throws a clear error on circular reference in object', () => {
    const obj: Record<string, unknown> = { a: 1 };
    obj.self = obj; // circular
    expect(() => stripProxy(obj)).toThrow(/Circular reference detected/);
  });

  it('throws a clear error on circular reference in array', () => {
    const arr: unknown[] = [1, 2];
    arr.push(arr); // circular
    expect(() => stripProxy(arr)).toThrow(/Circular reference detected/);
  });

  it('does NOT throw for two references to the same object (non-circular DAG)', () => {
    const shared = { x: 1 };
    // This IS valid and must not throw — same reference appearing twice
    // is not a cycle (no path from shared back to itself)
    const obj = { a: shared, b: shared };
    expect(() => stripProxy(obj)).not.toThrow();
    expect(stripProxy(obj)).toEqual({ a: { x: 1 }, b: { x: 1 } });
  });
});

describe('stripProxy — NaN and Infinity', () => {
  it('passes through NaN (same as JSON which converts to null — but we keep the number)', () => {
    // stripProxy does not special-case NaN — it is typeof 'number' and passes through
    // Note: JSON.stringify(NaN) → 'null', but stripProxy keeps it as NaN
    // Components that need null-safe NaN handling must handle this themselves
    expect(typeof stripProxy(NaN)).toBe('number');
    expect(Number.isNaN(stripProxy(NaN) as number)).toBe(true);
  });
});
