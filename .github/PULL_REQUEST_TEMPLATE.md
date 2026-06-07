## Summary

<!-- What does this PR do? One or two sentences. -->

## Type of change

- [ ] Bug fix
- [ ] New USWDS component
- [ ] Platform / bridge change
- [ ] Documentation
- [ ] Dependency update

## Checklist

### For new USWDS components
- [ ] Component renders correctly in the local Vite fixture (`npm run e2e:fixtures:preview`)
- [ ] `SPEC.md` added describing the public API contract
- [ ] Unit tests in `src/components/<Name>/__tests__/<Name>.test.tsx`
- [ ] E2E test added in `e2e/tests/<name>.spec.ts`
- [ ] Exported from `src/index.ts` (or `src/agentforce.ts` for Agentforce-specific components)
- [ ] Accessibility: `vitest-axe` assertion in at least one test

### For bridge / platform changes
- [ ] `packages/react-bridge` has zero imports from `@sfgps-ds/react-uswds` (run: `grep -r "@sfgps-ds/react-uswds" packages/react-bridge/`)
- [ ] `lwcReactConfigLoader` subclasses still implement all four abstract getters
- [ ] `stripProxy` used (not `JSON.parse/stringify`) for any new LWC→React data crossing

### For all PRs
- [ ] `npm run test --workspaces --if-present` passes
- [ ] `npm run lint` passes
- [ ] `npm run build --workspace=packages/react-uswds` produces clean dist

## Testing notes

<!-- Describe how you tested this. Include org type, browser, and any edge cases verified. -->
