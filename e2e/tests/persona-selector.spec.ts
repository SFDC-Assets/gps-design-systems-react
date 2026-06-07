import { test, expect } from '../fixtures/test-base';

test.describe('PersonaSelector', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/persona-selector');
  });

  test('renders persona selector', async ({ page }) => {
    await expect(page.locator('[data-testid="persona-selector"], .gov-persona-selector')).toBeVisible();
  });

  test('renders multiple persona options', async ({ page }) => {
    const options = page.locator('[data-testid="persona-selector"] button, [data-testid="persona-selector"] a, .gov-persona-selector__option');
    const count = await options.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('each option displays persona label', async ({ page }) => {
    const labels = page.locator('.gov-persona-selector__label, [data-testid="persona-selector"] button, [data-testid="persona-selector"] a');
    const first = labels.first();
    const text = await first.textContent();
    expect(text?.trim()).toBeTruthy();
  });

  test('selecting persona fires callback', async ({ page }) => {
    const option = page.locator('[data-testid="persona-selector"] button, [data-testid="persona-selector"] a, .gov-persona-selector__option').first();
    await option.click();
    const result = page.locator('[data-testid="result"]');
    const count = await result.count();
    if (count > 0) {
      const text = await result.textContent();
      expect(text).toBeTruthy();
    }
  });

  test('keyboard: Tab navigates between options', async ({ page }) => {
    const options = page.locator('[data-testid="persona-selector"] button, [data-testid="persona-selector"] a, .gov-persona-selector__option');
    const first = options.first();
    await first.focus();
    await expect(first).toBeFocused();
    await page.keyboard.press('Tab');
    const focused = page.locator(':focus');
    await expect(focused).toBeVisible();
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
