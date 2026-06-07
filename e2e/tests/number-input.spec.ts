import { test, expect } from '../fixtures/test-base';

test.describe('NumberInput', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/number-input');
  });

  test('renders number input', async ({ page }) => {
    await expect(page.locator('input[type="number"], [data-testid="number-input"] input')).toBeVisible();
  });

  test('renders increment/decrement buttons', async ({ page }) => {
    const buttons = page.locator('[data-testid="number-input"] button, .gov-number-input button');
    const count = await buttons.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('clicking increment increases value', async ({ page }) => {
    const input = page.locator('input[type="number"], [data-testid="number-input"] input').first();
    const initialValue = await input.inputValue();
    const incBtn = page.getByRole('button', { name: /increase|increment|\+/i });
    await incBtn.click();
    const newValue = await input.inputValue();
    expect(Number(newValue)).toBeGreaterThan(Number(initialValue));
  });

  test('clicking decrement decreases value', async ({ page }) => {
    const input = page.locator('input[type="number"], [data-testid="number-input"] input').first();
    // Set a starting value first
    const incBtn = page.getByRole('button', { name: /increase|increment|\+/i });
    await incBtn.click();
    await incBtn.click();
    const midValue = await input.inputValue();
    const decBtn = page.getByRole('button', { name: /decrease|decrement|\-/i });
    await decBtn.click();
    const newValue = await input.inputValue();
    expect(Number(newValue)).toBeLessThan(Number(midValue));
  });

  test('typing directly updates value', async ({ page }) => {
    const input = page.locator('input[type="number"], [data-testid="number-input"] input').first();
    await input.fill('42');
    const value = await input.inputValue();
    expect(value).toBe('42');
  });

  test('input has associated label', async ({ page }) => {
    const input = page.locator('input[type="number"], [data-testid="number-input"] input').first();
    const id = await input.getAttribute('id');
    if (id) {
      const label = page.locator(`label[for="${id}"]`);
      await expect(label).toBeAttached();
    }
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
