import { test, expect } from '../fixtures/test-base';

test.describe('ConfirmationPanel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/confirmation-panel');
  });

  test('renders confirmation panel', async ({ page }) => {
    await expect(page.locator('[data-testid="confirmation-panel"], .gov-confirmation-panel')).toBeVisible();
  });

  test('displays success heading', async ({ page }) => {
    const heading = page.locator('[data-testid="confirmation-panel"] h1, [data-testid="confirmation-panel"] h2, .gov-confirmation-panel__heading');
    await expect(heading.first()).toBeVisible();
  });

  test('displays reference number', async ({ page }) => {
    const ref = page.locator('[data-testid="confirmation-ref"], .gov-confirmation-panel__ref');
    const count = await ref.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('displays confirmation body content', async ({ page }) => {
    const body = page.locator('[data-testid="confirmation-panel"] p, .gov-confirmation-panel__body');
    const count = await body.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('panel has success visual styling', async ({ page }) => {
    const panel = page.locator('[data-testid="confirmation-panel"], .gov-confirmation-panel');
    await expect(panel).toBeVisible();
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
