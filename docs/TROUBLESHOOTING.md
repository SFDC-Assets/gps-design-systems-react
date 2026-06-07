# Troubleshooting — GPS USWDS React

This guide covers problems you are likely to encounter when deploying `@sfgps-ds/react-uswds` to Salesforce Experience Cloud or using it in a standalone React app. Every entry follows the same structure:

**Symptom** — what you see in the browser  
**Cause** — why it happens (one sentence)  
**Fix** — exact steps to resolve it

Open the browser DevTools console (F12) first — most problems surface there with the exact error message and file location.

---

## Section 1 — CSS and Styling

**1.1 Components render but have no USWDS styles (everything looks like plain HTML)**

**Symptom:** The page loads but buttons have no colour, the banner has no background, and fonts look like system defaults.

**Cause:** `uswds.min.css` was not loaded before React mounted, or was not loaded at all.

**Fix (UIBundle):** Confirm `copy-assets` was run in the UIBundle directory before `npm run build`. This copies `uswds.min.css` into `src/` so Vite bundles it. Re-run:
```sh
cd showcase/main/default/uiBundles/sfGpsDsUsGovShowcase
npm run copy-assets
npm run build
```
Then redeploy.

**Fix (standalone React / Vite):** Add the import to your app entry:
```tsx
import 'uswds/dist/css/uswds.min.css';
import '@sfgps-ds/react-uswds/dist/styles.css';
```

---

**1.2 Styles present in one browser, missing in another**

**Symptom:** Styles appear in Chrome but not Firefox (or vice versa).

**Cause:** The browser or CDN cached the page before the CSS was added.

**Fix:** Hard-refresh: **Ctrl+Shift+R** on Windows/Linux, **Cmd+Shift+R** on Mac.

---

**1.3 Some components are styled, others look like plain HTML**

**Symptom:** The USWDS banner and alerts look correct, but form inputs and buttons are plain browser defaults.

**Cause:** `dist/styles.css` (the library's own component overrides) is missing — only `uswds.min.css` is present.

**Fix:** Load both stylesheets — `uswds.min.css` for the full design system tokens, and `@sfgps-ds/react-uswds/dist/styles.css` for component-level overrides.

---

## Section 2 — Icons and Assets

**2.1 Icons are broken (empty boxes, missing glyphs)**

**Symptom:** The `Icon` component renders a blank space or broken-image rectangle.

**Cause:** The USWDS SVG sprite is not being served at the expected `assetsBasePath`.

**Fix:**
1. Open DevTools → Network, filter by `sprite.svg`. It should return HTTP 200.
2. Verify `assetsBasePath` passed to `SfGpsDsUsGovProvider` points to a directory containing `img/sprite.svg`.
3. In a UIBundle, confirm `copy-assets` copied the sprite to `public/uswds-assets/img/`.

---

**2.2 Fonts look wrong (system font instead of Source Sans Pro)**

**Symptom:** Text renders in Arial or another system font rather than Source Sans Pro.

**Cause:** USWDS font files are missing from the assets directory.

**Fix:** Re-run `npm run copy-assets` in the UIBundle directory — this copies `@uswds/uswds/dist/fonts/` into `public/uswds-assets/fonts/`. Rebuild and redeploy.

---

**2.3 US flag or `.gov` icon missing in the Banner**

**Symptom:** The Banner renders but the US flag or padlock icon is a broken image.

**Cause:** Same as 2.1 — all Banner images come from `assetsBasePath/img/`.

**Fix:** Confirm these files exist at your `assetsBasePath`:
- `img/us_flag_small.png`
- `img/icon-dot-gov.svg`
- `img/icon-https.svg`

---

## Section 3 — Focus and Interaction Bugs

**3.1 `TypeError` inside Modal on open or close (focus-related)**

**Symptom:** Opening or closing a Modal throws a `TypeError` referencing `.focus()` on a null object.

**Cause:** The trigger element was not passed to the modal's imperative handle before opening.

**Fix:** Capture the trigger element and pass it to the modal before setting `isOpen = true`:
```tsx
const modalRef = useRef<ModalHandle>(null);

function handleOpenClick(e: React.MouseEvent<HTMLButtonElement>) {
  modalRef.current?.open(e.currentTarget);  // capture trigger FIRST
  setIsOpen(true);
}
```

---

**3.2 ComboBox dropdown closes immediately when clicking an option**

**Symptom:** Clicking an option causes the dropdown to close without selecting the value.

**Cause:** This was a bug in older versions where `relatedTarget.closest()` failed in sandboxed environments. Fixed in the current version.

**Fix:** Confirm you are on the latest version. If still reproducible, open an issue with the exact browser and platform.

---

**3.3 `useEffect` runs on every render instead of once**

**Symptom:** An effect that should run once runs on every render, sometimes causing an infinite loop.

**Cause:** An object or function reference is in the `useEffect` dependency array. If props are re-created on every render (common in certain React patterns), the dep changes every time.

**Fix:** Use `useRef` to hold a stable reference to callbacks:
```tsx
// BAD — fires on every render if onChange is recreated each render
useEffect(() => { doSomething(onChange); }, [onChange]);

// CORRECT — ref holds the latest function; effect only re-runs on primitive changes
const onChangeRef = useRef(onChange);
onChangeRef.current = onChange;
useEffect(() => { doSomething(onChangeRef.current); }, [somePrimitiveValue]);
```

---

## Section 4 — UIBundle Deployment

**4.1 `UiBundleNotFoundError` during deploy**

**Symptom:** Deploy fails with a `UiBundleNotFoundError`.

**Cause:** The source directory path does not match the required metadata convention.

**Fix:** Ensure the deploy command targets the correct path:
```sh
sf project deploy start --source-dir showcase/main/default/uiBundles --target-org my-org
```
UIBundle metadata must live under `<package>/main/default/uiBundles/<name>/`.

---

**4.2 App Launcher shows no "USWDS Showcase" entry after deploy**

**Symptom:** Deploy succeeds but the app does not appear in App Launcher.

**Cause:** `UIBundleSettings.webAppOptIn` is not enabled in the scratch org definition, or the deploy did not include the metadata XML.

**Fix:**
1. Verify `config/project-scratch-def.json` contains `"UIBundleSettings": { "webAppOptIn": true }`.
2. Recreate the scratch org with the updated definition:
   ```sh
   sf org delete scratch --target-org uswds-dev --no-prompt
   sf org create scratch --definition-file config/project-scratch-def.json --alias uswds-dev --set-default
   ```
3. Redeploy and rebuild.

---

**4.3 UIBundle loads but USWDS styles are missing**

**Symptom:** The app loads in the browser but has no government styling — plain fonts, no banner colour.

**Cause:** `copy-assets` was not run before `npm run build`, so `uswds.min.css` was not bundled.

**Fix:**
```sh
cd showcase/main/default/uiBundles/sfGpsDsUsGovShowcase
npm run copy-assets
npm run build
```
Then redeploy.

---

**4.4 `node_modules` being uploaded during deploy**

**Symptom:** Deploy takes unusually long; deploy logs show thousands of files.

**Cause:** The UIBundle's `node_modules/` is not excluded from the deploy.

**Fix:** Confirm `.forceignore` at the repo root contains:
```
**/node_modules/**
**/node_modules
```
Redeploy with the updated `.forceignore`.

---

## Section 5 — Salesforce Permissions

**5.1 Apex method returns "You don't have access to perform this action"**

**Cause:** The Apex class is not accessible to the user profile, or the method is missing `@AuraEnabled`.

**Fix:**
1. Add `@AuraEnabled(cacheable=true)` to read-only Apex methods; omit `cacheable` for methods that write data.
2. Go to **Setup → Profiles → [profile] → Apex Class Access** and add the class to the allowed list.
3. Ensure the Apex class uses `with sharing` and `WITH USER_MODE` in queries.

---

## Section 6 — Standalone React

**6.1 `useAssets()` returns empty string URLs (icons not loading)**

**Cause:** `SfGpsDsUsGovProvider` is not wrapping the component tree.

**Fix:**
```tsx
import { SfGpsDsUsGovProvider } from '@sfgps-ds/react-uswds';

function App() {
  return (
    <SfGpsDsUsGovProvider assetsBasePath="/assets/uswds">
      {/* all components go here */}
    </SfGpsDsUsGovProvider>
  );
}
```
The `assetsBasePath` must point to a directory containing `img/`, `fonts/`, and `css/` subdirectories.

---

**6.2 `import "@sfgps-ds/react-uswds/dist/styles.css"` causes a build error**

**Cause:** The bundler is not configured to handle CSS imports.

**Fix:**
- **Vite:** CSS imports work out of the box — no configuration needed.
- **webpack:** Add `css-loader` and `style-loader`:
  ```js
  { test: /\.css$/, use: ['style-loader', 'css-loader'] }
  ```
- **Any bundler:** Load via `<link>` in `index.html` instead:
  ```html
  <link rel="stylesheet" href="/node_modules/@sfgps-ds/react-uswds/dist/styles.css" />
  ```

---

## Still stuck?

1. Check the browser DevTools **Console** (F12) first.
2. Check [ARCHITECTURE.md](./ARCHITECTURE.md) for known constraints and their root causes.
3. Check [GLOSSARY.md](./GLOSSARY.md) for unfamiliar terms.
4. Open an issue at https://github.com/SFDC-Assets/gps-design-systems-react/issues — include the exact console error, your Salesforce org type, and your browser version.
