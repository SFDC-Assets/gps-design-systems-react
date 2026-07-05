# Governance

## Maintainers

| Name | GitHub | Role |
|------|--------|------|
| Salesforce Shannon Schupbach | @SFDC-Assets | Core maintainer |

To become a maintainer, contribute consistently over at least two releases and be nominated by an existing maintainer via a PR to this file.

## Merge policy

- All changes require a pull request — no direct pushes to `main`.
- PRs require at least one approving review from a maintainer.
- The CI suite (lint, unit tests, build) must pass before merge.
- Squash merge is preferred to keep `main` history linear.

## Releasing

1. Verify `CHANGELOG.md` is up to date.
2. Confirm `packages/react-uswds/package.json` version reflects the release.
3. Tag the commit: `git tag v<version> && git push origin v<version>`.
4. The `sf-release.yml` workflow publishes to npm on tag push.

## Deprecation policy

Features are deprecated with a one-minor-version notice before removal. Deprecation notices appear in the component's `SPEC.md` and in `CHANGELOG.md`.

## Code of Conduct enforcement

Violations of the [Code of Conduct](CODE_OF_CONDUCT.md) should be reported to the maintainers via a private GitHub message. Maintainers will respond within five business days.
