import { test, expect } from '../fixtures/test-base';

test.describe('Toast', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/toast');
  });

  test('trigger button is visible', async ({ page }) => {
    await expect(page.getByRole('button', { name: /show|trigger|toast/i })).toBeVisible();
  });

  test('toast is not visible initially', async ({ page }) => {
    const toast = page.locator('[data-testid="toast"], .gov-toast, [role="alert"]');
    const count = await toast.count();
    if (count > 0) {
      await expect(toast.first()).not.toBeVisible();
    }
  });

  test('clicking trigger shows toast notification', async ({ page }) => {
    await page.getByRole('button', { name: /show|trigger|toast/i }).click();
    const toast = page.locator('[data-testid="toast"], .gov-toast, [role="alert"], [role="status"]');
    await expect(toast.first()).toBeVisible();
  });

  test('toast displays message content', async ({ page }) => {
    await page.getByRole('button', { name: /show|trigger|toast/i }).click();
    const toast = page.locator('[data-testid="toast"], .gov-toast, [role="alert"], [role="status"]');
    const text = await toast.first().textContent();
    expect(text?.trim()).toBeTruthy();
  });

  test('toast has dismiss button', async ({ page }) => {
    await page.getByRole('button', { name: /show|trigger|toast/i }).click();
    const dismiss = page.locator('[data-testid="toast"] button, .gov-toast button, .gov-toast__close');
    const count = await dismiss.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('dismiss button hides toast', async ({ page }) => {
    await page.getByRole('button', { name: /show|trigger|toast/i }).click();
    const toast = page.locator('[data-testid="toast"], .gov-toast, [role="alert"], [role="status"]');
    await expect(toast.first()).toBeVisible();
    const dismiss = page.locator('[data-testid="toast"] button[aria-label*="close" i], .gov-toast__close, [data-testid="toast"] button:has-text("Close")').first();
    const count = await dismiss.count();
    if (count > 0) {
      await dismiss.click();
      await expect(toast.first()).not.toBeVisible();
    }
  });

  test('toast has alert/status role for screen readers', async ({ page }) => {
    await page.getByRole('button', { name: /show|trigger|toast/i }).click();
    const roleEl = page.locator('[role="alert"], [role="status"]');
    const count = await roleEl.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await page.getByRole('button', { name: /show|trigger|toast/i }).click();
    await checkA11y();
  });
});
