import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioCallout — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/callout');
  });

  test('renders ontario-callout custom element', async ({ page }) => {
    await expect(page.locator('ontario-callout').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Callout');
  });

  test('ontario-callout is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-callout').first();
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

  test('renders callout heading', async ({ page }) => {
    await expect(page.locator('ontario-callout').first()).toHaveClass(/hydrated/);
    await expect(page.locator('text=Important')).toBeVisible();
  });

  test('renders callout content', async ({ page }) => {
    await expect(page.locator('text=This is a callout with helpful information.')).toBeVisible();
  });
});
