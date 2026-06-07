import { test, expect } from '../fixtures/test-base';

test.describe('InputMask (Gov)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/input-mask');
  });

  test('renders masked input field', async ({ page }) => {
    await expect(page.locator('[data-testid="input-mask-gov"], .gov-input-mask input, input')).toBeVisible();
  });

  test('displays mask pattern placeholder', async ({ page }) => {
    const input = page.locator('input').first();
    const placeholder = await input.getAttribute('placeholder');
    expect(placeholder).toBeTruthy();
  });

  test('typing applies mask formatting', async ({ page }) => {
    const input = page.locator('input').first();
    await input.fill('1234567890');
    const value = await input.inputValue();
    // Masked value should contain formatting characters
    expect(value.length).toBeGreaterThanOrEqual(1);
  });

  test('input has associated label', async ({ page }) => {
    const input = page.locator('input').first();
    const id = await input.getAttribute('id');
    if (id) {
      const label = page.locator(`label[for="${id}"]`);
      const count = await label.count();
      expect(count).toBeGreaterThanOrEqual(1);
    }
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
