import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioAside — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/aside');
  });

  test('renders ontario-aside custom element', async ({ page }) => {
    await expect(page.locator('ontario-aside').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Aside');
  });

  test('ontario-aside is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-aside').first();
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

  test('renders heading content', async ({ page }) => {
    await expect(page.locator('ontario-aside').first()).toBeVisible();
    await expect(page.locator('text=Did you know?').first()).toBeVisible();
  });

  test('renders body content', async ({ page }) => {
    await expect(page.locator('text=Ontario has over 250,000 lakes.').first()).toBeVisible();
  });
});
