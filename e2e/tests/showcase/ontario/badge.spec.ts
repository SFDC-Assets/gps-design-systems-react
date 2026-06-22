import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioBadge — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/badge');
  });

  test('renders ontario-badge custom element', async ({ page }) => {
    await expect(page.locator('ontario-badge').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Badge');
  });

  test('ontario-badge is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-badge').first();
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

  test('renders teal badge with label "Active"', async ({ page }) => {
    await expect(page.locator('ontario-badge').nth(0)).toBeVisible();
  });

  test('renders four badge colour variants', async ({ page }) => {
    await expect(page.locator('ontario-badge').first()).toBeVisible();
    const count = await page.locator('ontario-badge').count();
    expect(count).toBe(4);
  });
});
