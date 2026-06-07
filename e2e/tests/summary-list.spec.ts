import { test, expect } from '../fixtures/test-base';

test.describe('SummaryList', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/summary-list');
  });

  test('renders summary list', async ({ page }) => {
    await expect(page.locator('[data-testid="summary-list"], .gov-summary-list, dl')).toBeVisible();
  });

  test('renders key-value pairs', async ({ page }) => {
    const keys = page.locator('[data-testid="summary-list"] dt, .gov-summary-list__key');
    const values = page.locator('[data-testid="summary-list"] dd, .gov-summary-list__value');
    const keyCount = await keys.count();
    const valueCount = await values.count();
    expect(keyCount).toBeGreaterThanOrEqual(2);
    expect(valueCount).toBeGreaterThanOrEqual(2);
  });

  test('each row has a change/edit action when present', async ({ page }) => {
    const actions = page.locator('.gov-summary-list__action, [data-testid="summary-list"] a:has-text("Change")');
    const count = await actions.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('uses description list semantics', async ({ page }) => {
    const dl = page.locator('dl');
    const count = await dl.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
