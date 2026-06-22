import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioBlockquote — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/blockquote');
  });

  test('renders ontario-blockquote custom element', async ({ page }) => {
    await expect(page.locator('ontario-blockquote').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Blockquote');
  });

  test('ontario-blockquote is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-blockquote').first();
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

  test('renders quote text', async ({ page }) => {
    await expect(page.locator('text=Ontario is a great place to live.')).toBeVisible();
  });

  test('renders attribution', async ({ page }) => {
    await expect(page.locator('text=Premier')).toBeVisible();
  });
});
