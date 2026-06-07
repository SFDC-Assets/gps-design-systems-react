import { test, expect } from '../fixtures/test-base';

test.describe('LanguageSelector', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/language-selector');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders language selector button', async ({ page }) => {
    await expect(page.getByRole('button', { name: /language/i })).toBeVisible();
  });

  test('dropdown is hidden initially', async ({ page }) => {
    const dropdown = page.locator('.usa-language__submenu');
    await expect(dropdown).not.toBeVisible();
  });

  // -- Interaction -------------------------------------------------------------

  test('clicking button opens language dropdown', async ({ page }) => {
    await page.getByRole('button', { name: /language/i }).click();
    const dropdown = page.locator('.usa-language__submenu');
    await expect(dropdown).toBeVisible();
  });

  test('clicking button again closes dropdown', async ({ page }) => {
    const btn = page.getByRole('button', { name: /language/i });
    await btn.click();
    await expect(page.locator('.usa-language__submenu')).toBeVisible();
    await btn.click();
    await expect(page.locator('.usa-language__submenu')).not.toBeVisible();
  });

  test('selecting a language fires onLanguageChange', async ({ page }) => {
    await page.getByRole('button', { name: /language/i }).click();
    const langLink = page.locator('.usa-language__submenu a').first();
    await langLink.click();
    await expect(page.locator('[data-testid="result"]')).not.toHaveText('');
  });

  // -- ARIA --------------------------------------------------------------------

  test('button has aria-expanded attribute', async ({ page, checkA11y }) => {
    const btn = page.getByRole('button', { name: /language/i });
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
    await checkA11y();
  });

  // -- Keyboard ----------------------------------------------------------------

  test('Escape closes the dropdown', async ({ page }) => {
    await page.getByRole('button', { name: /language/i }).click();
    await expect(page.locator('.usa-language__submenu')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.usa-language__submenu')).not.toBeVisible();
  });

  // -- Language attributes -----------------------------------------------------

  test('language options have lang attributes', async ({ page }) => {
    await page.getByRole('button', { name: /language/i }).click();
    const links = page.locator('.usa-language__submenu a');
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(1);
    const lang = await links.first().getAttribute('lang');
    expect(lang).toBeTruthy();
  });
});
