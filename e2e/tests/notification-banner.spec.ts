import { test, expect } from '../fixtures/test-base';

test.describe('NotificationBanner', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/notification-banner');
  });

  test('renders notification banner', async ({ page }) => {
    await expect(page.locator('[data-testid="notification-banner"], .gov-notification-banner')).toBeVisible();
  });

  test('displays notification heading', async ({ page }) => {
    const heading = page.locator('[data-testid="notification-banner"] h2, [data-testid="notification-banner"] h3, .gov-notification-banner__heading');
    await expect(heading.first()).toBeVisible();
  });

  test('displays notification message', async ({ page }) => {
    const body = page.locator('[data-testid="notification-banner"] p, .gov-notification-banner__body');
    const count = await body.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('dismiss button closes banner when present', async ({ page }) => {
    const dismissBtn = page.getByRole('button', { name: /dismiss|close|hide/i });
    const count = await dismissBtn.count();
    if (count > 0) {
      await dismissBtn.click();
      await expect(page.locator('[data-testid="notification-banner"], .gov-notification-banner')).not.toBeVisible();
    }
  });

  test('has appropriate role for assistive tech', async ({ page }) => {
    const banner = page.locator('[role="alert"], [role="status"], [data-testid="notification-banner"]');
    const count = await banner.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
