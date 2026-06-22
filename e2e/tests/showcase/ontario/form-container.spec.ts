import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioFormContainer — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/form-container');
  });

  test('renders ontario-form-container custom element', async ({ page }) => {
    await expect(page.locator('ontario-form-container').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Form Container');
  });

  test('ontario-form-container is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-form-container').first();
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

  test('renders slotted content', async ({ page }) => {
    await expect(page.locator('ontario-form-container').first()).toHaveClass(/hydrated/);
    await expect(page.locator('text=Form content goes here.')).toBeVisible();
  });
});
