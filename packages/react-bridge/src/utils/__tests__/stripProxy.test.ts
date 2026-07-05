/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Regression tests for the TypeScript stripProxy used in GraphQLGateway.
 * The algorithm must match packages/react-bridge/__tests__/stripProxy.test.ts.
 */
import { stripProxy } from '../stripProxy';

describe('stripProxy (TS) — primitive passthrough', () => {
  it('passes through null', () => expect(stripProxy(null)).toBeNull());
  it('passes through string', () => expect(stripProxy('hello')).toBe('hello'));
  it('passes through number', () => expect(stripProxy(42)).toBe(42));
  it('passes through boolean', () => expect(stripProxy(true)).toBe(true));
  it('strips undefined', () => expect(stripProxy(undefined)).toBeUndefined());
});

describe('stripProxy (TS) — objects and arrays', () => {
  it('copies a flat object', () => {
    expect(stripProxy({ a: 1, b: 'two' })).toEqual({ a: 1, b: 'two' });
  });

  it('deep-copies nested objects', () => {
    const input = { outer: { inner: 42 } };
    const result = stripProxy(input);
    expect(result).toEqual({ outer: { inner: 42 } });
    expect(result).not.toBe(input);
  });

  it('copies arrays', () => {
    expect(stripProxy([1, 2, 3])).toEqual([1, 2, 3]);
  });

  it('strips undefined values from objects', () => {
    const r = stripProxy({ a: 1, b: undefined }) as Record<string, unknown>;
    expect(r).toHaveProperty('a', 1);
    expect(r).not.toHaveProperty('b');
  });
});

describe('stripProxy (TS) — special types', () => {
  it('Date → ISO string', () => {
    expect(stripProxy(new Date('2026-01-15T12:00:00.000Z'))).toBe('2026-01-15T12:00:00.000Z');
  });

  it('Map → plain object', () => {
    expect(stripProxy(new Map([['k', 'v']]))).toEqual({ k: 'v' });
  });

  it('Set → array', () => {
    expect(stripProxy(new Set([1, 2]))).toEqual([1, 2]);
  });

  it('BigInt → string', () => {
    expect(stripProxy(BigInt(42))).toBe('42');
  });
});

describe('stripProxy (TS) — circular reference', () => {
  it('throws on circular object reference', () => {
    const obj: Record<string, unknown> = { a: 1 };
    obj.self = obj;
    expect(() => stripProxy(obj)).toThrow(/Circular reference detected/);
  });

  it('does not throw for shared non-circular references', () => {
    const shared = { x: 1 };
    expect(() => stripProxy({ a: shared, b: shared })).not.toThrow();
  });
});
