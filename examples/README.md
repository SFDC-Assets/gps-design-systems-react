# Examples

This directory contains three self-contained LWC examples that demonstrate how to build government-style pages in Salesforce Experience Cloud using the `@sfgps-ds/react-uswds` component library.

Each example can be deployed independently to a scratch org or sandbox. You do not need to deploy the entire repository — just the prerequisites listed below and the single example directory you want to try.

---

## Prerequisites

Before deploying any example you must have the two static resources from `packages/react-uswds/` deployed to your org. These provide the React runtime and USWDS fonts/icons that every example depends on.

```sh
# Build both static resources (run once per org or after upgrading the library)
npm run build
node packages/react-uswds/scripts/build-bundle.mjs
bash packages/react-uswds/scripts/stage-uswds-assets.sh

# Deploy the static resources and the bridge LWC
sf project deploy start \
  --source-dir packages/react-bridge/main \
  --source-dir packages/react-uswds/main \
  --target-org <alias>
```

See [QUICKSTART.md](../QUICKSTART.md) for the full walkthrough, including how to create a scratch org and enable Experience Cloud.

---

## Examples

| Directory | What it demonstrates |
|---|---|
| `01-read-only-record/` | Display a single Contact record fetched with `@wire(getRecord)` using USWDS SummaryBox and Tag components |
| `02-create-record-form/` | Multi-field form that creates a Case record via `createRecord`, with USWDS ErrorSummary validation and a success state |
| `03-multi-step-wizard/` | Three-step wizard with USWDS StepIndicator, CardGroup topic selection, back/next navigation, review step, and Modal confirmation |

---

## Deploy command pattern

Each example has its own README with specific instructions. The general pattern is:

```sh
cd examples/01-read-only-record
sf project deploy start --source-dir force-app --target-org <alias>
```

Replace `01-read-only-record` with the example directory you want to deploy. After deploying, add the component to an Experience Cloud page in Experience Builder.

---

## Notes on the code style

All three examples follow the same conventions used in `packages/react-uswds/force-app/`:

- No JSX. LWC's JavaScript engine does not support JSX syntax. Components are built with `React.createElement(Component, props, ...children)`.
- The `makeFixture({ React, usGovReact, ...callbacks })` factory pattern keeps React logic separate from Salesforce API calls. The fixture function is a closure that captures the React runtime once at load time.
- Callbacks like `onSubmit` and `onChange` are defined as plain functions on the LWC class and passed as props through the LWS membrane into React. The membrane allows plain functions to cross the boundary; it does not allow Proxy objects, which is why wire data is always converted to a plain object before being passed to React.
- State that drives the React UI (loading, errors, success) is stored in `reactProps` on the bridge. Calling `this._mount.reactProps = { ... }` is equivalent to a React `setState` — it causes React to re-render with the new props.
