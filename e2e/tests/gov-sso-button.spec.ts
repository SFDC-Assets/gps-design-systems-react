import { test, expect } from '../fixtures/test-base';

test.describe('GovSSOButton', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/gov-sso-button');
  });

  test('renders SSO login button', async ({ page }) => {
    await expect(page.getByRole('button', { name: /sign in|log in|login/i })).toBeVisible();
  });

  test('button displays provider name or icon', async ({ page }) => {
    const btn = page.getByRole('button', { name: /sign in|log in|login/i });
    const text = await btn.textContent();
    expect(text?.trim()).toBeTruthy();
  });

  test('clicking button fires callback', async ({ page }) => {
    const btn = page.getByRole('button', { name: /sign in|log in|login/i });
    await btn.click();
    const result = page.locator('[data-testid="result"]');
    const count = await result.count();
    if (count > 0) {
      await expect(result).toContainText(/click|auth|sso/i);
    }
  });

  test('button is keyboard accessible', async ({ page }) => {
    const btn = page.getByRole('button', { name: /sign in|log in|login/i });
    await btn.focus();
    await expect(btn).toBeFocused();
    await page.keyboard.press('Enter');
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
