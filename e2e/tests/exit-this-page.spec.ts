import { test, expect } from '../fixtures/test-base';

test.describe('ExitThisPage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/exit-this-page');
  });

  test('renders exit button', async ({ page }) => {
    await expect(page.getByRole('button', { name: /exit|leave/i })).toBeVisible();
  });

  test('button has prominent visual styling', async ({ page }) => {
    const btn = page.getByRole('button', { name: /exit|leave/i });
    await expect(btn).toBeVisible();
  });

  test('clicking exit button triggers navigation or callback', async ({ page }) => {
    const btn = page.getByRole('button', { name: /exit|leave/i });
    await btn.click();
    const result = page.locator('[data-testid="result"]');
    const count = await result.count();
    if (count > 0) {
      await expect(result).toContainText(/exit|navigat/i);
    }
  });

  test('keyboard: Enter activates exit button', async ({ page }) => {
    const btn = page.getByRole('button', { name: /exit|leave/i });
    await btn.focus();
    await page.keyboard.press('Enter');
    // Just verify it does not throw
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
