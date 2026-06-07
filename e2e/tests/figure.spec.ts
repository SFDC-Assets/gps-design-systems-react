import { test, expect } from '../fixtures/test-base';

test.describe('Figure', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/figure');
  });

  test('renders figure element', async ({ page }) => {
    await expect(page.locator('figure, [data-testid="figure"]')).toBeVisible();
  });

  test('figure contains image or media', async ({ page }) => {
    const media = page.locator('figure img, figure video, figure svg, [data-testid="figure"] img');
    const count = await media.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('figure has figcaption', async ({ page }) => {
    await expect(page.locator('figcaption')).toBeVisible();
  });

  test('image has alt text', async ({ page }) => {
    const img = page.locator('figure img').first();
    const count = await img.count();
    if (count > 0) {
      const alt = await img.getAttribute('alt');
      expect(alt !== null).toBe(true);
    }
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
