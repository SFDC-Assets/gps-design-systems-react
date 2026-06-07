import { test, expect } from '../fixtures/test-base';

test.describe('IntakeFlyout', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/intake-flyout');
  });

  test('renders trigger button', async ({ page }) => {
    await expect(page.getByRole('button', { name: /start|begin|apply|open/i })).toBeVisible();
  });

  test('flyout panel is hidden by default', async ({ page }) => {
    const panel = page.locator('[data-testid="intake-flyout-panel"], .gov-intake-flyout__panel');
    const count = await panel.count();
    if (count > 0) {
      await expect(panel).not.toBeVisible();
    }
  });

  test('clicking trigger opens flyout', async ({ page }) => {
    const btn = page.getByRole('button', { name: /start|begin|apply|open/i });
    await btn.click();
    const panel = page.locator('[data-testid="intake-flyout-panel"], .gov-intake-flyout__panel, [role="dialog"]');
    await expect(panel.first()).toBeVisible();
  });

  test('flyout contains form elements', async ({ page }) => {
    const btn = page.getByRole('button', { name: /start|begin|apply|open/i });
    await btn.click();
    const inputs = page.locator('[role="dialog"] input, [data-testid="intake-flyout-panel"] input, .gov-intake-flyout__panel input');
    const count = await inputs.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('close button dismisses flyout', async ({ page }) => {
    const btn = page.getByRole('button', { name: /start|begin|apply|open/i });
    await btn.click();
    const closeBtn = page.getByRole('button', { name: /close|cancel|dismiss/i });
    await closeBtn.click();
    const panel = page.locator('[data-testid="intake-flyout-panel"], .gov-intake-flyout__panel, [role="dialog"]');
    const count = await panel.count();
    if (count > 0) {
      await expect(panel.first()).not.toBeVisible();
    }
  });

  test('Escape closes flyout', async ({ page }) => {
    const btn = page.getByRole('button', { name: /start|begin|apply|open/i });
    await btn.click();
    await page.keyboard.press('Escape');
    const panel = page.locator('[role="dialog"]');
    const count = await panel.count();
    if (count > 0) {
      await expect(panel.first()).not.toBeVisible();
    }
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    const btn = page.getByRole('button', { name: /start|begin|apply|open/i });
    await btn.click();
    await checkA11y();
  });
});
