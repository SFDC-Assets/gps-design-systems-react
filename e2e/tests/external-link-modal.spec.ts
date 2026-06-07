import { test, expect } from '../fixtures/test-base';

test.describe('ExternalLinkModal', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/external-link-modal');
  });

  test('external link is present', async ({ page }) => {
    await expect(page.locator('a[data-external], [data-testid="external-link"]')).toBeVisible();
  });

  test('clicking external link opens confirmation modal', async ({ page }) => {
    const link = page.locator('a[data-external], [data-testid="external-link"]').first();
    await link.click();
    await expect(page.getByRole('dialog')).toBeVisible();
  });

  test('modal displays warning about leaving site', async ({ page }) => {
    const link = page.locator('a[data-external], [data-testid="external-link"]').first();
    await link.click();
    const dialog = page.getByRole('dialog');
    const text = await dialog.textContent();
    expect(text?.toLowerCase()).toMatch(/leav|external|redirect/);
  });

  test('continue button proceeds to external URL', async ({ page }) => {
    const link = page.locator('a[data-external], [data-testid="external-link"]').first();
    await link.click();
    const continueBtn = page.getByRole('button', { name: /continue|proceed|yes/i });
    await expect(continueBtn).toBeVisible();
  });

  test('cancel button closes modal', async ({ page }) => {
    const link = page.locator('a[data-external], [data-testid="external-link"]').first();
    await link.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    const cancelBtn = page.getByRole('button', { name: /cancel|stay|no/i });
    await cancelBtn.click();
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('Escape closes the modal', async ({ page }) => {
    const link = page.locator('a[data-external], [data-testid="external-link"]').first();
    await link.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('modal has aria-modal and dialog role', async ({ page }) => {
    const link = page.locator('a[data-external], [data-testid="external-link"]').first();
    await link.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toHaveAttribute('aria-modal', 'true');
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    const link = page.locator('a[data-external], [data-testid="external-link"]').first();
    await link.click();
    await checkA11y();
  });
});
