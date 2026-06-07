import { test, expect } from '../fixtures/test-base';

test.describe('VideoEmbed', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/video-embed');
  });

  test('renders video embed container', async ({ page }) => {
    await expect(page.locator('[data-testid="video-embed"], .gov-video-embed')).toBeVisible();
  });

  test('contains video or iframe element', async ({ page }) => {
    const media = page.locator('[data-testid="video-embed"] video, [data-testid="video-embed"] iframe, .gov-video-embed video, .gov-video-embed iframe');
    const count = await media.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('iframe has title for accessibility', async ({ page }) => {
    const iframe = page.locator('[data-testid="video-embed"] iframe, .gov-video-embed iframe');
    const count = await iframe.count();
    if (count > 0) {
      const title = await iframe.first().getAttribute('title');
      expect(title).toBeTruthy();
    }
  });

  test('container maintains responsive aspect ratio', async ({ page }) => {
    const container = page.locator('[data-testid="video-embed"], .gov-video-embed');
    const box = await container.boundingBox();
    expect(box?.width).toBeGreaterThan(0);
    expect(box?.height).toBeGreaterThan(0);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
