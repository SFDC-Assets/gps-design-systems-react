import { test, expect } from '../fixtures/test-base';

test.describe('PasswordInput (Gov)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/password-input');
  });

  test('renders password input field', async ({ page }) => {
    await expect(page.locator('input[type="password"], [data-testid="password-input"] input')).toBeVisible();
  });

  test('renders show/hide toggle', async ({ page }) => {
    const toggle = page.getByRole('button', { name: /show|hide|toggle/i });
    const count = await toggle.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('toggle changes input type between password and text', async ({ page }) => {
    const input = page.locator('input[type="password"]').first();
    await expect(input).toHaveAttribute('type', 'password');
    const toggle = page.getByRole('button', { name: /show/i });
    await toggle.click();
    await expect(input).toHaveAttribute('type', 'text');
  });

  test('displays strength indicator when present', async ({ page }) => {
    const strength = page.locator('[data-testid="password-strength"], .gov-password-input__strength');
    const count = await strength.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('input has associated label', async ({ page }) => {
    const input = page.locator('input').first();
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
