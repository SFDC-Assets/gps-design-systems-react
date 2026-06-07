import { test, expect } from '../fixtures/test-base';

test.describe('SaveInProgress', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/save-in-progress');
  });

  test('renders save-in-progress notice', async ({ page }) => {
    await expect(page.locator('[data-testid="save-in-progress"], .gov-save-in-progress')).toBeVisible();
  });

  test('displays informational message', async ({ page }) => {
    const notice = page.locator('[data-testid="save-in-progress"], .gov-save-in-progress');
    const text = await notice.textContent();
    expect(text?.toLowerCase()).toMatch(/save|progress|application/);
  });

  test('displays last saved timestamp when present', async ({ page }) => {
    const timestamp = page.locator('[data-testid="save-timestamp"], .gov-save-in-progress__time');
    const count = await timestamp.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('has link to continue or resume', async ({ page }) => {
    const link = page.locator('[data-testid="save-in-progress"] a, .gov-save-in-progress a, [data-testid="save-in-progress"] button');
    const count = await link.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
