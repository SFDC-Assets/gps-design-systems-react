import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioSummaryList', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/summary-list');
  });

  test('renders ontario-summary-list custom element', async ({ page }) => {
    await expect(page.locator('ontario-summary-list').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toHaveText('Summary List');
  });

  test('page contains at least one ontario-summary-list element', async ({ page }) => {
    const count = await page.locator('ontario-summary-list').count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('ontario-summary-list element is attached to the DOM', async ({ page }) => {
    const el = page.locator('ontario-summary-list').first();
    await expect(el).toBeAttached();
  });

  test('page does not show an error state', async ({ page }) => {
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('ontario-summary-list').first()).toBeVisible();
  });
});
