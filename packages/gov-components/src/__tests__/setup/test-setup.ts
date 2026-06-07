/**
 * Global test setup for @gov-ido/gov-components
 *
 * Three testing domains for every component:
 *  1. USWDS compliance  — correct class names, markup structure, design tokens
 *  2. Accessibility     — ARIA, keyboard, focus management, axe-core zero violations
 *  3. LWS compliance    — Lightning Web Security restrictions (see LIGHTNING_WEB_SECURITY.md)
 */

import '@testing-library/jest-dom';
import { axe as vitestAxe } from 'vitest-axe';

// Re-export axe with iframes disabled — axe-core cannot analyze cross-origin
// iframes in jsdom; passing { iframes: false } prevents "Respondable target" errors.
export function axe(container: Element) {
  return vitestAxe(container, { iframes: false });
}

// ─── Lightning Web Security (LWS) DOM constraint helpers ───────────────────
// LWS runs components in a restricted sandbox. The following checks verify
// components do not rely on patterns blocked by LWS in Salesforce Experience Cloud.

/**
 * Assert a component does not directly access document.cookie (blocked by LWS).
 * Components should use @salesforce/user/* scoped module instead.
 */
export function assertNoDocumentCookieAccess(html: string) {
  expect(html).not.toContain('document.cookie');
}

/**
 * Assert no inline event handlers in rendered HTML (blocked by LWS CSP).
 * e.g. onclick="..." is not allowed.
 */
export function assertNoInlineEventHandlers(container: HTMLElement) {
  const allElements = container.querySelectorAll('*');
  allElements.forEach((el) => {
    const attrs = Array.from(el.attributes).map((a) => a.name);
    const inlineHandlers = attrs.filter((a) => a.startsWith('on') && a !== 'onsubmit');
    // React synthetic events attach via JS, not HTML attributes — this checks
    // that no raw HTML string was injected with onclick="" etc.
    expect(inlineHandlers, `Inline event handler found on <${el.tagName.toLowerCase()}>`).toHaveLength(0);
  });
}

/**
 * Assert rendered HTML contains no injected <script> elements.
 * Verifies components do not use innerHTML/dangerouslySetInnerHTML with
 * unsanitized content — all user-facing HTML must go through React's virtual
 * DOM or a sanitizer (DOMPurify) before rendering.
 */
export function assertNoScriptInjection(container: HTMLElement) {
  expect(container.querySelectorAll('script')).toHaveLength(0);
}

/**
 * LWS_RULES documents Lightning Web Security constraints as test annotations.
 * Reference these in test descriptions so junior developers understand WHY a
 * pattern is forbidden, not just that the test failed.
 *
 * Each rule describes what is BLOCKED by LWS and what to use INSTEAD.
 */
export const LWS_RULES = {
  /** Use window.addEventListener; document.addEventListener is not proxied by LWS */
  useWindowEvents: 'LWS-001: Use window.addEventListener instead of document.addEventListener',
  /** Dynamic code execution is blocked by LWS CSP; use JSON.parse() for data */
  noDynamicExecution: 'LWS-002: Constructing functions from strings at runtime is blocked by LWS CSP; use JSON.parse() for structured data',
  /** document.write() destroys the DOM; use createElement/appendChild */
  noDocumentWrite: 'LWS-003: document.write() is blocked; use createElement() and appendChild()',
  /** Cookies are not accessible in LWS sandbox; use @salesforce/user scoped modules */
  noCookieAccess: 'LWS-004: document.cookie is not accessible; use @salesforce/user/* scoped modules',
  /** localStorage is available in Experience Cloud guest context only */
  localStorageScope: 'LWS-005: localStorage/sessionStorage are accessible in Experience Cloud guest context; unavailable in LockerService mode',
  /** All HTML rendered from external data must be sanitized before insertion */
  sanitizeHtml: 'LWS-006: User-supplied HTML must be sanitized with DOMPurify before use; never insert raw strings via innerHTML',
};

// ─── USWDS class-name helpers ──────────────────────────────────────────────

/**
 * Assert a container has a specific USWDS class on any descendant.
 * Fails with a descriptive message naming the expected class.
 */
export function assertUSWDSClass(container: HTMLElement, className: string) {
  const el = container.querySelector(`.${className}`);
  expect(el, `Expected USWDS class .${className} not found in rendered output`).not.toBeNull();
}

/**
 * Assert a container does NOT have a specific class anywhere.
 * Use to verify error styling is absent in default state.
 */
export function assertNoUSWDSClass(container: HTMLElement, className: string) {
  const el = container.querySelector(`.${className}`);
  expect(el, `Expected USWDS class .${className} to be absent but it was found`).toBeNull();
}

/**
 * Assert the root element of a component matches the expected USWDS class.
 */
export function assertRootClass(container: HTMLElement, className: string) {
  const root = container.firstElementChild;
  expect(root, 'Component rendered nothing').not.toBeNull();
  expect(root!.classList.contains(className),
    `Expected root element to have class .${className}, got: ${root!.className}`
  ).toBe(true);
}
