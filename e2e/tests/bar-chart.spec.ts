import { test, expect } from '../fixtures/test-base';

test.describe('BarChart', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/bar-chart');
  });

  test('renders chart container', async ({ page }) => {
    await expect(page.locator('[data-testid="bar-chart"], .gov-bar-chart')).toBeVisible();
  });

  test('renders bar elements', async ({ page }) => {
    const bars = page.locator('[data-testid="bar-chart"] rect, .gov-bar-chart__bar, [role="img"]');
    const count = await bars.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('displays axis labels', async ({ page }) => {
    const labels = page.locator('[data-testid="bar-chart"] text, .gov-bar-chart__label');
    const count = await labels.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('chart has accessible label', async ({ page }) => {
    const chart = page.locator('[data-testid="bar-chart"], .gov-bar-chart');
    const label = await chart.getAttribute('aria-label') ?? await chart.getAttribute('aria-labelledby');
    expect(label).toBeTruthy();
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
