import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioFieldset — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/fieldset');
  });

  test('renders ontario-fieldset custom element', async ({ page }) => {
    await expect(page.locator('ontario-fieldset').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Fieldset');
  });

  test('ontario-fieldset is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-fieldset').first();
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

  test('renders a fieldset element with legend', async ({ page }) => {
    await expect(page.locator('ontario-fieldset').first()).toHaveClass(/hydrated/);
    const legend = page.locator('fieldset legend, .ontario-fieldset__legend');
    await expect(legend.first()).toBeAttached();
  });
});
