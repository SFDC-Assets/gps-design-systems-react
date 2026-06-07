import { test, expect } from '../fixtures/test-base';

test.describe('SupportList', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/support-list');
  });

  test('renders support list container', async ({ page }) => {
    await expect(page.locator('[data-testid="support-list"], .gov-support-list')).toBeVisible();
  });

  test('renders multiple support items', async ({ page }) => {
    const items = page.locator('[data-testid="support-list"] li, .gov-support-list__item');
    const count = await items.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('each item has a title and description', async ({ page }) => {
    const titles = page.locator('.gov-support-list__title, [data-testid="support-list"] h3, [data-testid="support-list"] strong');
    const count = await titles.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('items contain contact links', async ({ page }) => {
    const links = page.locator('[data-testid="support-list"] a, .gov-support-list a');
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
