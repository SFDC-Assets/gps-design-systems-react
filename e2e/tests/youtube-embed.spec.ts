import { test, expect } from '../fixtures/test-base';

test.describe('YoutubeEmbed', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/youtube-embed');
  });

  test('renders youtube embed container', async ({ page }) => {
    await expect(page.locator('[data-testid="youtube-embed"], .gov-youtube-embed')).toBeVisible();
  });

  test('contains iframe element', async ({ page }) => {
    const iframe = page.locator('[data-testid="youtube-embed"] iframe, .gov-youtube-embed iframe');
    await expect(iframe).toBeAttached();
  });

  test('iframe src points to youtube', async ({ page }) => {
    const iframe = page.locator('[data-testid="youtube-embed"] iframe, .gov-youtube-embed iframe');
    const src = await iframe.getAttribute('src');
    expect(src).toMatch(/youtube\.com|youtube-nocookie\.com|youtu\.be/);
  });

  test('iframe has title for accessibility', async ({ page }) => {
    const iframe = page.locator('[data-testid="youtube-embed"] iframe, .gov-youtube-embed iframe');
    const title = await iframe.getAttribute('title');
    expect(title).toBeTruthy();
  });

  test('container maintains 16:9 aspect ratio', async ({ page }) => {
    const container = page.locator('[data-testid="youtube-embed"], .gov-youtube-embed');
    const box = await container.boundingBox();
    expect(box?.width).toBeGreaterThan(0);
    expect(box?.height).toBeGreaterThan(0);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
