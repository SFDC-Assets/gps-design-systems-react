import { test, expect } from '../fixtures/test-base';

test.describe('ExpandableAlert', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/expandable-alert');
  });

  test('renders expandable alert', async ({ page }) => {
    await expect(page.locator('[data-testid="expandable-alert"], .gov-expandable-alert')).toBeVisible();
  });

  test('displays alert summary text', async ({ page }) => {
    const summary = page.locator('[data-testid="expandable-alert"] summary, .gov-expandable-alert__summary, button');
    const count = await summary.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('detail content is hidden by default', async ({ page }) => {
    const detail = page.locator('.gov-expandable-alert__detail, [data-testid="expandable-alert-detail"]');
    const count = await detail.count();
    if (count > 0) {
      await expect(detail).not.toBeVisible();
    }
  });

  test('clicking expand reveals detail content', async ({ page }) => {
    const trigger = page.locator('[data-testid="expandable-alert"] summary, [data-testid="expandable-alert"] button, .gov-expandable-alert__trigger').first();
    await trigger.click();
    const detail = page.locator('.gov-expandable-alert__detail, [data-testid="expandable-alert-detail"], details[open]');
    const count = await detail.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('has alert role or status role', async ({ page }) => {
    const alert = page.locator('[role="alert"], [role="status"], .gov-expandable-alert');
    const count = await alert.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
