import { test, expect } from '../fixtures/test-base';

test.describe('DirectionLinks', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/direction-links');
  });

  test('renders direction links container', async ({ page }) => {
    await expect(page.locator('[data-testid="direction-links"], .gov-direction-links')).toBeVisible();
  });

  test('renders previous link', async ({ page }) => {
    const prev = page.locator('a:has-text("Previous"), a:has-text("Prev"), [data-testid="prev-link"]');
    const count = await prev.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('renders next link', async ({ page }) => {
    const next = page.locator('a:has-text("Next"), [data-testid="next-link"]');
    const count = await next.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('links have valid href attributes', async ({ page }) => {
    const links = page.locator('[data-testid="direction-links"] a, .gov-direction-links a');
    const count = await links.count();
    for (let i = 0; i < count; i++) {
      const href = await links.nth(i).getAttribute('href');
      expect(href).toBeTruthy();
    }
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
