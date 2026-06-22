import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioCriticalAlert — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/critical-alert');
  });

  test('renders ontario-critical-alert custom element', async ({ page }) => {
    await expect(page.locator('ontario-critical-alert').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Critical Alert');
  });

  test('ontario-critical-alert is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-critical-alert').first();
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

  test('renders alert content', async ({ page }) => {
    await expect(page.locator('text=Critical system alert').first()).toBeVisible();
  });
});
