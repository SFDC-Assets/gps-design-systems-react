import { test, expect } from '../fixtures/test-base';

test.describe('InteractiveMap', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/interactive-map');
  });

  test('renders map container', async ({ page }) => {
    await expect(page.locator('[data-testid="interactive-map"], .gov-interactive-map')).toBeVisible();
  });

  test('map has accessible label', async ({ page }) => {
    const map = page.locator('[data-testid="interactive-map"], .gov-interactive-map');
    const label = await map.getAttribute('aria-label') ?? await map.getAttribute('aria-labelledby') ?? await map.getAttribute('role');
    expect(label).toBeTruthy();
  });

  test('renders map regions or markers', async ({ page }) => {
    const markers = page.locator('[data-testid="interactive-map"] [role="button"], .gov-interactive-map__marker, [data-testid="interactive-map"] path');
    const count = await markers.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
