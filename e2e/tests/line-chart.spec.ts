import { test, expect } from '../fixtures/test-base';

test.describe('LineChart', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/line-chart');
  });

  test('renders chart container', async ({ page }) => {
    await expect(page.locator('[data-testid="line-chart"], .gov-line-chart')).toBeVisible();
  });

  test('renders line/path elements', async ({ page }) => {
    const lines = page.locator('[data-testid="line-chart"] path, [data-testid="line-chart"] polyline, .gov-line-chart__line');
    const count = await lines.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('displays axis labels', async ({ page }) => {
    const labels = page.locator('[data-testid="line-chart"] text, .gov-line-chart__label');
    const count = await labels.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('chart has accessible label', async ({ page }) => {
    const chart = page.locator('[data-testid="line-chart"], .gov-line-chart');
    const label = await chart.getAttribute('aria-label') ?? await chart.getAttribute('aria-labelledby');
    expect(label).toBeTruthy();
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
