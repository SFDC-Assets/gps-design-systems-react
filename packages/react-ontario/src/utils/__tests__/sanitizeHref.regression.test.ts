/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Guard tests for hyphen preservation in sanitizeHref.
 *
 * These tests prevent regression to the /[ -]/ character-class bug, where
 * the regex range from space (0x20) to hyphen (0x2D) would silently strip
 * hyphens from all URLs — corrupting dashed hostnames, paths, tel: numbers,
 * and hash fragments. The correct regex is /[\x00-\x1f\x7f]/ (C0 + DEL only).
 */
import { sanitizeHref } from '../sanitizeHref';

describe('sanitizeHref — hyphen preservation (regression guard)', () => {
  it('preserves hyphens in hash fragments (#main-content)', () => {
    expect(sanitizeHref('#main-content')).toBe('#main-content');
  });

  it('preserves hyphens in hyphenated path segments (/to-page)', () => {
    expect(sanitizeHref('/path/to-page')).toBe('/path/to-page');
  });

  it('preserves hyphens in hyphenated hostname (example-agency.gov)', () => {
    expect(sanitizeHref('https://example-agency.gov.on.ca')).toBe(
      'https://example-agency.gov.on.ca',
    );
  });

  it('preserves hyphens in tel: numbers (tel:+1-800-555-1234)', () => {
    expect(sanitizeHref('tel:+1-800-555-1234')).toBe('tel:+1-800-555-1234');
  });

  it('preserves hyphens in relative path segments (../back-link)', () => {
    expect(sanitizeHref('../back-link')).toBe('../back-link');
  });

  it('preserves hyphens in deeply nested Ontario paths', () => {
    const url = 'https://ontario.ca/en/sign-in-to-your-account';
    expect(sanitizeHref(url)).toBe(url);
  });

  it('preserves hyphens in mailto: address with dashed domain', () => {
    expect(sanitizeHref('mailto:info@my-ministry.gov.on.ca')).toBe(
      'mailto:info@my-ministry.gov.on.ca',
    );
  });

  it('still strips null-byte prefix and blocks javascript: scheme', () => {
    expect(sanitizeHref('\x00javascript:alert(1)')).toBe('#');
  });
});
