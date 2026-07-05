/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Tests for gov-components' local copy of sanitizeHref.
 * Mirrors the react-uswds test suite — both copies must behave identically.
 * The [ -] hyphen-corruption regression tests are included.
 */
import { sanitizeHref } from '../sanitizeHref';

describe('sanitizeHref (gov-components)', () => {
  // ── Falsy inputs ─────────────────────────────────────────────────────────
  it('returns "#" for undefined', () => {
    expect(sanitizeHref(undefined)).toBe('#');
  });
  it('returns "#" for null', () => {
    expect(sanitizeHref(null)).toBe('#');
  });
  it('returns "#" for empty string', () => {
    expect(sanitizeHref('')).toBe('#');
  });

  // ── Safe protocols ────────────────────────────────────────────────────────
  it('allows https:// URLs', () => {
    expect(sanitizeHref('https://designsystem.digital.gov')).toBe(
      'https://designsystem.digital.gov'
    );
  });
  it('allows http:// URLs', () => {
    expect(sanitizeHref('http://example.com')).toBe('http://example.com');
  });
  it('allows mailto: URIs', () => {
    expect(sanitizeHref('mailto:contact@agency.gov')).toBe(
      'mailto:contact@agency.gov'
    );
  });
  it('allows tel: URIs', () => {
    expect(sanitizeHref('tel:+12025551234')).toBe('tel:+12025551234');
  });

  // ── Safe relative paths ───────────────────────────────────────────────────
  it('allows absolute-path relative URLs (/page)', () => {
    expect(sanitizeHref('/about')).toBe('/about');
  });
  it('allows hash fragments (#section)', () => {
    expect(sanitizeHref('#main-content')).toBe('#main-content');
  });
  it('allows relative paths (./page)', () => {
    expect(sanitizeHref('./page')).toBe('./page');
  });
  it('allows bare relative filenames without scheme', () => {
    expect(sanitizeHref('page.html')).toBe('page.html');
  });

  // ── Blocking ──────────────────────────────────────────────────────────────
  it('blocks javascript: (lowercase)', () => {
    expect(sanitizeHref('javascript:alert(1)')).toBe('#');
  });
  it('blocks javascript: with mixed case', () => {
    expect(sanitizeHref('JaVaScRiPt:alert(1)')).toBe('#');
  });
  it('blocks data: URIs', () => {
    expect(sanitizeHref('data:text/html,<script>alert(1)</script>')).toBe('#');
  });
  it('blocks vbscript: URIs', () => {
    expect(sanitizeHref('vbscript:MsgBox(1)')).toBe('#');
  });
  it('blocks file: URIs', () => {
    expect(sanitizeHref('file:///etc/passwd')).toBe('#');
  });

  // ── Hyphen preservation (regression guard for /[ -]/ character-class bug) ──
  it('preserves hyphens in hash fragments (#main-content)', () => {
    expect(sanitizeHref('#main-content')).toBe('#main-content');
  });
  it('preserves hyphens in path segments (/service-finder)', () => {
    expect(sanitizeHref('/service-finder')).toBe('/service-finder');
  });
  it('preserves hyphens in hyphenated hostname', () => {
    expect(sanitizeHref('https://example-agency.gov')).toBe(
      'https://example-agency.gov'
    );
  });
  it('preserves hyphens in tel: numbers (tel:+1-800-555-1234)', () => {
    expect(sanitizeHref('tel:+1-800-555-1234')).toBe('tel:+1-800-555-1234');
  });
  it('preserves hyphens in mailto: address with dashed domain', () => {
    expect(sanitizeHref('mailto:info@my-agency.gov')).toBe(
      'mailto:info@my-agency.gov'
    );
  });
  it('still strips null-byte prefix and blocks javascript: scheme', () => {
    expect(sanitizeHref('\x00javascript:alert(1)')).toBe('#');
  });
});
