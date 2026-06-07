# Hooks

## Purpose

Custom React hooks that provide stable unique IDs and resolved asset URLs to USWDS components, replacing LWC-specific patterns (`uniqueId()` and `@salesforce/resourceUrl`) with framework-idiomatic equivalents.

## Domain Concepts

- **Stable ID per component lifetime** -- form accessibility requires IDs that do not change across re-renders; `useUniqueId` memoizes on mount and never recomputes.
- **Asset URL resolution** -- USWDS static resources (sprite SVG, fonts, flag image, icons) live under a configurable base path provided via React context; `useAssets` derives all URLs from that single root.
- **Trailing slash normalization** -- the base path may or may not have a trailing slash; the hook strips exactly one trailing slash to prevent double-slash URLs.

---

## Function Specifications

### useUniqueId

**Signature:** `useUniqueId(prefix: string): string`
**Purpose:** Return a stable, random, unique ID string for the lifetime of the calling component.
**Rules:**

- Delegates to `generateId(prefix)` from `formUtils`.
- Wraps the call in `useMemo(() => ..., [])` -- the empty dependency array guarantees the value never changes after mount.
- The prefix appears at the start of the returned string in the format `<prefix>-<random>`.
- Two separate component instances calling `useUniqueId` with the same prefix will get different values.

### useAssets

**Signature:** `useAssets(): AssetUrls`
**Purpose:** Derive all USWDS static asset URLs from the context-provided `assetsBasePath`.
**Rules:**

- Reads `assetsBasePath` from `useSfGpsDsUsGov()` context.
- Strips a single trailing slash from the base path via `replace(/\/$/, "")`.
- Returns an `AssetUrls` object with five properties:
  - `spriteUrl`: `<base>/img/sprite.svg`
  - `fontsBaseUrl`: `<base>/fonts`
  - `flagUrl`: `<base>/img/us_flag_small.png`
  - `dotGovIconUrl`: `<base>/img/icon-dot-gov.svg`
  - `httpsIconUrl`: `<base>/img/icon-https.svg`
- When `assetsBasePath` is empty string, URLs begin with `/img/` or `/fonts`.
- Only one trailing slash is removed -- multiple trailing slashes will produce a double-slash in the output (known limitation, documented by test).
- Works with absolute CDN URLs as the base path.

---

## Task List

### useUniqueId

| #   | Task                                                | Test(s)                                                                    |
| --- | --------------------------------------------------- | -------------------------------------------------------------------------- |
| 1   | Returns a string containing the supplied prefix     | `it("returns a string containing the supplied prefix")`                    |
| 2   | Returns the same value across re-renders            | `it("returns the same value across re-renders of the same hook instance")` |
| 3   | Two separate hook instances return different values | `it("two separate hook instances return different values")`                |
| 4   | String starts with `<prefix>-`                      | `it("includes the prefix as a prefix (string starts with '<prefix>-')")`   |

### useAssets -- URL construction

| #   | Task                                                     | Test(s)                                                        |
| --- | -------------------------------------------------------- | -------------------------------------------------------------- |
| 1   | spriteUrl is `<assetsBasePath>/img/sprite.svg`           | `it("spriteUrl is <assetsBasePath>/img/sprite.svg")`           |
| 2   | flagUrl is `<assetsBasePath>/img/us_flag_small.png`      | `it("flagUrl is <assetsBasePath>/img/us_flag_small.png")`      |
| 3   | dotGovIconUrl is `<assetsBasePath>/img/icon-dot-gov.svg` | `it("dotGovIconUrl is <assetsBasePath>/img/icon-dot-gov.svg")` |
| 4   | httpsIconUrl is `<assetsBasePath>/img/icon-https.svg`    | `it("httpsIconUrl is <assetsBasePath>/img/icon-https.svg")`    |
| 5   | fontsBaseUrl is `<assetsBasePath>/fonts`                 | `it("fontsBaseUrl is <assetsBasePath>/fonts")`                 |

### useAssets -- trailing slash normalization

| #   | Task                                                      | Test(s)                                                                          |
| --- | --------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 6   | Does not produce a double slash for single trailing slash | `it("does not produce a double slash when assetsBasePath has a trailing slash")` |
| 7   | Documents multiple trailing slash limitation              | `it("handles multiple trailing slashes")`                                        |

### useAssets -- empty assetsBasePath

| #   | Task                                           | Test(s)                                                          |
| --- | ---------------------------------------------- | ---------------------------------------------------------------- |
| 8   | spriteUrl starts with /img/ when base is empty | `it("spriteUrl starts with /img/ when assetsBasePath is empty")` |
| 9   | flagUrl starts with /img/ when base is empty   | `it("flagUrl starts with /img/ when assetsBasePath is empty")`   |
| 10  | fontsBaseUrl is /fonts when base is empty      | `it("fontsBaseUrl is /fonts when assetsBasePath is empty")`      |

### useAssets -- absolute CDN base path

| #   | Task                               | Test(s)                                    |
| --- | ---------------------------------- | ------------------------------------------ |
| 11  | Correctly prepends a full URL base | `it("correctly prepends a full URL base")` |
