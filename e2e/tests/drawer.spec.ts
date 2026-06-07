import { test, expect } from '../fixtures/test-base';

test.describe('Drawer', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/drawer');
  });

  // -- Rendering ---------------------------------------------------------------

  test('drawer is closed on load', async ({ page }) => {
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('trigger button is visible', async ({ page }) => {
    await expect(page.getByRole('button', { name: /open drawer/i })).toBeVisible();
  });

  // -- Open/close --------------------------------------------------------------

  test('trigger button opens drawer', async ({ page }) => {
    await page.getByRole('button', { name: /open drawer/i }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
  });

  test('close button closes drawer', async ({ page }) => {
    await page.getByRole('button', { name: /open drawer/i }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('button', { name: /close/i }).click();
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('Escape closes drawer', async ({ page }) => {
    await page.getByRole('button', { name: /open drawer/i }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  // -- Focus management --------------------------------------------------------

  test('focus moves into drawer on open', async ({ page }) => {
    await page.getByRole('button', { name: /open drawer/i }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const focused = page.locator(':focus');
    const dialogHandle = await dialog.elementHandle();
    const focusedHandle = await focused.evaluateHandle((el) => el);
    const isInside = await page.evaluate(
      ([f, d]) => (d as Element)?.contains(f as Node) ?? false,
      [focusedHandle, dialogHandle]
    );
    expect(isInside).toBe(true);
  });

  test('Escape returns focus to trigger', async ({ page }) => {
    const trigger = page.getByRole('button', { name: /open drawer/i });
    await trigger.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();
    await expect(trigger).toBeFocused();
  });

  // -- Focus trap --------------------------------------------------------------

  test('Tab cycles within the drawer', async ({ page }) => {
    await page.getByRole('button', { name: /open drawer/i }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const focusable = dialog.locator(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    const count = await focusable.count();
    expect(count).toBeGreaterThanOrEqual(1);
    for (let i = 0; i < count + 2; i++) {
      await page.keyboard.press('Tab');
      const focused = page.locator(':focus');
      const dialogHandle = await dialog.elementHandle();
      const focusedHandle = await focused.evaluateHandle((el) => el);
      const isInside = await page.evaluate(
        ([f, d]) => (d as Element)?.contains(f as Node) ?? false,
        [focusedHandle, dialogHandle]
      );
      expect(isInside).toBe(true);
    }
  });

  // -- ARIA --------------------------------------------------------------------

  test('drawer has role="dialog" and aria-modal="true"', async ({ page, checkA11y }) => {
    await page.getByRole('button', { name: /open drawer/i }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toHaveAttribute('aria-modal', 'true');
    await checkA11y();
  });

  test('drawer is labelled by heading', async ({ page }) => {
    await page.getByRole('button', { name: /open drawer/i }).click();
    const dialog = page.getByRole('dialog');
    const labelledBy = await dialog.getAttribute('aria-labelledby');
    expect(labelledBy).toBeTruthy();
    await expect(page.locator(`#${labelledBy}`)).toBeVisible();
  });
});
