import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioBadge', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/badge');
  });

  test('renders ontario-badge custom element', async ({ page }) => {
    await expect(page.locator('ontario-badge').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toHaveText('Badge');
  });

  test('renders teal variant', async ({ page }) => {
    await expect(page.locator('ontario-badge').nth(0)).toBeVisible();
  });

  test('renders gold variant', async ({ page }) => {
    await expect(page.locator('ontario-badge').nth(1)).toBeVisible();
  });

  test('renders lime variant', async ({ page }) => {
    await expect(page.locator('ontario-badge').nth(2)).toBeVisible();
  });

  test('renders sky variant', async ({ page }) => {
    await expect(page.locator('ontario-badge').nth(3)).toBeVisible();
  });
});
