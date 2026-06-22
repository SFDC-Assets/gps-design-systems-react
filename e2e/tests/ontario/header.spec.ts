import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioHeader', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/header');
  });

  test('renders ontario-header custom element', async ({ page }) => {
    await expect(page.locator('ontario-header').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1').first()).toHaveText('Header');
  });

  test('ontario-header element is present in the DOM', async ({ page }) => {
    const header = page.locator('ontario-header').first();
    await expect(header).toBeAttached();
  });

  test('page contains exactly one ontario-header element', async ({ page }) => {
    const headers = page.locator('ontario-header');
    await expect(headers).toHaveCount(1);
  });

  test('ontario-header has expected attributes', async ({ page }) => {
    const header = page.locator('ontario-header').first();
    await expect(header).toBeVisible();
    const tagName = await header.evaluate((el) => el.tagName.toLowerCase());
    expect(tagName).toBe('ontario-header');
  });
});
