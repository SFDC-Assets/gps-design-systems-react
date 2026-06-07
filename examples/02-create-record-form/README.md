# Example 02 — Create Record Form

Demonstrates a multi-field form that creates a Salesforce Case record.

**What you will learn:**
- Controlled inputs: managing form field values with React.useState
- Showing field-level validation errors with ErrorSummary
- Calling createRecord from lightning/uiRecordApi
- Handling Salesforce API errors and surfacing them to the user
- Showing a success state after submission

**Salesforce object used:** Case (Subject, Description, Priority, Origin)

**Prerequisites:** The `sfGpsDsUsGovReactBundle` and `sfGpsDsUsGovAssets` static resources must already be deployed. See [packages/react-uswds/README.md](../../packages/react-uswds/README.md).

**Deploy:**
```sh
cd examples/02-create-record-form
sf project deploy start --source-dir force-app --target-org <alias>
```

Then drag the **Uswds Case Form** component onto an Experience Cloud page in Experience Builder.
