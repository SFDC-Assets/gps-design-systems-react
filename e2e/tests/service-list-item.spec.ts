import { test, expect } from '../fixtures/test-base';

test.describe('ServiceListItem', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/service-list-item');
  });

  test('renders service list items', async ({ page }) => {
    await expect(page.locator('[data-testid="service-list-item"], .gov-service-list-item')).toBeVisible();
  });

  test('displays service title', async ({ page }) => {
    const title = page.locator('[data-testid="service-list-item"] h3, .gov-service-list-item__title');
    await expect(title.first()).toBeVisible();
  });

  test('displays service description', async ({ page }) => {
    const desc = page.locator('[data-testid="service-list-item"] p, .gov-service-list-item__desc');
    const count = await desc.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('service links to detail page', async ({ page }) => {
    const link = page.locator('[data-testid="service-list-item"] a, .gov-service-list-item a');
    const count = await link.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
