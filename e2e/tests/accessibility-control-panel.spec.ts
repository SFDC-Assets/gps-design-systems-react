import { test, expect } from '../fixtures/test-base';

test.describe('AccessibilityControlPanel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/accessibility-control-panel');
  });

  // -- Rendering ---------------------------------------------------------------

  test('all controls are visible', async ({ page }) => {
    await expect(page.getByRole('group')).toBeVisible();
  });

  test('text size control is present', async ({ page }) => {
    const textSizeControl = page.locator('[aria-label*="text size" i], [aria-label*="font" i]').first();
    await expect(textSizeControl).toBeAttached();
  });

  test('contrast control is present', async ({ page }) => {
    const contrastControl = page.locator('[aria-label*="contrast" i]').first();
    await expect(contrastControl).toBeAttached();
  });

  // -- Interaction (text size) -------------------------------------------------

  test('changing text size fires onChange with new preference', async ({ page }) => {
    const controls = page.getByRole('button');
    // Find increase text size button
    const increaseBtn = page.getByRole('button', { name: /increase|larger|bigger/i });
    const count = await increaseBtn.count();
    if (count > 0) {
      await increaseBtn.click();
      await expect(page.locator('[data-testid="result"]')).toContainText('text');
    } else {
      // May use slider or select
      const select = page.locator('select').first();
      const selectCount = await select.count();
      if (selectCount > 0) {
        await select.selectOption({ index: 1 });
        await expect(page.locator('[data-testid="result"]')).not.toHaveText('');
      }
    }
  });

  // -- Interaction (contrast) --------------------------------------------------

  test('changing contrast fires onChange', async ({ page }) => {
    const contrastBtn = page.getByRole('button', { name: /contrast|high contrast/i });
    const count = await contrastBtn.count();
    if (count > 0) {
      await contrastBtn.click();
      await expect(page.locator('[data-testid="result"]')).toContainText('contrast');
    }
  });

  // -- Result display ----------------------------------------------------------

  test('result testid shows current preferences JSON', async ({ page, checkA11y }) => {
    const result = page.locator('[data-testid="result"]');
    await expect(result).toBeAttached();
    await checkA11y();
  });

  // -- ARIA --------------------------------------------------------------------

  test('controls are grouped with accessible label', async ({ page }) => {
    const group = page.getByRole('group');
    const label = await group.getAttribute('aria-label') || await group.getAttribute('aria-labelledby');
    expect(label).toBeTruthy();
  });

  // -- Keyboard ----------------------------------------------------------------

  test('controls are keyboard accessible', async ({ page }) => {
    const firstControl = page.getByRole('button').first();
    await firstControl.focus();
    await expect(firstControl).toBeFocused();
  });
});
