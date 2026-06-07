import { test, expect } from '../fixtures/test-base';

test.describe('Follow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/follow');
  });

  test('renders follow/social links container', async ({ page }) => {
    await expect(page.locator('[data-testid="follow"], .gov-follow')).toBeVisible();
  });

  test('renders social media links', async ({ page }) => {
    const links = page.locator('[data-testid="follow"] a, .gov-follow a');
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('each link has accessible label', async ({ page }) => {
    const links = page.locator('[data-testid="follow"] a, .gov-follow a');
    const count = await links.count();
    for (let i = 0; i < Math.min(count, 3); i++) {
      const link = links.nth(i);
      const label = await link.getAttribute('aria-label') ?? await link.textContent();
      expect(label?.trim()).toBeTruthy();
    }
  });

  test('links open in new window (target="_blank")', async ({ page }) => {
    const link = page.locator('[data-testid="follow"] a, .gov-follow a').first();
    const target = await link.getAttribute('target');
    expect(target).toBe('_blank');
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
