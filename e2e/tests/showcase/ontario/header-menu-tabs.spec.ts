import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioHeaderMenuTabs — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/header-menu-tabs');
  });

  test('renders ontario-header-menu-tabs custom element', async ({ page }) => {
    // ontario-header-menu-tabs renders hidden outside an ontario-header context.
    // Verify DOM attachment — the hydration test confirms Stencil lifecycle.
    await expect(page.locator('ontario-header-menu-tabs').first()).toBeAttached();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Header Menu Tabs');
  });

  test('ontario-header-menu-tabs is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-header-menu-tabs').first();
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

  test('header-menu-tabs renders as attached element', async ({ page }) => {
    await expect(page.locator('ontario-header-menu-tabs.hydrated')).toBeAttached();
  });
});
