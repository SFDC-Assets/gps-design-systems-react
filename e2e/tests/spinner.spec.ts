import { test, expect } from '../fixtures/test-base';

test.describe('Spinner', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/spinner');
  });

  test('renders spinner element', async ({ page }) => {
    await expect(page.locator('[data-testid="spinner"], .gov-spinner, [role="status"]')).toBeVisible();
  });

  test('spinner has accessible status role', async ({ page }) => {
    const spinner = page.locator('[role="status"], [data-testid="spinner"]');
    const count = await spinner.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('spinner has aria-label for screen readers', async ({ page }) => {
    const spinner = page.locator('[data-testid="spinner"], .gov-spinner, [role="status"]').first();
    const label = await spinner.getAttribute('aria-label') ?? await spinner.textContent();
    expect(label?.trim()).toBeTruthy();
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
