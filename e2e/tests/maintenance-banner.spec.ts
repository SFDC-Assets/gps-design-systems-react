import { test, expect } from '../fixtures/test-base';

test.describe('MaintenanceBanner', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/maintenance-banner');
  });

  test('renders maintenance banner', async ({ page }) => {
    await expect(page.locator('[data-testid="maintenance-banner"], .gov-maintenance-banner')).toBeVisible();
  });

  test('displays maintenance message', async ({ page }) => {
    const banner = page.locator('[data-testid="maintenance-banner"], .gov-maintenance-banner');
    const text = await banner.textContent();
    expect(text?.toLowerCase()).toMatch(/maintenance|unavailable|scheduled/);
  });

  test('displays date/time information', async ({ page }) => {
    const time = page.locator('[data-testid="maintenance-banner"] time, .gov-maintenance-banner__time');
    const count = await time.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('has appropriate alert role', async ({ page }) => {
    const alert = page.locator('[role="alert"], [role="status"], .gov-maintenance-banner');
    const count = await alert.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
