import { test, expect } from '../fixtures/test-base';

test.describe('PieChart', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/pie-chart');
  });

  test('renders chart container', async ({ page }) => {
    await expect(page.locator('[data-testid="pie-chart"], .gov-pie-chart')).toBeVisible();
  });

  test('renders pie segments', async ({ page }) => {
    const segments = page.locator('[data-testid="pie-chart"] path, [data-testid="pie-chart"] circle, .gov-pie-chart__segment');
    const count = await segments.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('displays legend or labels', async ({ page }) => {
    const legend = page.locator('[data-testid="pie-chart"] text, .gov-pie-chart__legend');
    const count = await legend.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('chart has accessible label', async ({ page }) => {
    const chart = page.locator('[data-testid="pie-chart"], .gov-pie-chart');
    const label = await chart.getAttribute('aria-label') ?? await chart.getAttribute('aria-labelledby');
    expect(label).toBeTruthy();
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
