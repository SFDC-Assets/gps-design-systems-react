/*
 * Copyright (c) 2026, Salesforce GPS Accelerators.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * sanitizeHref — centralised href sanitizer for all link-rendering components.
 *
 * Security posture:
 *   All <a href> values in this library flow through this function before
 *   reaching the DOM. The function enforces an allowlist of safe URL protocols
 *   and returns '#' for any value that fails validation.
 *
 * Platform constraint (Salesforce LWR / LWS):
 *   React 18 blocks `javascript:` URIs in JSX href props — but only for exact
 *   lowercase matches. Mixed-case variants (e.g. `JaVaScRiPt:`) survive React's
 *   check and reach the browser parser, which treats URL schemes
 *   case-insensitively. This function normalises the scheme before checking,
 *   closing the bypass window.
 *
 *   `data:` URIs are not blocked by React and allow phishing via new-document
 *   context navigation. This function blocks all non-allowlisted schemes.
 *
 *   Null-byte prefixes (\0javascript:) are trimmed before protocol extraction.
 *
 * Allowed protocols: https, http, mailto, tel, and relative paths (/, #, .).
 * Everything else returns '#'.
 *
 * See SECURITY.md §4 for the full open-redirect threat model.
 */

const SAFE_PROTOCOLS = new Set(['https:', 'http:', 'mailto:', 'tel:']);

/**
 * Sanitize an href value for safe use in an <a href> attribute.
 *
 * Returns the original href for safe values, '#' for unsafe values.
 * Never returns undefined or empty string — callers receive a usable value.
 */
export function sanitizeHref(href: string | undefined | null): string {
  if (!href) return '#';

  // Strip null bytes and C0 control characters that prefix-bypass protocol checks.
  // Range \x00-\x1f covers NUL through US (C0), \x7f is DEL.
  // NOTE: do NOT use /[ -]/ here — that character class range (space 0x20 to
  // hyphen 0x2D) would silently strip hyphens from all URLs.
  const trimmed = href.replace(/[\x00-\x1f\x7f]/g, '').trim();
  if (!trimmed) return '#';

  // Relative paths: /, #, ./ — safe without further checks
  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('.')
  ) {
    return trimmed;
  }

  // Extract and normalise the protocol (scheme) to lowercase
  const colonIdx = trimmed.indexOf(':');
  if (colonIdx === -1) {
    // No scheme — treat as a relative path (e.g. "page.html")
    return trimmed;
  }

  const scheme = trimmed.slice(0, colonIdx + 1).toLowerCase();

  if (!SAFE_PROTOCOLS.has(scheme)) {
    if (typeof console !== 'undefined') {
      // eslint-disable-next-line no-console
      console.warn(
        `[sanitizeHref] Blocked unsafe URL scheme "${scheme}".`,
        'Only https, http, mailto, tel, and relative paths are allowed. See SECURITY.md §4.'
      );
    }
    return '#';
  }

  return trimmed;
}
