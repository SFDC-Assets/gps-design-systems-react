# Example 03 — Multi-Step Wizard

Demonstrates a 3-step request wizard with step indicator, back/next navigation, and a review step before submission.

**What you will learn:**
- Managing multi-step state with React.useState
- StepIndicator showing progress
- Conditional rendering (showing different content per step)
- SummaryBox as a read-only review before submit
- Modal confirmation dialog before final submission

**Salesforce object used:** Case (Subject, Description)

**Prerequisites:** The `sfGpsDsUsGovReactBundle` and `sfGpsDsUsGovAssets` static resources must already be deployed. See [packages/react-uswds/README.md](../../packages/react-uswds/README.md).

**Deploy:**
```sh
cd examples/03-multi-step-wizard
sf project deploy start --source-dir force-app --target-org <alias>
```

Then drag the **Uswds Request Wizard** component onto an Experience Cloud page in Experience Builder.
