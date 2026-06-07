# Utils

## Purpose

Pure utility functions for form accessibility, option data transforms, boolean coercion, and HTML sanitization -- shared infrastructure that eliminates repeated logic across all USWDS React components.

## Domain Concepts

- **Unique ID generation** -- every form input needs a DOM-unique `id` for `<label>` association; IDs are random to avoid collisions across multiple component instances.
- **aria-describedby composition** -- hints and errors share the ARIA description relationship; only present IDs are included, and the attribute is `null` (not empty string) when neither applies.
- **Options pipeline** -- raw option data arrives as JSON strings, arrays, or single objects from LWC wire adapters; it must be normalised to `OptionItem[]`, then decorated with selection state and stable keys for React rendering.
- **Boolean coercion** -- Salesforce attributes arrive as strings or booleans; "false" (case-insensitive) and `false` are falsy, everything else is truthy.
- **Safe HTML rendering** -- admin-authored markdown-to-HTML is sanitized via DOMPurify before being passed to React's `dangerouslySetInnerHTML`, with an LWS-safe fallback that strips all tags if DOMPurify fails under the proxy membrane.

---

## Function Specifications (formUtils.ts)

### generateId

**Signature:** `generateId(prefix?: string): string`
**Purpose:** Produce a unique ID string for DOM element identification.
**Rules:**

- Defaults prefix to `"id"` when none is supplied.
- Appends a hyphen and a 9-character random base-36 suffix.
- Two successive calls always return different values (probabilistic).

### computeAriaDescribedBy

**Signature:** `computeAriaDescribedBy(hintText: string | undefined, errorMessage: string | undefined, hintId: string, errorId: string): string | null`
**Purpose:** Build the correct `aria-describedby` token list for a form field.
**Rules:**

- Returns `null` when neither `hintText` nor `errorMessage` is truthy (empty string counts as falsy).
- Includes `hintId` only when `hintText` is truthy.
- Includes `errorId` only when `errorMessage` is truthy.
- When both are truthy, returns `"<hintId> <errorId>"` (space-separated, hint first).

### parseOptionsJson

**Signature:** `parseOptionsJson(input: unknown): OptionItem[]`
**Purpose:** Normalise heterogeneous option input into a typed array.
**Rules:**

- Returns `[]` for `null` or `undefined`.
- Returns the array unchanged if `input` is already an array.
- Wraps a single object in an array if it has a `value` property; returns `[]` otherwise.
- For strings: unescapes LWC wire-escaped brackets/braces/quotes, then JSON-parses.
- Returns `[]` if the parsed JSON is not an array.
- Returns `[]` on parse failure (malformed JSON).

### decorateOptions

**Signature:** `decorateOptions(options: OptionItem[], selectedValue: string | undefined): DecoratedOption[]`
**Purpose:** Augment each option with a `selected` boolean and a stable `key`.
**Rules:**

- `selected` is `true` only when `opt.value === selectedValue`.
- `key` is the zero-based array index.
- When `selectedValue` is `undefined`, all items have `selected: false`.
- Original option properties are spread through unchanged.

### decorateCheckboxOptions

**Signature:** `decorateCheckboxOptions(options: OptionItem[], selectedValues?: string[]): DecoratedCheckboxOption[]`
**Purpose:** Augment each option with a `checked` boolean and a stable `key` for multi-select use cases.
**Rules:**

- Uses a `Set` for O(1) lookup of selected values.
- `checked` is `true` when the option's `value` is in the set.
- `key` is the zero-based array index.
- Defaults to all unchecked when `selectedValues` is omitted.

### coerceBool

**Signature:** `coerceBool(value: unknown): boolean`
**Purpose:** Coerce any Salesforce attribute value to a boolean.
**Rules:**

- Returns `false` only when: `String(value).toLowerCase() === "false"` OR `value === false`.
- All other inputs (including `undefined`, `null`, `"0"`, `""`) return `true`.
- Case-insensitive for the string `"false"` / `"FALSE"`.

---

## Function Specifications (safeHtml.ts)

### safeHtml

**Signature:** `safeHtml(dirty: string): { __html: string }`
**Purpose:** Sanitize admin-authored HTML for safe use with React's `dangerouslySetInnerHTML`.
**Rules:**

- Returns `{ __html: "" }` for empty/falsy input.
- Uses DOMPurify with `USE_PROFILES: { html: true }`.
- Strips forbidden tags: `script`, `style`, `iframe`, `object`, `embed`, `form`.
- Strips forbidden attributes: `onerror`, `onload`, `onclick`, `onmouseover`.
- Preserves safe semantic HTML (`<p>`, `<strong>`, `<a>`, etc.) unchanged.
- On DOMPurify failure (LWS membrane interference), falls back to regex tag stripping (`/<[^>]*>/g`) preserving text content only.
- Creates DOMPurify instance with explicit `window` binding to bypass LWS proxy prototype checks.

---

## Task List

### generateId

| #   | Task                                            | Test(s)                                                 |
| --- | ----------------------------------------------- | ------------------------------------------------------- |
| 1   | Returns a string starting with the given prefix | `it("returns a string starting with the given prefix")` |
| 2   | Uses "id" as the default prefix                 | `it("uses 'id' as the default prefix")`                 |
| 3   | Two successive calls return different values    | `it("two successive calls return different values")`    |

### computeAriaDescribedBy

| #   | Task                                                            | Test(s)                                                                    |
| --- | --------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 1   | Returns null when neither hintText nor errorMessage is provided | `it("returns null when neither hintText nor errorMessage is provided")`    |
| 2   | Returns null when both are empty strings                        | `it("returns null when both are empty strings")`                           |
| 3   | Returns only the hint id when only hintText is present          | `it("returns only the hint id when only hintText is present")`             |
| 4   | Returns only the error id when only errorMessage is present     | `it("returns only the error id when only errorMessage is present")`        |
| 5   | Returns both ids space-joined when both are present             | `it("returns both ids space-joined when both hint and error are present")` |

### parseOptionsJson

| #   | Task                                                  | Test(s)                                                                   |
| --- | ----------------------------------------------------- | ------------------------------------------------------------------------- |
| 1   | Returns the array as-is when passed an array          | `it("returns the array as-is when passed an array")`                      |
| 2   | Parses a valid JSON string representing an array      | `it("parses a valid JSON string representing an array")`                  |
| 3   | Returns [] for null                                   | `it("returns [] for null")`                                               |
| 4   | Returns [] for undefined                              | `it("returns [] for undefined")`                                          |
| 5   | Returns [] for malformed JSON string                  | `it("returns [] for malformed JSON string")`                              |
| 6   | Returns [] for a JSON string that is not an array     | `it("returns [] for a JSON string that is not an array (plain object)")`  |
| 7   | Wraps a single object with value property in an array | `it("wraps a single-object input that has a value property in an array")` |
| 8   | Returns [] for an object without a value property     | `it("returns [] for an object without a value property")`                 |
| 9   | Parses escaped JSON string (LWC wire-escaped format)  | `it("parses escaped JSON string (LWC wire-escaped format)")`              |

### decorateOptions

| #   | Task                                                      | Test(s)                                                           |
| --- | --------------------------------------------------------- | ----------------------------------------------------------------- |
| 1   | Marks the item matching selectedValue as selected         | `it("marks the item matching selectedValue as selected")`         |
| 2   | Marks all other items as not selected                     | `it("marks all other items as not selected")`                     |
| 3   | Assigns a key equal to the array index                    | `it("assigns a key equal to the array index")`                    |
| 4   | Marks nothing as selected when selectedValue is undefined | `it("marks nothing as selected when selectedValue is undefined")` |
| 5   | Preserves original option properties                      | `it("preserves original option properties")`                      |

### decorateCheckboxOptions

| #   | Task                                                     | Test(s)                                                              |
| --- | -------------------------------------------------------- | -------------------------------------------------------------------- |
| 1   | Marks items in selectedValues as checked                 | `it("marks items whose value appears in selectedValues as checked")` |
| 2   | Marks items not in selectedValues as unchecked           | `it("marks items not in selectedValues as unchecked")`               |
| 3   | Adds a key index to each option                          | `it("adds a key index to each option")`                              |
| 4   | Defaults to all unchecked when selectedValues is omitted | `it("defaults to all unchecked when selectedValues is omitted")`     |

### coerceBool

| #   | Task                                          | Test(s)                                                                                                      |
| --- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 1   | Returns true for the string "true"            | `it('returns true for the string "true"')`                                                                   |
| 2   | Returns false for the string "false"          | `it('returns false for the string "false"')`                                                                 |
| 3   | Returns false case-insensitively              | `it('returns false for the string "FALSE" (case-insensitive)')`                                              |
| 4   | Returns true for boolean true                 | `it("returns true for the boolean true")`                                                                    |
| 5   | Returns false for boolean false               | `it("returns false for the boolean false")`                                                                  |
| 6   | Returns true for undefined                    | `it("returns true for undefined (String(undefined) is 'undefined', not 'false')")`                           |
| 7   | Returns true for non-false strings ("1", "0") | `it('returns true for the string "1"')`, `it('returns true for the string "0" (non-false string)')`          |
| 8   | Returns true for null                         | `it("returns false for null (String(null) is 'null', not 'false'; but null !== false ... actually truthy)")` |

### safeHtml

| #   | Task                                                                      | Test(s)                                                                                                                                 |
| --- | ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Returns { \_\_html: "" } for an empty string                              | `it("returns { __html: '' } for an empty string")`                                                                                      |
| 2   | Returns the { \_\_html } shape for any input                              | `it("returns the { __html } shape for any input")`                                                                                      |
| 3   | Passes clean HTML through unchanged                                       | `it("passes clean HTML through unchanged")`                                                                                             |
| 4   | Strips script tags                                                        | `it("strips <script> tags")`                                                                                                            |
| 5   | Strips onerror attributes                                                 | `it("strips onerror attributes")`                                                                                                       |
| 6   | Strips onclick attributes                                                 | `it("strips onclick attributes")`                                                                                                       |
| 7   | Strips onload attributes                                                  | `it("strips onload attributes")`                                                                                                        |
| 8   | Preserves text content after sanitization                                 | `it("preserves text content after sanitization")`                                                                                       |
| 9   | Strips style tags                                                         | `it("strips <style> tags (in FORBID_TAGS list)")`                                                                                       |
| 10  | Strips iframe tags                                                        | `it("strips <iframe> tags")`                                                                                                            |
| 11  | LWS fallback strips all HTML and preserves text on DOMPurify failure      | `it("fallback path produces XSS-safe output for spaced-tag variant that regex misses")`, `it("fallback path encodes HTML entities correctly")` |
| 12  | Returns { \_\_html: "" } for falsy non-string input (null/undefined cast) | `it("returns { __html: '' } for null cast to string")`, `it("returns { __html: '' } for undefined cast to string")`                   |
| 13  | Strips object/embed/form tags (remaining FORBID_TAGS)                     | `it("strips <object> tags")`, `it("strips <embed> tags")`, `it("strips <form> tags")`                                                  |
| 14  | Strips onmouseover attribute (remaining FORBID_ATTR)                      | `it("strips onmouseover attributes")`                                                                                                   |
