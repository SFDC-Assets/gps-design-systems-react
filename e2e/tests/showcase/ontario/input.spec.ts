import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioInput — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/input');
  });

  test('renders ontario-input custom element', async ({ page }) => {
    await expect(page.locator('ontario-input').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Input');
  });

  test('ontario-input is hydrated by Stencil', async ({ page }) => {
    await expect(page.locator('ontario-input').first()).toHaveClass(/hydrated/);
  });

  test('text input accepts typed value', async ({ page }) => {
    const input = page.locator('ontario-input').first().locator('input[type="text"], input:not([type])').first();
    if (await input.count() > 0) {
      await input.fill('test value');
      await expect(input).toHaveValue('test value');
    }
  });

  test('input has an associated label', async ({ page }) => {
    const input = page.locator('ontario-input').first().locator('input').first();
    if (await input.count() > 0) {
      const id = await input.getAttribute('id');
      if (id) {
        const label = page.locator(`label[for="${id}"]`);
        await expect(label).toBeAttached();
      }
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
