import { test, expect } from '../fixtures/test-base';

test.describe('Tile', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/tile');
  });

  test('renders tile elements', async ({ page }) => {
    await expect(page.locator('[data-testid="tile"], .gov-tile')).toBeVisible();
  });

  test('tile displays title', async ({ page }) => {
    const title = page.locator('[data-testid="tile"] h3, .gov-tile__title').first();
    await expect(title).toBeVisible();
  });

  test('tile displays description', async ({ page }) => {
    const desc = page.locator('[data-testid="tile"] p, .gov-tile__description');
    const count = await desc.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('tile is a clickable link or has action', async ({ page }) => {
    const link = page.locator('[data-testid="tile"] a, a.gov-tile');
    const button = page.locator('[data-testid="tile"] button, button.gov-tile');
    const linkCount = await link.count();
    const buttonCount = await button.count();
    expect(linkCount + buttonCount).toBeGreaterThanOrEqual(1);
  });

  test('renders multiple tiles', async ({ page }) => {
    const tiles = page.locator('[data-testid="tile"], .gov-tile');
    const count = await tiles.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
