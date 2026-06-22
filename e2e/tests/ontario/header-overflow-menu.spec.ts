import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioHeaderOverflowMenu', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/header-overflow-menu');
  });

  test('renders ontario-header-overflow-menu custom element', async ({ page }) => {
    await expect(page.locator('ontario-header-overflow-menu').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Header Overflow Menu');
  });

  test('ontario-header-overflow-menu element is present in the DOM', async ({ page }) => {
    const count = await page.locator('ontario-header-overflow-menu').count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('component renders without JavaScript errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto('/ontario-lab/#/ontario/header-overflow-menu');
    await expect(page.locator('ontario-header-overflow-menu').first()).toBeVisible();
    expect(errors).toHaveLength(0);
  });

  test('component is accessible via tag and has expected structure on page', async ({ page }) => {
    const component = page.locator('ontario-header-overflow-menu').first();
    await expect(component).toBeVisible();
    await expect(component).toBeAttached();
  });
});
