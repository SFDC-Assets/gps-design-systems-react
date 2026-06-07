import { test, expect } from '../fixtures/test-base';

test.describe('Toggletip', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/toggletip');
  });

  // -- Rendering ---------------------------------------------------------------

  test('trigger button is present', async ({ page }) => {
    await expect(page.getByRole('button').first()).toBeVisible();
  });

  test('panel is hidden on load (aria-live region empty)', async ({ page }) => {
    const panel = page.locator('[aria-live="polite"], [role="status"]').first();
    const text = await panel.textContent();
    expect(text?.trim()).toBe('');
  });

  // -- Interaction (open) ------------------------------------------------------

  test('click opens panel and content is visible', async ({ page }) => {
    await page.getByRole('button').first().click();
    const panel = page.locator('[aria-live="polite"], [role="status"]').first();
    await expect(panel).not.toHaveText('');
  });

  // -- Interaction (close) -----------------------------------------------------

  test('second click closes panel', async ({ page }) => {
    const trigger = page.getByRole('button').first();
    await trigger.click();
    const panel = page.locator('[aria-live="polite"], [role="status"]').first();
    await expect(panel).not.toHaveText('');
    await trigger.click();
    await expect(panel).toHaveText('');
  });

  test('Escape closes panel', async ({ page }) => {
    await page.getByRole('button').first().click();
    const panel = page.locator('[aria-live="polite"], [role="status"]').first();
    await expect(panel).not.toHaveText('');
    await page.keyboard.press('Escape');
    await expect(panel).toHaveText('');
  });

  test('Escape returns focus to trigger', async ({ page }) => {
    const trigger = page.getByRole('button').first();
    await trigger.click();
    await page.keyboard.press('Escape');
    await expect(trigger).toBeFocused();
  });

  // -- ARIA --------------------------------------------------------------------

  test('trigger has aria-expanded attribute', async ({ page, checkA11y }) => {
    const trigger = page.getByRole('button').first();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await checkA11y();
  });

  test('panel is an aria-live region', async ({ page }) => {
    const panel = page.locator('[aria-live="polite"], [role="status"]').first();
    await expect(panel).toBeAttached();
  });

  // -- Keyboard ----------------------------------------------------------------

  test('Enter opens the toggletip', async ({ page }) => {
    const trigger = page.getByRole('button').first();
    await trigger.focus();
    await page.keyboard.press('Enter');
    const panel = page.locator('[aria-live="polite"], [role="status"]').first();
    await expect(panel).not.toHaveText('');
  });

  test('Space opens the toggletip', async ({ page }) => {
    const trigger = page.getByRole('button').first();
    await trigger.focus();
    await page.keyboard.press('Space');
    const panel = page.locator('[aria-live="polite"], [role="status"]').first();
    await expect(panel).not.toHaveText('');
  });
});
