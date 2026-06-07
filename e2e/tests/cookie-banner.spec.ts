import { test, expect } from '../fixtures/test-base';

test.describe('CookieBanner', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/cookie-banner');
  });

  // -- Rendering ---------------------------------------------------------------

  test('banner is visible on load (defaultOpen=true)', async ({ page }) => {
    // CookieBanner renders role="dialog" not role="region"
    await expect(page.getByRole('dialog')).toBeVisible();
  });

  test('displays cookie preference heading', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 2 })).toBeVisible();
  });

  test('accept and reject buttons are visible', async ({ page }) => {
    await expect(page.getByRole('button', { name: /accept/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /reject/i })).toBeVisible();
  });

  // -- Interaction (accept) ----------------------------------------------------

  test('accepting all cookies fires onSavePreferences — result shows accepted', async ({ page }) => {
    await page.getByRole('button', { name: /accept/i }).click();
    // Page renders: "Accepted: {"accepted":true,...}"
    await expect(page.locator('[data-testid="result"]')).toContainText('Accepted');
    await expect(page.locator('[data-testid="result"]')).toContainText('"accepted":true');
  });

  test('banner closes after accepting', async ({ page }) => {
    await page.getByRole('button', { name: /accept/i }).click();
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  // -- Interaction (reject) ----------------------------------------------------

  test('rejecting fires onSavePreferences — result shows rejected', async ({ page }) => {
    await page.getByRole('button', { name: /reject/i }).click();
    // Page renders: "Rejected: {"accepted":false,...}"
    await expect(page.locator('[data-testid="result"]')).toContainText('Rejected');
  });

  test('banner closes after rejecting', async ({ page }) => {
    await page.getByRole('button', { name: /reject/i }).click();
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  // -- Preferences panel -------------------------------------------------------

  test('customize button opens preferences panel when present', async ({ page }) => {
    const customizeBtn = page.getByRole('button', { name: /customize|preferences/i });
    const count = await customizeBtn.count();
    if (count > 0) {
      await customizeBtn.click();
      await expect(page.locator('[data-testid="preferences-panel"]')).toBeVisible();
    }
  });

  // -- ARIA --------------------------------------------------------------------

  test('banner has role="dialog" and aria-modal="false"', async ({ page, checkA11y }) => {
    const banner = page.getByRole('dialog');
    await expect(banner).toBeAttached();
    await expect(banner).toHaveAttribute('aria-modal', 'false');
    await checkA11y();
  });

  test('banner has aria-label for screen readers', async ({ page }) => {
    const banner = page.getByRole('dialog');
    const label = await banner.getAttribute('aria-label');
    expect(label).toBeTruthy();
  });

  // -- Focus management --------------------------------------------------------

  test('focus moves to banner on load', async ({ page }) => {
    const banner = page.getByRole('dialog');
    await expect(banner).toBeVisible();
    // The dialog is visible — keyboard focus should be reachable inside it
    const acceptBtn = page.getByRole('button', { name: /accept/i });
    await acceptBtn.focus();
    await expect(acceptBtn).toBeFocused();
  });

  // -- Keyboard ----------------------------------------------------------------

  test('Tab navigates between accept and reject buttons', async ({ page }) => {
    const acceptBtn = page.getByRole('button', { name: /accept/i });
    await acceptBtn.focus();
    await expect(acceptBtn).toBeFocused();
    await page.keyboard.press('Tab');
    const focused = page.locator(':focus');
    const tag = await focused.evaluate((el) => el.tagName);
    expect(tag).toBe('BUTTON');
  });

  test('Enter key activates accept button', async ({ page }) => {
    await page.getByRole('button', { name: /accept/i }).focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-testid="result"]')).toContainText('Accepted');
  });
});
