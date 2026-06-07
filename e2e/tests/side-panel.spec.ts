import { test, expect } from '../fixtures/test-base';

test.describe('SidePanel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/side-panel');
  });

  // -- Rendering ---------------------------------------------------------------

  test('@uswds panel is not visible initially', async ({ page }) => {
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('panel becomes visible after trigger click', async ({ page }) => {
    await page.getByRole('button', { name: 'Open right panel' }).click();
    await expect(page.getByRole('dialog', { name: 'Panel heading' })).toBeVisible();
  });

  test('@uswds panel has heading text', async ({ page }) => {
    await page.getByRole('button', { name: 'Open right panel' }).click();
    const dialog = page.getByRole('dialog', { name: 'Panel heading' });
    await expect(dialog).toContainText('Panel heading');
  });

  test('@uswds panel has a close button', async ({ page }) => {
    await page.getByRole('button', { name: 'Open right panel' }).click();
    await expect(
      page.getByRole('button', { name: 'Close panel' })
    ).toBeVisible();
  });

  // -- ARIA --------------------------------------------------------------------

  test('@uswds panel has role="dialog" and aria-modal="true"', async ({ page }) => {
    await page.getByRole('button', { name: 'Open right panel' }).click();
    const dialog = page.getByRole('dialog', { name: 'Panel heading' });
    await expect(dialog).toHaveAttribute('role', 'dialog');
    await expect(dialog).toHaveAttribute('aria-modal', 'true');
  });

  test('@uswds panel is labelled by its heading', async ({ page }) => {
    await page.getByRole('button', { name: 'Open right panel' }).click();
    const dialog = page.locator('[role="dialog"]').first();
    const labelledBy = await dialog.getAttribute('aria-labelledby');
    expect(labelledBy).toBeTruthy();
    const heading = page.locator(`#${labelledBy}`);
    await expect(heading).toHaveText('Panel heading');
  });

  test('@uswds side-panel class is applied', async ({ page }) => {
    await page.getByRole('button', { name: 'Open right panel' }).click();
    await expect(page.locator('.usa-side-panel--right')).toBeVisible();
  });

  // -- Focus management --------------------------------------------------------

  test('focus moves into the panel on open', async ({ page }) => {
    await page.getByRole('button', { name: 'Open right panel' }).click();
    const dialog = page.getByRole('dialog', { name: 'Panel heading' });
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

  test('focus returns to trigger button after close via close button', async ({ page }) => {
    const trigger = page.getByRole('button', { name: 'Open right panel' });
    await trigger.click();
    await expect(page.getByRole('dialog', { name: 'Panel heading' })).toBeVisible();
    await page.getByRole('button', { name: 'Close panel' }).click();
    await expect(page.getByRole('dialog')).not.toBeVisible();
    await expect(trigger).toBeFocused();
  });

  test('focus returns to trigger button after Escape', async ({ page }) => {
    const trigger = page.getByRole('button', { name: 'Open right panel' });
    await trigger.click();
    await expect(page.getByRole('dialog', { name: 'Panel heading' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();
    await expect(trigger).toBeFocused();
  });

  // -- Focus trap --------------------------------------------------------------

  test('Tab cycles focus within the panel', async ({ page, checkA11y }) => {
    await page.getByRole('button', { name: 'Open right panel' }).click();
    const dialog = page.getByRole('dialog', { name: 'Panel heading' });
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
    await checkA11y();
  });

  // -- Dismissal ---------------------------------------------------------------

  test('Escape closes the panel', async ({ page }) => {
    await page.getByRole('button', { name: 'Open right panel' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('backdrop click closes the panel', async ({ page }) => {
    await page.getByRole('button', { name: 'Open right panel' }).click();
    await expect(page.getByRole('dialog', { name: 'Panel heading' })).toBeVisible();
    await page.locator('.usa-overlay.is-visible').evaluate((el) => (el as HTMLElement).click());
    await expect(page.getByRole('dialog', { name: 'Panel heading' })).not.toBeVisible();
  });

  test('footer action button closes the panel', async ({ page }) => {
    await page.getByRole('button', { name: 'Open right panel' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('button', { name: 'Confirm' }).click();
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  // -- Side variants -----------------------------------------------------------

  test('left panel opens on the left side', async ({ page }) => {
    await page.getByRole('button', { name: 'Open left panel' }).click();
    await expect(page.locator('.usa-side-panel--left')).toBeVisible();
  });
});
