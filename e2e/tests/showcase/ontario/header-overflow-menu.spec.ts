import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioHeaderOverflowMenu — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/header-overflow-menu');
  });

  test('renders ontario-header-overflow-menu custom element', async ({ page }) => {
    // ontario-header-overflow-menu renders hidden outside an ontario-header context.
    // Verify DOM attachment — the hydration test confirms Stencil lifecycle.
    await expect(page.locator('ontario-header-overflow-menu').first()).toBeAttached();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Header Overflow Menu');
  });

  test('ontario-header-overflow-menu is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-header-overflow-menu').first();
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

  test('header-overflow-menu renders as attached element', async ({ page }) => {
    await expect(page.locator('ontario-header-overflow-menu.hydrated')).toBeAttached();
  });
});
