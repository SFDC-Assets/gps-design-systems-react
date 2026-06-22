import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioButton', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/button');
  });

  test('renders ontario-button custom element', async ({ page }) => {
    await expect(page.locator('ontario-button').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Button');
  });

  test('renders primary variant', async ({ page }) => {
    await expect(page.locator('ontario-button').nth(0)).toBeVisible();
  });

  test('renders secondary variant', async ({ page }) => {
    await expect(page.locator('ontario-button').nth(1)).toBeVisible();
  });

  test('renders tertiary variant', async ({ page }) => {
    await expect(page.locator('ontario-button').nth(2)).toBeVisible();
  });

  test('click interaction updates result', async ({ page }) => {
    await page.locator('ontario-button').first().click();
    await expect(page.locator('[data-testid="result"]')).toBeVisible();
  });
});
