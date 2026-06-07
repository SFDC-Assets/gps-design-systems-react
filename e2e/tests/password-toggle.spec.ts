import { test, expect } from '../fixtures/test-base';

test.describe('PasswordToggle', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/password-toggle');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders password input field', async ({ page }) => {
    await expect(page.locator('input[type="password"], input[type="text"]').first()).toBeVisible();
  });

  test('renders show/hide toggle button', async ({ page }) => {
    await expect(page.getByRole('button', { name: /show|hide/i })).toBeVisible();
  });

  // -- Interaction -------------------------------------------------------------

  test('clicking toggle shows password as text', async ({ page }) => {
    const input = page.locator('.usa-input, input').first();
    await expect(input).toHaveAttribute('type', 'password');
    await page.getByRole('button', { name: /show/i }).click();
    await expect(input).toHaveAttribute('type', 'text');
  });

  test('clicking toggle again hides password', async ({ page }) => {
    const input = page.locator('.usa-input, input').first();
    await page.getByRole('button', { name: /show/i }).click();
    await expect(input).toHaveAttribute('type', 'text');
    await page.getByRole('button', { name: /hide/i }).click();
    await expect(input).toHaveAttribute('type', 'password');
  });

  // -- Keyboard ----------------------------------------------------------------

  test('toggle is keyboard accessible', async ({ page }) => {
    const toggle = page.getByRole('button', { name: /show/i });
    await toggle.focus();
    await expect(toggle).toBeFocused();
    await page.keyboard.press('Enter');
    const input = page.locator('.usa-input, input').first();
    await expect(input).toHaveAttribute('type', 'text');
  });

  // -- ARIA --------------------------------------------------------------------

  test('toggle button has appropriate aria-label', async ({ page }) => {
    const toggle = page.getByRole('button', { name: /show|hide/i });
    const label = await toggle.getAttribute('aria-label') ?? await toggle.textContent();
    expect(label).toBeTruthy();
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
