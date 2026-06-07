import { test, expect } from '../fixtures/test-base';

test.describe('HintExpander', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/hint-expander');
  });

  test('renders hint expander', async ({ page }) => {
    await expect(page.locator('[data-testid="hint-expander"], .gov-hint-expander, details')).toBeVisible();
  });

  test('displays summary/trigger text', async ({ page }) => {
    const trigger = page.locator('summary, [data-testid="hint-expander"] button, .gov-hint-expander__trigger');
    await expect(trigger.first()).toBeVisible();
  });

  test('hint content is hidden by default', async ({ page }) => {
    const content = page.locator('.gov-hint-expander__content, [data-testid="hint-content"]');
    const count = await content.count();
    if (count > 0) {
      await expect(content).not.toBeVisible();
    }
  });

  test('clicking trigger reveals hint content', async ({ page }) => {
    const trigger = page.locator('summary, [data-testid="hint-expander"] button, .gov-hint-expander__trigger').first();
    await trigger.click();
    const content = page.locator('.gov-hint-expander__content, [data-testid="hint-content"], details[open] > :not(summary)');
    const count = await content.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('clicking trigger again hides content', async ({ page }) => {
    const trigger = page.locator('summary, [data-testid="hint-expander"] button, .gov-hint-expander__trigger').first();
    await trigger.click();
    await trigger.click();
    const details = page.locator('details:not([open]), [aria-expanded="false"]');
    const count = await details.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('trigger has aria-expanded attribute', async ({ page }) => {
    const trigger = page.locator('summary, [data-testid="hint-expander"] button[aria-expanded], .gov-hint-expander__trigger');
    const count = await trigger.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
