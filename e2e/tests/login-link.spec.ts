import { test, expect } from '../fixtures/test-base';

test.describe('LoginLink', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/login-link');
  });

  test('renders login link', async ({ page }) => {
    await expect(page.locator('[data-testid="login-link"], .gov-login-link, a:has-text("Log in"), a:has-text("Sign in")')).toBeVisible();
  });

  test('link has valid href', async ({ page }) => {
    const link = page.locator('[data-testid="login-link"] a, a.gov-login-link, a:has-text("Log in"), a:has-text("Sign in")').first();
    const href = await link.getAttribute('href');
    expect(href).toBeTruthy();
  });

  test('link text indicates login action', async ({ page }) => {
    const link = page.locator('[data-testid="login-link"], .gov-login-link, a:has-text("Log in"), a:has-text("Sign in")').first();
    const text = await link.textContent();
    expect(text?.toLowerCase()).toMatch(/log in|sign in|login/);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
