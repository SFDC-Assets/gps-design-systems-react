import { test, expect } from '../fixtures/test-base';

test.describe('TrendingServices', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/trending-services');
  });

  test('renders trending services container', async ({ page }) => {
    await expect(page.locator('[data-testid="trending-services"], .gov-trending-services')).toBeVisible();
  });

  test('displays section heading', async ({ page }) => {
    const heading = page.locator('[data-testid="trending-services"] h2, [data-testid="trending-services"] h3, .gov-trending-services__heading');
    await expect(heading.first()).toBeVisible();
  });

  test('renders multiple service links', async ({ page }) => {
    const links = page.locator('[data-testid="trending-services"] a, .gov-trending-services__item');
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(3);
  });

  test('each link has valid href', async ({ page }) => {
    const links = page.locator('[data-testid="trending-services"] a, .gov-trending-services__item a');
    const count = await links.count();
    for (let i = 0; i < Math.min(count, 3); i++) {
      const href = await links.nth(i).getAttribute('href');
      expect(href).toBeTruthy();
    }
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
