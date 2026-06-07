# Example 1 — Read-Only Record Display

## What it demonstrates

This component fetches a single Salesforce Contact record and renders it using USWDS components. It shows the minimal, correct pattern for connecting Salesforce data to a React component inside an LWC.

**Key UI:** A `SummaryBox` shows the contact's name as the heading and their email and phone as body text. A `Tag` below it shows the contact's job title. If the record has not loaded yet an info `Alert` is shown; if the wire adapter returns an error an error `Alert` is shown instead.

## Key concepts

### `@wire(getRecord)` — the reactive wire adapter

`@wire` is a Salesforce-specific decorator that subscribes your component to a data stream. When the data changes (e.g. the record is updated by someone else), Salesforce automatically calls your handler again with fresh data. You do not write `fetch()` or `setTimeout` polling — the platform handles it.

The `$recordId` syntax (dollar sign prefix) tells the wire adapter "re-run this query any time the `recordId` property on this component changes". This is how record pages work: the page sets `recordId` from the URL, the wire fires, and the component renders.

### `getFieldValue(data, FIELD)` — why you must use this

You might be tempted to read `data.fields.Name.value` directly. This works today but will silently return `undefined` in some orgs when Lightning Web Security (LWS) is enabled, because the wire cache wraps the response in a Proxy object that hides properties from direct access. `getFieldValue` is the safe, officially supported way to read wire record fields — always use it.

### Transforming wire data before passing to React

The object returned by `@wire(getRecord)` is a Salesforce Proxy, not a plain JavaScript object. React cannot reliably read Proxy objects because LWS's membrane prevents React's internal diffing from seeing property changes. Before calling `this._mount.reactProps = ...`, always copy the values you need into a new plain object: `{ name: getFieldValue(data, NAME_FIELD), ... }`.

### Loading and error states

The wire adapter delivers data asynchronously. Until it resolves, `data` is `undefined`. Your component must handle three states: loading (data not yet available), success (data loaded), and error (the wire returned an error, e.g. the record ID is invalid or the user lacks read access).

## Salesforce objects used

| Object | Fields |
|---|---|
| Contact | Name, Email, Phone, Title |

## Prerequisites

- At least one Contact record in the org.
- The `sfGpsDsUsGovReactBundle` and `sfGpsDsUsGovAssets` static resources deployed (see `packages/react-uswds/`).

## How to deploy

```sh
cd examples/01-read-only-record
sf project deploy start --source-dir force-app --target-org <alias>
```

After deploying, open Experience Builder, add the **USWDS Contact Detail** component to a page, and set the **Record ID** property to a Contact's 18-character ID (e.g. `0035g00000AbCdEFGH`). Alternatively, place the component on a Contact record detail page — Experience Cloud will set `recordId` automatically from the URL.
