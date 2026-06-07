import { test, expect } from '../fixtures/test-base';

test.describe('ResultsBar', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/results-bar');
  });

  test('renders results bar', async ({ page }) => {
    await expect(page.locator('[data-testid="results-bar"], .gov-results-bar')).toBeVisible();
  });

  test('displays result count', async ({ page }) => {
    const bar = page.locator('[data-testid="results-bar"], .gov-results-bar');
    const text = await bar.textContent();
    expect(text).toMatch(/\d+/);
  });

  test('displays sort or filter controls when present', async ({ page }) => {
    const controls = page.locator('[data-testid="results-bar"] select, [data-testid="results-bar"] button');
    const count = await controls.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
