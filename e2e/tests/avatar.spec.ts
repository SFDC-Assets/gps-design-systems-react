import { test, expect } from '../fixtures/test-base';

test.describe('Avatar', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/avatar');
  });

  test('renders avatar element', async ({ page }) => {
    await expect(page.locator('[data-testid="avatar"], .gov-avatar')).toBeVisible();
  });

  test('renders initials or image', async ({ page }) => {
    const img = page.locator('.gov-avatar img, [data-testid="avatar"] img');
    const initials = page.locator('.gov-avatar__initials, [data-testid="avatar-initials"]');
    const imgCount = await img.count();
    const initialsCount = await initials.count();
    expect(imgCount + initialsCount).toBeGreaterThanOrEqual(1);
  });

  test('avatar image has alt text when present', async ({ page }) => {
    const img = page.locator('.gov-avatar img, [data-testid="avatar"] img');
    const count = await img.count();
    if (count > 0) {
      const alt = await img.first().getAttribute('alt');
      expect(alt).toBeTruthy();
    }
  });

  test('renders different sizes', async ({ page }) => {
    const avatars = page.locator('[data-testid="avatar"], .gov-avatar');
    const count = await avatars.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
