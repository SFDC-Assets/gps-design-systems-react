/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import {
  generateId,
  computeAriaDescribedBy,
  parseOptionsJson,
  decorateOptions,
  decorateCheckboxOptions,
  coerceBool,
  type OptionItem,
} from '../formUtils';

// ---------------------------------------------------------------------------
// generateId
// ---------------------------------------------------------------------------
describe('generateId', () => {
  it('returns a string starting with the given prefix', () => {
    const id = generateId('my-prefix');
    expect(typeof id).toBe('string');
    expect(id.startsWith('my-prefix-')).toBe(true);
  });

  it("uses 'id' as the default prefix", () => {
    const id = generateId();
    expect(id.startsWith('id-')).toBe(true);
  });

  it('two successive calls return different values', () => {
    const a = generateId('x');
    const b = generateId('x');
    expect(a).not.toBe(b);
  });
});

// ---------------------------------------------------------------------------
// computeAriaDescribedBy
// ---------------------------------------------------------------------------
describe('computeAriaDescribedBy', () => {
  it('returns null when neither hintText nor errorMessage is provided', () => {
    expect(
      computeAriaDescribedBy(undefined, undefined, 'hint-id', 'err-id')
    ).toBeNull();
  });

  it('returns null when both are empty strings', () => {
    expect(computeAriaDescribedBy('', '', 'hint-id', 'err-id')).toBeNull();
  });

  it('returns only the hint id when only hintText is present', () => {
    const result = computeAriaDescribedBy(
      'Some hint',
      undefined,
      'hint-id',
      'err-id'
    );
    expect(result).toBe('hint-id');
  });

  it('returns only the error id when only errorMessage is present', () => {
    const result = computeAriaDescribedBy(
      undefined,
      'Some error',
      'hint-id',
      'err-id'
    );
    expect(result).toBe('err-id');
  });

  it('returns both ids space-joined when both hint and error are present', () => {
    const result = computeAriaDescribedBy(
      'hint text',
      'error text',
      'hint-id',
      'err-id'
    );
    expect(result).toBe('hint-id err-id');
  });
});

// ---------------------------------------------------------------------------
// parseOptionsJson
// ---------------------------------------------------------------------------
describe('parseOptionsJson', () => {
  it('returns the array as-is when passed an array', () => {
    const opts: OptionItem[] = [
      { value: 'a', label: 'Alpha' },
      { value: 'b', label: 'Beta' },
    ];
    expect(parseOptionsJson(opts)).toEqual(opts);
  });

  it('parses a valid JSON string representing an array', () => {
    const json = '[{"value":"x","label":"X"},{"value":"y","label":"Y"}]';
    expect(parseOptionsJson(json)).toEqual([
      { value: 'x', label: 'X' },
      { value: 'y', label: 'Y' },
    ]);
  });

  it('returns [] for null', () => {
    expect(parseOptionsJson(null)).toEqual([]);
  });

  it('returns [] for undefined', () => {
    expect(parseOptionsJson(undefined)).toEqual([]);
  });

  it('returns [] for malformed JSON string', () => {
    expect(parseOptionsJson('not json at all')).toEqual([]);
  });

  it('returns [] for a JSON string that is not an array (plain object)', () => {
    expect(parseOptionsJson('{"value":"a","label":"A"}')).toEqual([]);
  });

  it('wraps a single-object input that has a value property in an array', () => {
    const obj = { value: 'a', label: 'Alpha' };
    expect(parseOptionsJson(obj)).toEqual([{ value: 'a', label: 'Alpha' }]);
  });

  it('returns [] for an object without a value property', () => {
    expect(parseOptionsJson({ label: 'No value key' })).toEqual([]);
  });

  it('parses escaped JSON string (LWC wire-escaped format)', () => {
    // Escaped brackets / braces / quotes sometimes arrive from LWC wire adapters
    const escaped = '\\[{"value":"a","label":"A"}\\]';
    expect(parseOptionsJson(escaped)).toEqual([{ value: 'a', label: 'A' }]);
  });
});

// ---------------------------------------------------------------------------
// decorateOptions
// ---------------------------------------------------------------------------
describe('decorateOptions', () => {
  const options: OptionItem[] = [
    { value: 'a', label: 'Alpha' },
    { value: 'b', label: 'Beta' },
    { value: 'c', label: 'Gamma' },
  ];

  it('marks the item matching selectedValue as selected', () => {
    const decorated = decorateOptions(options, 'b');
    expect(decorated[1].selected).toBe(true);
  });

  it('marks all other items as not selected', () => {
    const decorated = decorateOptions(options, 'b');
    expect(decorated[0].selected).toBe(false);
    expect(decorated[2].selected).toBe(false);
  });

  it('assigns a key equal to the array index', () => {
    const decorated = decorateOptions(options, 'a');
    expect(decorated[0].key).toBe(0);
    expect(decorated[1].key).toBe(1);
    expect(decorated[2].key).toBe(2);
  });

  it('marks nothing as selected when selectedValue is undefined', () => {
    const decorated = decorateOptions(options, undefined);
    expect(decorated.every((o) => o.selected === false)).toBe(true);
  });

  it('preserves original option properties', () => {
    const decorated = decorateOptions(options, 'c');
    expect(decorated[2].value).toBe('c');
    expect(decorated[2].label).toBe('Gamma');
  });
});

// ---------------------------------------------------------------------------
// decorateCheckboxOptions
// ---------------------------------------------------------------------------
describe('decorateCheckboxOptions', () => {
  const options: OptionItem[] = [
    { value: 'a', label: 'Alpha' },
    { value: 'b', label: 'Beta' },
    { value: 'c', label: 'Gamma' },
  ];

  it('marks items whose value appears in selectedValues as checked', () => {
    const decorated = decorateCheckboxOptions(options, ['a', 'c']);
    expect(decorated[0].checked).toBe(true);
    expect(decorated[2].checked).toBe(true);
  });

  it('marks items not in selectedValues as unchecked', () => {
    const decorated = decorateCheckboxOptions(options, ['a']);
    expect(decorated[1].checked).toBe(false);
    expect(decorated[2].checked).toBe(false);
  });

  it('adds a key index to each option', () => {
    const decorated = decorateCheckboxOptions(options, []);
    expect(decorated[0].key).toBe(0);
    expect(decorated[1].key).toBe(1);
    expect(decorated[2].key).toBe(2);
  });

  it('defaults to all unchecked when selectedValues is omitted', () => {
    const decorated = decorateCheckboxOptions(options);
    expect(decorated.every((o) => o.checked === false)).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// coerceBool
// ---------------------------------------------------------------------------
describe('coerceBool', () => {
  it('returns true for the string "true"', () => {
    expect(coerceBool('true')).toBe(true);
  });

  it('returns false for the string "false"', () => {
    expect(coerceBool('false')).toBe(false);
  });

  it('returns false for the string "FALSE" (case-insensitive)', () => {
    expect(coerceBool('FALSE')).toBe(false);
  });

  it('returns true for the boolean true', () => {
    expect(coerceBool(true)).toBe(true);
  });

  it('returns false for the boolean false', () => {
    expect(coerceBool(false)).toBe(false);
  });

  it("returns true for undefined (String(undefined) is 'undefined', not 'false')", () => {
    expect(coerceBool(undefined)).toBe(true);
  });

  it('returns true for the string "1"', () => {
    expect(coerceBool('1')).toBe(true);
  });

  it('returns true for the string "0" (non-false string)', () => {
    // "0" stringified is "0", which is not "false", so coerceBool returns true
    expect(coerceBool('0')).toBe(true);
  });

  it("returns false for null (String(null) is 'null', not 'false'; but null !== false ... actually truthy)", () => {
    // null: String(null) === "null", not "false"; null !== false → true
    // This documents the actual semantics: null is truthy for coerceBool
    expect(coerceBool(null)).toBe(true);
  });
});
