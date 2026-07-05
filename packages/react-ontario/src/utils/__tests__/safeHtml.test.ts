/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { safeHtml, resetPurifier } from '../safeHtml';

describe('safeHtml', () => {
  it("returns { __html: '' } for an empty string", () => {
    expect(safeHtml('')).toEqual({ __html: '' });
  });

  it('returns the { __html } shape for any input', () => {
    const result = safeHtml('<p>Hello</p>');
    expect(result).toHaveProperty('__html');
    expect(typeof result.__html).toBe('string');
  });

  it('passes clean HTML through unchanged', () => {
    const clean = '<p>Hello <strong>world</strong></p>';
    const { __html } = safeHtml(clean);
    expect(__html).toContain('Hello');
    expect(__html).toContain('<strong>world</strong>');
  });

  it('strips <script> tags', () => {
    const dirty = '<p>Safe</p><script>alert(1)</script>';
    const { __html } = safeHtml(dirty);
    expect(__html).not.toContain('<script');
    expect(__html).not.toContain('alert(1)');
  });

  it('strips onerror attributes', () => {
    const dirty = '<img src="x" onerror="alert(1)">';
    const { __html } = safeHtml(dirty);
    expect(__html).not.toContain('onerror');
  });

  it('strips onclick attributes', () => {
    const dirty = '<button onclick="evil()">Click</button>';
    const { __html } = safeHtml(dirty);
    expect(__html).not.toContain('onclick');
  });

  it('strips onload attributes', () => {
    const dirty = '<body onload="doSomething()">content</body>';
    const { __html } = safeHtml(dirty);
    expect(__html).not.toContain('onload');
  });

  it('preserves text content after sanitization', () => {
    const input = '<p>Important content here</p><script>bad()</script>';
    const { __html } = safeHtml(input);
    expect(__html).toContain('Important content here');
  });

  it('strips <style> tags (in FORBID_TAGS list)', () => {
    const dirty = '<p>Text</p><style>body { background: red }</style>';
    const { __html } = safeHtml(dirty);
    expect(__html).not.toContain('<style');
    expect(__html).not.toContain('background');
  });

  it('strips <iframe> tags', () => {
    const dirty = '<p>text</p><iframe src="evil.com"></iframe>';
    const { __html } = safeHtml(dirty);
    expect(__html).not.toContain('<iframe');
  });

  it("returns { __html: '' } for null cast to string", () => {
    expect(safeHtml(null as unknown as string)).toEqual({ __html: '' });
  });

  it("returns { __html: '' } for undefined cast to string", () => {
    expect(safeHtml(undefined as unknown as string)).toEqual({ __html: '' });
  });

  it('strips <object> tags', () => {
    const dirty = '<p>text</p><object data="evil.swf"></object>';
    const { __html } = safeHtml(dirty);
    expect(__html).not.toContain('<object');
  });

  it('strips <embed> tags', () => {
    const dirty = '<p>text</p><embed src="evil.swf">';
    const { __html } = safeHtml(dirty);
    expect(__html).not.toContain('<embed');
  });

  it('strips <form> tags', () => {
    const dirty = '<form action="evil.com"><input type="text"></form>';
    const { __html } = safeHtml(dirty);
    expect(__html).not.toContain('<form');
  });

  it('strips onmouseover attributes', () => {
    const dirty = '<p onmouseover="evil()">Hover me</p>';
    const { __html } = safeHtml(dirty);
    expect(__html).not.toContain('onmouseover');
  });

  // ── Fallback path (LWS B4 regression guard) ──────────────────────────────

  it('fallback path produces XSS-safe output for spaced-tag variant that regex misses', () => {
    const input = '< script >alert(1)</ script >';
    const { __html } = safeHtml(input);
    expect(__html).not.toMatch(/<script/i);
    expect(__html).toContain('&lt;');
  });

  it('fallback path encodes HTML entities correctly — no double-encoded &amp; in output', () => {
    const input = '<p>A &amp; B</p>';
    const { __html } = safeHtml(input);
    expect(__html).not.toContain('&amp;amp;');
  });

  // ── resetPurifier ─────────────────────────────────────────────────────────

  it('resetPurifier() does not throw', () => {
    expect(() => resetPurifier()).not.toThrow();
  });

  it('after resetPurifier(), safeHtml() still sanitizes correctly (singleton re-initializes)', () => {
    resetPurifier();
    const dirty = '<p>Hello</p><script>alert(1)</script>';
    const { __html } = safeHtml(dirty);
    expect(__html).toContain('Hello');
    expect(__html).not.toContain('<script');
    expect(__html).not.toContain('alert(1)');
  });

  it('resetPurifier() is idempotent — calling twice does not throw and safeHtml() remains functional', () => {
    expect(() => {
      resetPurifier();
      resetPurifier();
    }).not.toThrow();
    const { __html } = safeHtml('<p>Safe content</p>');
    expect(__html).toContain('Safe content');
  });

  // ── SEC-1A: PURIFY_CONFIG must be frozen against prototype pollution ────────

  it('[SEC-1A] prototype-polluted FORBID_TAGS does not bypass script tag stripping', () => {
    const orig = (Object.prototype as Record<string, unknown>)['FORBID_TAGS'];
    (Object.prototype as Record<string, unknown>)['FORBID_TAGS'] = [];
    try {
      const { __html } = safeHtml('<p>Safe</p><script>alert(1)</script>');
      expect(__html).not.toContain('<script');
      expect(__html).not.toContain('alert(1)');
    } finally {
      delete (Object.prototype as Record<string, unknown>)['FORBID_TAGS'];
      if (orig !== undefined) {
        (Object.prototype as Record<string, unknown>)['FORBID_TAGS'] = orig;
      }
    }
  });

  it('[SEC-1A] prototype-polluted FORBID_ATTR does not bypass onerror stripping', () => {
    const orig = (Object.prototype as Record<string, unknown>)['FORBID_ATTR'];
    (Object.prototype as Record<string, unknown>)['FORBID_ATTR'] = [];
    try {
      const { __html } = safeHtml('<img src="x" onerror="alert(1)">');
      expect(__html).not.toContain('onerror');
    } finally {
      delete (Object.prototype as Record<string, unknown>)['FORBID_ATTR'];
      if (orig !== undefined) {
        (Object.prototype as Record<string, unknown>)['FORBID_ATTR'] = orig;
      }
    }
  });

  // ── SEC-1B: mXSS via SVG/MathML namespace mutation ────────────────────────

  it('[SEC-1B] mXSS SVG/MathML namespace mutation payload is neutralised', () => {
    const mxss =
      '<math><mtext><table><mglyph><style><!--</style>' +
      '<img src onerror="alert(1)"></table></mtext></math>';
    const { __html } = safeHtml(mxss);
    expect(__html).not.toContain('onerror');
    expect(__html).not.toContain('alert(1)');
  });

  it('[SEC-1C] javascript: href in anchor tag is stripped', () => {
    const { __html } = safeHtml('<a href="javascript:alert(document.cookie)">Click</a>');
    expect(__html).not.toContain('javascript:');
  });

  it('[SEC-1D] data: URI in img src is stripped', () => {
    const { __html } = safeHtml(
      '<img src="data:text/html,<script>alert(1)</script>">',
    );
    expect(__html).not.toMatch(/data:/);
  });
});
