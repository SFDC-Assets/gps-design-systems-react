import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioPageAlert', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/page-alert');
  });

  test('renders ontario-page-alert custom element', async ({ page }) => {
    await expect(page.locator('ontario-page-alert').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Page Alert');
  });

  test('renders informational variant', async ({ page }) => {
    await expect(page.locator('ontario-page-alert').nth(0)).toBeVisible();
  });

  test('renders warning variant', async ({ page }) => {
    await expect(page.locator('ontario-page-alert').nth(1)).toBeVisible();
  });

  test('renders success variant', async ({ page }) => {
    await expect(page.locator('ontario-page-alert').nth(2)).toBeVisible();
  });

  test('renders error variant', async ({ page }) => {
    await expect(page.locator('ontario-page-alert').nth(3)).toBeVisible();
  });
});
