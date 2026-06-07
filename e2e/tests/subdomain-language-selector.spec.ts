import { test, expect } from '../fixtures/test-base';

test.describe('SubdomainLanguageSelector', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/subdomain-language-selector');
  });

  // -- Rendering ---------------------------------------------------------------

  test('trigger button is visible', async ({ page }) => {
    await expect(page.getByRole('button', { name: /language/i })).toBeVisible();
  });

  test('trigger button has aria-expanded=false initially', async ({ page }) => {
    const btn = page.getByRole('button', { name: /language/i });
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
  });

  // -- Open/close --------------------------------------------------------------

  test('click opens dropdown and sets aria-expanded=true', async ({ page }) => {
    const btn = page.getByRole('button', { name: /language/i });
    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
  });

  test('language options are visible when open', async ({ page }) => {
    await page.getByRole('button', { name: /language/i }).click();
    const options = page.locator('[role="listbox"] [role="option"], [role="menu"] [role="menuitem"], ul li a');
    await expect(options.first()).toBeVisible();
  });

  test('Escape closes dropdown', async ({ page }) => {
    const btn = page.getByRole('button', { name: /language/i });
    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
  });

  test('Escape returns focus to trigger', async ({ page }) => {
    const btn = page.getByRole('button', { name: /language/i });
    await btn.click();
    await page.keyboard.press('Escape');
    await expect(btn).toBeFocused();
  });

  // -- Language attributes -----------------------------------------------------

  test('language options have lang attributes', async ({ page }) => {
    await page.getByRole('button', { name: /language/i }).click();
    const options = page.locator('[lang]');
    const count = await options.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('current language has aria-selected=true or aria-current', async ({ page }) => {
    await page.getByRole('button', { name: /language/i }).click();
    const current = page.locator('[aria-selected="true"], [aria-current="true"]');
    await expect(current).toBeAttached();
  });

  // -- Selection ---------------------------------------------------------------

  test('selecting a language fires onChange', async ({ page }) => {
    await page.getByRole('button', { name: /language/i }).click();
    const options = page.locator('[lang]').filter({ has: page.locator('a, button') });
    const count = await options.count();
    if (count > 0) {
      await options.first().click();
    } else {
      const links = page.locator('ul li a, [role="option"]');
      await links.first().click();
    }
    await expect(page.locator('[data-testid="result"]')).not.toHaveText('');
  });

  // -- ARIA --------------------------------------------------------------------

  test('dropdown has accessible name', async ({ page, checkA11y }) => {
    await page.getByRole('button', { name: /language/i }).click();
    await checkA11y();
  });
});
