import { test, expect } from '../fixtures/test-base';

test.describe('CriticalAlert', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/critical-alert');
  });

  test('renders critical alert', async ({ page }) => {
    await expect(page.locator('[data-testid="critical-alert"], .gov-critical-alert')).toBeVisible();
  });

  test('displays alert heading', async ({ page }) => {
    const heading = page.locator('[data-testid="critical-alert"] h2, .gov-critical-alert__heading');
    await expect(heading.first()).toBeVisible();
  });

  test('displays alert body content', async ({ page }) => {
    const body = page.locator('[data-testid="critical-alert"] p, .gov-critical-alert__body');
    const count = await body.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('has role="alert" for screen readers', async ({ page }) => {
    const alert = page.locator('[role="alert"]');
    const count = await alert.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
