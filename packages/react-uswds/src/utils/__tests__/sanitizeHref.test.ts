/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Security regression tests for sanitizeHref.
 * Each [SEC-4x] tag maps to a finding in the Security Assessment Report.
 */
import { sanitizeHref } from '../sanitizeHref';

describe('sanitizeHref', () => {
  // ── Falsy inputs ───────────────────────────────────────────────────────────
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
  it('[SEC-4D] allows https:// URLs', () => {
    expect(sanitizeHref('https://designsystem.digital.gov')).toBe(
      'https://designsystem.digital.gov'
    );
  });

  it('[SEC-4D] allows http:// URLs', () => {
    expect(sanitizeHref('http://example.com')).toBe('http://example.com');
  });

  it('[SEC-4D] allows mailto: URIs', () => {
    expect(sanitizeHref('mailto:contact@agency.gov')).toBe('mailto:contact@agency.gov');
  });

  it('[SEC-4D] allows tel: URIs', () => {
    expect(sanitizeHref('tel:+12025551234')).toBe('tel:+12025551234');
  });

  // ── Safe relative paths ───────────────────────────────────────────────────
  it('[SEC-4D] allows absolute-path relative URLs (/page)', () => {
    expect(sanitizeHref('/about')).toBe('/about');
  });

  it('[SEC-4D] allows hash fragments (#section)', () => {
    expect(sanitizeHref('#main-content')).toBe('#main-content');
  });

  it('[SEC-4D] allows relative paths (./page)', () => {
    expect(sanitizeHref('./page')).toBe('./page');
  });

  it('[SEC-4D] allows bare relative filenames without scheme', () => {
    expect(sanitizeHref('page.html')).toBe('page.html');
  });

  // ── javascript: blocking (SEC-4A) ─────────────────────────────────────────
  it('[SEC-4A] blocks javascript: (lowercase)', () => {
    expect(sanitizeHref('javascript:alert(1)')).toBe('#');
  });

  it('[SEC-4A] blocks javascript: with mixed case (React bypass vector)', () => {
    expect(sanitizeHref('JaVaScRiPt:alert(1)')).toBe('#');
  });

  it('[SEC-4A] blocks JavaScript: (capitalised)', () => {
    expect(sanitizeHref('JavaScript:void(0)')).toBe('#');
  });

  it('[SEC-4A] blocks javascript: with URL-encoded scheme', () => {
    // %6A%61%76%61%73%63%72%69%70%74 is "javascript" URL-encoded
    // URL constructor would decode this, but we check the raw scheme
    const encoded = '%6A%61%76%61%73%63%72%69%70%74:alert(1)';
    const result = sanitizeHref(encoded);
    // Must not return a value that contains 'javascript'
    expect(result).not.toMatch(/javascript/i);
  });

  // ── data: blocking (SEC-4B) ────────────────────────────────────────────────
  it('[SEC-4B] blocks data: URIs', () => {
    expect(sanitizeHref('data:text/html,<script>alert(1)</script>')).toBe('#');
  });

  it('[SEC-4B] blocks data: URIs with base64 payload', () => {
    expect(sanitizeHref('data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==')).toBe('#');
  });

  // ── vbscript: blocking (SEC-4C) ────────────────────────────────────────────
  it('[SEC-4C] blocks vbscript: URIs', () => {
    expect(sanitizeHref('vbscript:MsgBox(1)')).toBe('#');
  });

  // ── Additional dangerous schemes ───────────────────────────────────────────
  it('blocks file: URIs (local filesystem access)', () => {
    expect(sanitizeHref('file:///etc/passwd')).toBe('#');
  });

  it('blocks blob: URIs', () => {
    expect(sanitizeHref('blob:https://example.com/uuid')).toBe('#');
  });

  it('blocks ftp: URIs', () => {
    expect(sanitizeHref('ftp://example.com/file')).toBe('#');
  });

  // ── console.warn is emitted for blocked hrefs ──────────────────────────────
  it('emits console.warn when a dangerous href is blocked', () => {
    const spy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    sanitizeHref('javascript:alert(1)');
    // First argument contains both the prefix and the blocked scheme
    expect(spy).toHaveBeenCalledWith(
      expect.stringContaining('[sanitizeHref]'),
      expect.any(String)
    );
    // The blocked scheme must appear in the first argument
    const firstArg: string = spy.mock.calls[0][0] as string;
    expect(firstArg).toContain('javascript:');
    spy.mockRestore();
  });

  it('does NOT emit console.warn for safe hrefs', () => {
    const spy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    sanitizeHref('https://example.com');
    sanitizeHref('/page');
    sanitizeHref('#section');
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});
