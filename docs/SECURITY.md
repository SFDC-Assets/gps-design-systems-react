## Security

Please report any security issue to [security@salesforce.com](mailto:security@salesforce.com) as soon as it is discovered.

This library limits its runtime dependencies to minimize the total cost of ownership, but all consumers should remain vigilant and have their security stakeholders review all third-party products (3PP) and their transitive dependencies.

---

### §1 — HTML sanitization and XSS prevention

Props that accept rich HTML (`body` on `Alert`, `Card`, `SiteAlert`, `ProseBlock`, `SummaryBox`) are sanitized via [DOMPurify](https://github.com/cure53/DOMPurify) before rendering. These props are intended for **admin-authored content only** — never pass raw user input to them.

**DOMPurify configuration hardening (`safeHtml.ts`):**

| Measure | Threat |
|---|---|
| `PURIFY_CONFIG = Object.freeze(...)` | Prototype pollution: attacker sets `Object.prototype.FORBID_TAGS=[]` to nullify tag blocking |
| `FORBID_TAGS: Object.freeze([...])` | Same — nested arrays must also be frozen |
| `FORCE_BODY: true` | mXSS via SVG/MathML namespace mutation parser/serializer mismatch |
| Lazy DOMPurify initialization | LWS proxy membrane: constructor fails at module-eval time against unsettled proxy |
| `textContent`/`innerHTML` DOM fallback | LWS interference: entity-encoding prevents partial-tag XSS that a regex strip misses |

**Tests:** `[SEC-1A]`, `[SEC-1B]`, `[SEC-1C]`, `[SEC-1D]` in `src/utils/__tests__/safeHtml.test.ts`.

---

### §2 — Gateway request isolation

The gateway dispatch handler routes `GatewayRequest` objects to registered handlers using `Object.prototype.hasOwnProperty` to prevent prototype-inherited keys (`__proto__`, `constructor`) from matching routes.

**Never expose the dispatch callback as a public prop** — a compromised React component could invoke registered handlers directly.

**Platform constraint:** React components have no direct access to Salesforce `@wire` adapters or `@AuraEnabled` methods. A compromised component can invoke callback props but cannot create new Apex routes.

---

### §3 — Token and secret lifecycle

**`frontdoorUrl` (Agentforce session token) constraints:**

| Constraint | How enforced |
|---|---|
| Never generate client-side | JSDoc on `AgentforceWidgetProps.frontdoorUrl` |
| Never log the token | Error handler logs a generic message only — never the error object |
| Never render in DOM | `AgentforceWidget` error paths use a generic user message; raw `err.message` / `err.type` from the ACC SDK are discarded |
| Never include in `onError` callback | The `onError` prop receives the generic string, not SDK-internal error details |

The `frontdoorUrl` is a short-lived session token (~15 min). Never log it, render it in the DOM, or pass it to `onError` callbacks. Its per-session scoping limits blast radius, but treat it as a secret in transit.

**Tests:** `[SEC-3A]` x3 in `src/components/AgentforceWidget/__tests__/AgentforceWidget.test.tsx`.

---

### §4 — Open redirect prevention via `sanitizeHref`

All link-rendering components pass `href` values through `sanitizeHref()` before binding to `<a href>`:

| Component | Prop(s) sanitized | Package |
|---|---|---|
| `Nav` | nav item `href` | react-uswds |
| `Button` | `href` (link mode) | react-uswds |
| `Card` | `href` | react-uswds |
| `Breadcrumb` | item `href` | react-uswds |
| `Collection` | item `href` | react-uswds |
| `Sidenav` | item `href` | react-uswds |
| `InPageNav` | anchor `href` | react-uswds |
| `Identifier` | link `href` | react-uswds |
| `ButtonGroup` | `btn.href` | react-uswds |
| `Header` | `agencyUrl` | react-uswds |
| `Hero` | `buttonHref` | react-uswds |
| `Skipnav` | `href` | react-uswds |
| `MultiChannelContact` | `ch.primary.href`, `ch.secondary.href` | gov-components |
| `PhoneNumber` | constructed `tel:`/`sms:` href | gov-components |
| `SocialShare` | `url` prop | gov-components |

**Why runtime validation is required:** React 18 blocks lowercase `javascript:` in JSX href — but mixed-case bypasses (`JaVaScRiPt:`) and `data:` URIs are not blocked. In Salesforce deployments, href values may originate from `AppConfig__mdt` records (admin-editable) or Experience Cloud CMS content, making build-time checks insufficient.

**Allowed:** `https://`, `http://`, `mailto:`, `tel:`, `sms:`, `/path`, `#fragment`, `./relative`  
**Blocked (returns `#`):** `javascript:`, `data:`, `vbscript:`, `file:`, `blob:`, `ftp:`, any unrecognised scheme

**Note on `sms:`:** Allowlisted for government use cases — `PhoneNumber` uses it to construct `sms:` hrefs when `type="sms"`.

**CSP note:** The site sets `isRelaxedCSPLevel: false`. Strict CSP blocks inline scripts but `javascript:` URIs are governed by `navigate-to` (not universally enforced). Runtime sanitization closes this gap independently of CSP.

**Tests:** `[SEC-4G]` (26 tests) in `src/utils/__tests__/sanitizeHref.test.ts` and per-component `__tests__/` files. Each site verifies: `javascript:` → `'#'`, `data:` → `'#'`, intended safe scheme passes through.

---

### §5 — LWS proxy membrane hardening

The library is hardened for Salesforce Lightning Web Security. Key decisions documented in `ARCHITECTURE.md §4.2` and `ARCHITECTURE.md §8`:

| Pattern | Risk | Mitigation |
|---|---|---|
| DOMPurify lazy init | Constructor fails against unsettled LWS proxy | Initialize on first call, not at module eval |
| `Object.freeze(PURIFY_CONFIG)` | Prototype pollution nullifies sanitization config | Freeze at declaration |
| `FORCE_BODY: true` | mXSS namespace mutation | Added to PURIFY_CONFIG |
| `inputRef.current.files` not `event.target.files` | LWS proxy returns null for .files across namespaces | Read from ref, not event target |
| `classList.contains` not `=== event.target` | Proxy identity comparison fails under LWS | Check class, not object identity |
| `hasOwnProperty` on route lookup | Prototype pollution adds fake Apex routes | `Object.prototype.hasOwnProperty.call(routes, resource)` |
