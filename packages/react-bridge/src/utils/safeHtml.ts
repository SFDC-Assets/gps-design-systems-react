/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Central sanitization point for all HTML strings rendered via
 * dangerouslySetInnerHTML. Content is admin-authored markdown-to-HTML output,
 * never raw user input — but we sanitize defensively.
 *
 * LWS compatibility notes:
 *   1. DOMPurify is initialized lazily (on first call) rather than at module
 *      evaluation time. At module-eval time under LWS, `window` is the
 *      namespace-scoped proxy for the bundle's namespace, and DOMPurify's
 *      constructor checks (instanceof NodeList, TrustedTypes support, etc.)
 *      fail against proxied constructors — either throwing or silently
 *      returning a non-functioning purifier. Deferring to render time lets the
 *      LWS membrane settle before we touch `window`.
 *   2. The fallback uses textContent + innerHTML round-trip rather than a
 *      regex strip. This correctly HTML-encodes all remaining characters,
 *      preventing both XSS and entity mis-rendering that a naive tag-strip
 *      regex produces (e.g. `< script >` with spaces survives the regex).
 */
import DOMPurify from 'dompurify';

// Object.freeze prevents prototype pollution from nullifying the allowlists.
// An attacker who sets Object.prototype.FORBID_TAGS=[] would otherwise cause
// DOMPurify to skip all tag-blocking. See SECURITY.md §1 (SEC-1A).
//
// FORCE_BODY prevents mXSS via SVG/MathML namespace mutation attacks where
// DOMPurify's serializer produces output that the browser re-parses differently,
// allowing event handlers to survive. See SECURITY.md §1 (SEC-1B).
const PURIFY_CONFIG = Object.freeze({
  USE_PROFILES: { html: true },
  FORCE_BODY: true,
  FORBID_TAGS: Object.freeze(['script', 'style', 'iframe', 'object', 'embed', 'form']),
  FORBID_ATTR: Object.freeze(['onerror', 'onload', 'onclick', 'onmouseover']),
});

let purifier: ReturnType<typeof DOMPurify> | null = null;

function getPurifier(): ReturnType<typeof DOMPurify> {
  if (!purifier) {
    try {
      purifier =
        typeof window !== 'undefined' ? DOMPurify(window) : DOMPurify;
    } catch {
      purifier = DOMPurify;
    }
    // DOMPurify 3.x does not strip data: URIs from src/href by default with
    // USE_PROFILES. An afterSanitizeAttributes hook removes them explicitly.
    // Covers SEC-1D: <img src="data:..."> and <a href="data:..."> phishing vectors.
    purifier.addHook('afterSanitizeAttributes', (node) => {
      if (node.hasAttribute('src') && /^data:/i.test(node.getAttribute('src') ?? '')) {
        node.removeAttribute('src');
      }
      if (node.hasAttribute('href') && /^data:/i.test(node.getAttribute('href') ?? '')) {
        node.setAttribute('href', '#');
      }
    });
  }
  return purifier;
}

/**
 * Called when the hosting LWC bridge is torn down (e.g. by a Lightning
 * navigation event). Resets the module-level purifier singleton so the next
 * component mount in the same or a new namespace context re-initializes it
 * against the current `window` proxy rather than reusing a stale one.
 *
 * In normal per-namespace LWS module evaluation this is a no-op (each
 * namespace gets its own module instance and its own `purifier`). It matters
 * in LWR shared-module-cache configurations where the same module evaluation
 * may be reused across component reinstalls in different namespace contexts.
 */
export function resetPurifier(): void {
  purifier = null;
}

/**
 * Sanitize an HTML string via DOMPurify for safe rendering.
 * Returns a { __html } object for React's dangerouslySetInnerHTML prop.
 *
 * Falls back to plain-text encoding if DOMPurify fails under LWS.
 * All content sanitized here must be admin-authored — never raw user input.
 */
export function safeHtml(dirty: string): { __html: string } {
  if (!dirty) return { __html: '' };

  try {
    const clean = getPurifier().sanitize(dirty, PURIFY_CONFIG);
    return { __html: clean };
  } catch {
    // LWS membrane interference: encode to plain text via DOM round-trip.
    // textContent + innerHTML correctly encodes all entities and is safe
    // against partial-tag XSS that regex stripping misses.
    try {
      const div = document.createElement('div');
      div.textContent = dirty;
      return { __html: div.innerHTML };
    } catch {
      return { __html: '' };
    }
  }
}
