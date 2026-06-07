import { test, expect } from '../fixtures/test-base';

test.describe('Modal', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/modal');
  });

  // -- Rendering ---------------------------------------------------------------

  test('modal is not present in DOM when closed', async ({ page }) => {
    await expect(page.getByRole('dialog')).not.toBeAttached();
  });

  test('opens when trigger is clicked', async ({ page, checkA11y }) => {
    await page.getByRole('button', { name: 'Open modal' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await checkA11y();
  });

  // -- Focus management --------------------------------------------------------

  test('moves focus into the modal on open', async ({ page }) => {
    await page.getByRole('button', { name: 'Open modal' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const focused = page.locator(':focus');
    await expect(dialog).toContainText('Are you sure?');
    const focusedHandle = await focused.evaluateHandle((el) => el);
    const dialogHandle = await dialog.elementHandle();
    const isInside = await page.evaluate(
      ([f, d]) => d?.contains(f as Node) ?? false,
      [focusedHandle, dialogHandle]
    );
    expect(isInside).toBe(true);
  });

  test('returns focus to trigger after close', async ({ page }) => {
    const trigger = page.getByRole('button', { name: 'Open modal' });
    await trigger.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('button', { name: 'Close this window' }).click();
    await expect(page.getByRole('dialog')).not.toBeAttached();
    await expect(trigger).toBeFocused();
  });

  // -- Focus trap --------------------------------------------------------------

  test('Tab cycles focus within the modal', async ({ page }) => {
    await page.getByRole('button', { name: 'Open modal' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const buttons = dialog.getByRole('button');
    const count = await buttons.count();
    expect(count).toBeGreaterThanOrEqual(2);
    for (let i = 0; i < count + 2; i++) {
      await page.keyboard.press('Tab');
      const focused = page.locator(':focus');
      const dialogHandle = await dialog.elementHandle();
      const focusedHandle = await focused.evaluateHandle((el) => el);
      const isInside = await page.evaluate(
        ([f, d]) => d?.contains(f as Node) ?? false,
        [focusedHandle, dialogHandle]
      );
      expect(isInside).toBe(true);
    }
  });

  test('Shift+Tab cycles focus backwards within the modal', async ({ page }) => {
    await page.getByRole('button', { name: 'Open modal' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    for (let i = 0; i < 4; i++) {
      await page.keyboard.press('Shift+Tab');
      const focused = page.locator(':focus');
      const dialogHandle = await dialog.elementHandle();
      const focusedHandle = await focused.evaluateHandle((el) => el);
      const isInside = await page.evaluate(
        ([f, d]) => d?.contains(f as Node) ?? false,
        [focusedHandle, dialogHandle]
      );
      expect(isInside).toBe(true);
    }
  });

  // -- Dismissal ---------------------------------------------------------------

  test('Escape closes the modal', async ({ page }) => {
    await page.getByRole('button', { name: 'Open modal' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeAttached();
  });

  test('clicking the backdrop closes the modal', async ({ page }) => {
    await page.getByRole('button', { name: 'Open modal' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.locator('.usa-modal-overlay').click({ position: { x: 5, y: 5 } });
    await expect(page.getByRole('dialog')).not.toBeAttached();
  });

  test('close button dismisses the modal', async ({ page }) => {
    await page.getByRole('button', { name: 'Open modal' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('button', { name: 'Close this window' }).click();
    await expect(page.getByRole('dialog')).not.toBeAttached();
  });

  // -- Forced modal ------------------------------------------------------------

  test('forced modal has no close button', async ({ page }) => {
    await page.getByRole('button', { name: 'Open forced modal' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(
      page.getByRole('button', { name: 'Close this window' })
    ).not.toBeAttached();
  });

  test('Escape does not close a forced modal', async ({ page }) => {
    await page.getByRole('button', { name: 'Open forced modal' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeVisible();
  });

  test('backdrop click does not close a forced modal', async ({ page }) => {
    await page.getByRole('button', { name: 'Open forced modal' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.locator('.usa-modal-overlay').click({ position: { x: 5, y: 5 } });
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('button', { name: 'Stay logged in' }).click();
  });

  // -- ARIA --------------------------------------------------------------------

  test('dialog has role="dialog" and aria-modal="true"', async ({ page }) => {
    await page.getByRole('button', { name: 'Open modal' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toHaveAttribute('aria-modal', 'true');
  });

  test('dialog is labelled by its heading', async ({ page }) => {
    await page.getByRole('button', { name: 'Open modal' }).click();
    const dialog = page.getByRole('dialog');
    const labelledBy = await dialog.getAttribute('aria-labelledby');
    expect(labelledBy).toBeTruthy();
    const heading = page.locator(`#${labelledBy}`);
    await expect(heading).toHaveText('Are you sure?');
  });
});
