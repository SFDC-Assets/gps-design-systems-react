import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioHeaderMenuTabs', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/header-menu-tabs');
  });

  test('renders ontario-header-menu-tabs custom element', async ({ page }) => {
    await expect(page.locator('ontario-header-menu-tabs').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Header Menu Tabs');
  });

  test('ontario-header-menu-tabs element is present in the DOM', async ({ page }) => {
    const count = await page.locator('ontario-header-menu-tabs').count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('component renders without errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    await page.waitForLoadState('networkidle');
    expect(errors).toHaveLength(0);
  });

  test('component is accessible with a defined tag', async ({ page }) => {
    const el = page.locator('ontario-header-menu-tabs').first();
    await expect(el).toBeAttached();
    await expect(el).toBeVisible();
  });
});
