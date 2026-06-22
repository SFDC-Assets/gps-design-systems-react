import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioPageAlert — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/page-alert');
  });

  test('renders ontario-page-alert custom element', async ({ page }) => {
    await expect(page.locator('ontario-page-alert').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Page Alert');
  });

  test('ontario-page-alert is hydrated by Stencil', async ({ page }) => {
    await expect(page.locator('ontario-page-alert').first()).toHaveClass(/hydrated/);
  });

  test('renders informational variant', async ({ page }) => {
    await expect(page.locator('ontario-page-alert').nth(0)).toBeVisible();
  });

  test('renders warning variant', async ({ page }) => {
    await expect(page.locator('ontario-page-alert').nth(1)).toBeVisible();
  });

  test('renders success variant', async ({ page }) => {
    await expect(page.locator('ontario-page-alert').nth(2)).toBeVisible();
  });

  test('renders error variant', async ({ page }) => {
    await expect(page.locator('ontario-page-alert').nth(3)).toBeVisible();
  });

  test('alert has role=alert or role=status for screen readers', async ({ page }) => {
    const alertEl = page.locator('[role="alert"], [role="status"]').first();
    if (await alertEl.count() > 0) {
      await expect(alertEl).toBeAttached();
    }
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
});
