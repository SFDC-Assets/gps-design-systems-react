/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Ported verbatim from sfGpsDsUsGovFormUtils.js — pure functions, zero framework deps.
 */

export function generateId(prefix = 'id'): string {
  return `${prefix}-${Math.random().toString(36).substring(2, 11)}`;
}

export function computeAriaDescribedBy(
  hintText: string | undefined,
  errorMessage: string | undefined,
  hintId: string,
  errorId: string
): string | null {
  const ids: string[] = [];
  if (hintText) ids.push(hintId);
  if (errorMessage) ids.push(errorId);
  return ids.length > 0 ? ids.join(' ') : null;
}

export interface OptionItem {
  value: string;
  label: string;
  [key: string]: unknown;
}

export interface DecoratedOption extends OptionItem {
  selected: boolean;
  key: number;
}

export interface DecoratedCheckboxOption extends OptionItem {
  checked: boolean;
  key: number;
}

export function parseOptionsJson(input: unknown): OptionItem[] {
  if (!input) return [];
  if (Array.isArray(input)) return input as OptionItem[];

  if (typeof input === 'object') {
    const obj = input as Record<string, unknown>;
    return obj.value !== undefined ? [obj as unknown as OptionItem] : [];
  }

  if (typeof input === 'string') {
    let jsonStr = input;
    if (
      jsonStr.includes('\\[') ||
      jsonStr.includes('\\{') ||
      jsonStr.includes('\\"')
    ) {
      jsonStr = jsonStr
        .replace(/\\\[/g, '[')
        .replace(/\\\]/g, ']')
        .replace(/\\\{/g, '{')
        .replace(/\\\}/g, '}')
        .replace(/\\"/g, '"')
        .replace(/\\\\/g, '\\');
    }
    try {
      const parsed: unknown = JSON.parse(jsonStr);
      return Array.isArray(parsed) ? (parsed as OptionItem[]) : [];
    } catch {
      return [];
    }
  }

  return [];
}

export function decorateOptions(
  options: OptionItem[],
  selectedValue: string | undefined
): DecoratedOption[] {
  return options.map((opt, i) => ({
    ...opt,
    selected: opt.value === selectedValue,
    key: i,
  }));
}

export function decorateCheckboxOptions(
  options: OptionItem[],
  selectedValues: string[] = []
): DecoratedCheckboxOption[] {
  const valuesSet = new Set(selectedValues);
  return options.map((opt, i) => ({
    ...opt,
    checked: valuesSet.has(opt.value),
    key: i,
  }));
}

export function coerceBool(value: unknown): boolean {
  return String(value).toLowerCase() !== 'false' && value !== false;
}
