import { test, expect } from '../fixtures/test-base';

test.describe('StatTile', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/stat-tile');
  });

  test('renders stat tile', async ({ page }) => {
    await expect(page.locator('[data-testid="stat-tile"], .gov-stat-tile')).toBeVisible();
  });

  test('displays numeric value', async ({ page }) => {
    const value = page.locator('[data-testid="stat-value"], .gov-stat-tile__value');
    const text = await value.first().textContent();
    expect(text).toMatch(/\d/);
  });

  test('displays descriptive label', async ({ page }) => {
    const label = page.locator('[data-testid="stat-label"], .gov-stat-tile__label');
    await expect(label.first()).toBeVisible();
  });

  test('renders multiple stat tiles', async ({ page }) => {
    const tiles = page.locator('[data-testid="stat-tile"], .gov-stat-tile');
    const count = await tiles.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
