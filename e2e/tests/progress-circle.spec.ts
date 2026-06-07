import { test, expect } from '../fixtures/test-base';

test.describe('ProgressCircle', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/progress-circle');
  });

  test('renders progress circle', async ({ page }) => {
    await expect(page.locator('[data-testid="progress-circle"], .gov-progress-circle')).toBeVisible();
  });

  test('displays percentage or value', async ({ page }) => {
    const value = page.locator('[data-testid="progress-circle"]');
    const text = await value.textContent();
    expect(text).toMatch(/\d/);
  });

  test('has accessible value attributes', async ({ page }) => {
    const progressbar = page.locator('[role="progressbar"], [data-testid="progress-circle"]');
    const count = await progressbar.count();
    if (count > 0) {
      const valuenow = await progressbar.first().getAttribute('aria-valuenow');
      expect(valuenow).toBeTruthy();
    }
  });

  test('renders SVG circle element', async ({ page }) => {
    const circle = page.locator('[data-testid="progress-circle"] svg, .gov-progress-circle svg');
    const count = await circle.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
