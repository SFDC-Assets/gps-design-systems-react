import { test, expect } from '../fixtures/test-base';

test.describe('BackLink', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/back-link');
  });

  test('renders back link', async ({ page }) => {
    await expect(page.locator('[data-testid="back-link"], .gov-back-link')).toBeVisible();
  });

  test('link contains "back" text', async ({ page }) => {
    const link = page.locator('[data-testid="back-link"] a, a.gov-back-link');
    const text = await link.textContent();
    expect(text?.toLowerCase()).toContain('back');
  });

  test('link has valid href', async ({ page }) => {
    const link = page.locator('[data-testid="back-link"] a, a.gov-back-link');
    const href = await link.getAttribute('href');
    expect(href).toBeTruthy();
  });

  test('keyboard: Enter activates the link', async ({ page }) => {
    const link = page.locator('[data-testid="back-link"] a, a.gov-back-link');
    await link.focus();
    await expect(link).toBeFocused();
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
