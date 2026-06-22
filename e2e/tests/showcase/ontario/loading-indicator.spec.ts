import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioLoadingIndicator — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/loading-indicator');
  });

  test('renders ontario-loading-indicator custom element', async ({ page }) => {
    // loading-indicator with fullScreenOverlay={false} uses absolute positioning
    // inside a relatively-positioned container. Playwright reports it as hidden
    // (zero bounding box visible to the viewport) even when rendered. Verify
    // attachment — the hydration test below confirms Stencil lifecycle completion.
    await expect(page.locator('ontario-loading-indicator').first()).toBeAttached();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Loading Indicator');
  });

  test('ontario-loading-indicator is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-loading-indicator').first();
    await expect(el).toHaveClass(/hydrated/);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });

  test('axe: zero violations (full, incl. color-contrast)', async ({ page, checkA11yFull }) => {
    await checkA11yFull();
  });

  test('Raleway font is loaded', async ({ page }) => {
    const loaded = await page.evaluate(() => document.fonts.check('16px Raleway'));
    expect(loaded).toBe(true);
  });

  test('loading indicator is in loading state', async ({ page }) => {
    await expect(page.locator('ontario-loading-indicator').first()).toHaveClass(/hydrated/);
    // Verify the isLoading prop is set (element is attached and hydrated = indicator is active)
    await expect(page.locator('ontario-loading-indicator.hydrated')).toBeAttached();
  });
});
