import { test, expect } from '../fixtures/test-base';

test.describe('SocialShare', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/social-share');
  });

  test('renders social share container', async ({ page }) => {
    await expect(page.locator('[data-testid="social-share"], .gov-social-share')).toBeVisible();
  });

  test('renders share buttons/links', async ({ page }) => {
    const buttons = page.locator('[data-testid="social-share"] a, [data-testid="social-share"] button, .gov-social-share a');
    const count = await buttons.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('each share link has accessible label', async ({ page }) => {
    const links = page.locator('[data-testid="social-share"] a, .gov-social-share a');
    const count = await links.count();
    for (let i = 0; i < Math.min(count, 3); i++) {
      const link = links.nth(i);
      const label = await link.getAttribute('aria-label') ?? await link.textContent();
      expect(label?.trim()).toBeTruthy();
    }
  });

  test('share links have valid hrefs', async ({ page }) => {
    const links = page.locator('[data-testid="social-share"] a, .gov-social-share a');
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
