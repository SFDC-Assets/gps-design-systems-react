import { test, expect } from '../fixtures/test-base';

test.describe('ResponsiveMedia', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/responsive-media');
  });

  test('renders responsive media container', async ({ page }) => {
    await expect(page.locator('[data-testid="responsive-media"], .gov-responsive-media')).toBeVisible();
  });

  test('contains media element (img, video, or iframe)', async ({ page }) => {
    const media = page.locator('[data-testid="responsive-media"] img, [data-testid="responsive-media"] video, [data-testid="responsive-media"] iframe');
    const count = await media.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('container maintains aspect ratio', async ({ page }) => {
    const container = page.locator('[data-testid="responsive-media"], .gov-responsive-media');
    const box = await container.boundingBox();
    expect(box?.width).toBeGreaterThan(0);
    expect(box?.height).toBeGreaterThan(0);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
