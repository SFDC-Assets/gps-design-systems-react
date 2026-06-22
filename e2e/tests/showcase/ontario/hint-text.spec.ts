import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioHintText — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/hint-text');
  });

  test('renders ontario-hint-text custom element', async ({ page }) => {
    await expect(page.locator('ontario-hint-text').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Hint Text');
  });

  test('ontario-hint-text is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-hint-text').first();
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

  test('renders hint text content', async ({ page }) => {
    await expect(page.locator('ontario-hint-text').first()).toHaveClass(/hydrated/);
    await expect(page.locator('text=Enter your 10-digit phone number.')).toBeVisible();
  });
});
