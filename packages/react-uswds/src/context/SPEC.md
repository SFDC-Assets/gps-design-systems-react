# Context (SfGpsDsUsGovContext)

## Purpose

Provides the `assetsBasePath` and `isPreview` values to all descendant USWDS components via React context, replacing the LWC `@salesforce/community/basePath` import and Experience Builder preview detection with a framework-idiomatic provider/consumer pattern.

## Domain Concepts

- **Assets base path** -- the URL root for the sfGpsDsUsGovAssets static resource directory; all components resolve sprite, font, and icon URLs relative to this value.
- **Preview mode** -- whether the page is rendered inside Experience Builder's preview; components may alter behavior (e.g., suppress navigation, show placeholders) when `isPreview` is true.
- **Safe defaults** -- when no provider wraps a component, context returns empty string for `assetsBasePath` and `false` for `isPreview`, ensuring components render without crashing.

---

## Exports

### SfGpsDsUsGovContext

**Type:** `React.Context<SfGpsDsUsGovContextValue>`
**Purpose:** The raw context object, exposed for advanced use cases (e.g., testing, context composition).

### SfGpsDsUsGovProvider

**Signature:** `SfGpsDsUsGovProvider({ assetsBasePath, isPreview?, children }): JSX.Element`
**Purpose:** Wrap a component tree to supply asset and preview configuration.
**Rules:**

- `assetsBasePath` is required (string).
- `isPreview` is optional; defaults to `false`.
- Renders children within a `SfGpsDsUsGovContext.Provider`.
- The value object passed to the provider contains `{ assetsBasePath, isPreview }`.

### useSfGpsDsUsGov

**Signature:** `useSfGpsDsUsGov(): SfGpsDsUsGovContextValue`
**Purpose:** Consume the context value from the nearest ancestor provider.
**Rules:**

- Returns `{ assetsBasePath: "", isPreview: false }` when called outside any provider (context defaults).
- Returns the exact values passed to the nearest `SfGpsDsUsGovProvider`.

---

## Interface: SfGpsDsUsGovContextValue

| Property         | Type      | Default | Description                     |
| ---------------- | --------- | ------- | ------------------------------- |
| `assetsBasePath` | `string`  | `""`    | Base URL for static assets      |
| `isPreview`      | `boolean` | `false` | Experience Builder preview flag |

---

## Task List

### useSfGpsDsUsGov inside a Provider

| #   | Task                                                    | Test(s)                                                                   |
| --- | ------------------------------------------------------- | ------------------------------------------------------------------------- |
| 1   | Returns the assetsBasePath value passed to the Provider | `it("returns the assetsBasePath value passed to the Provider")`           |
| 2   | Returns the isPreview value passed to the Provider      | `it("returns the isPreview value passed to the Provider")`                |
| 3   | isPreview defaults to false when not passed             | `it("isPreview defaults to false when not passed to Provider")`           |
| 4   | Reflects both values when both are provided             | `it("reflects both assetsBasePath and isPreview when both are provided")` |

### useSfGpsDsUsGov outside a Provider (context defaults)

| #   | Task                                    | Test(s)                                            |
| --- | --------------------------------------- | -------------------------------------------------- |
| 5   | Returns empty string for assetsBasePath | `it("returns an empty string for assetsBasePath")` |
| 6   | Returns false for isPreview             | `it("returns false for isPreview")`                |
