import { test, expect } from '../fixtures/test-base';

test.describe('DateModified', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/date-modified');
  });

  test('renders date modified element', async ({ page }) => {
    await expect(page.locator('[data-testid="date-modified"], .gov-date-modified')).toBeVisible();
  });

  test('displays a date value', async ({ page }) => {
    const dateEl = page.locator('[data-testid="date-modified"] time, .gov-date-modified time, [data-testid="date-modified"]');
    const text = await dateEl.first().textContent();
    expect(text).toBeTruthy();
  });

  test('time element has datetime attribute when present', async ({ page }) => {
    const time = page.locator('[data-testid="date-modified"] time, .gov-date-modified time');
    const count = await time.count();
    if (count > 0) {
      const datetime = await time.first().getAttribute('datetime');
      expect(datetime).toBeTruthy();
    }
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
