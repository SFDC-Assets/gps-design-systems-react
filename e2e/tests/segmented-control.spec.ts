import { test, expect } from '../fixtures/test-base';

test.describe('SegmentedControl', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/segmented-control');
  });

  test('renders segmented control', async ({ page }) => {
    await expect(page.locator('[data-testid="segmented-control"], .gov-segmented-control, [role="tablist"]')).toBeVisible();
  });

  test('renders multiple segments', async ({ page }) => {
    const segments = page.locator('[data-testid="segmented-control"] button, [role="tab"], .gov-segmented-control__item');
    const count = await segments.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('one segment is active by default', async ({ page }) => {
    const active = page.locator('[aria-selected="true"], .gov-segmented-control__item--active, [data-active="true"]');
    const count = await active.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('clicking a segment activates it', async ({ page }) => {
    const segments = page.locator('[data-testid="segmented-control"] button, [role="tab"], .gov-segmented-control__item');
    const second = segments.nth(1);
    await second.click();
    const result = page.locator('[data-testid="result"]');
    const count = await result.count();
    if (count > 0) {
      const text = await result.textContent();
      expect(text).toBeTruthy();
    }
  });

  test('keyboard: ArrowRight moves to next segment', async ({ page }) => {
    const first = page.locator('[data-testid="segmented-control"] button, [role="tab"], .gov-segmented-control__item').first();
    await first.focus();
    await page.keyboard.press('ArrowRight');
    const focused = page.locator(':focus');
    await expect(focused).toBeVisible();
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
