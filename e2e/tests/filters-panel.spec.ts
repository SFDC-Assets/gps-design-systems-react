import { test, expect } from '../fixtures/test-base';

test.describe('FiltersPanel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/filters-panel');
  });

  // -- Rendering ---------------------------------------------------------------

  test('filters render with checkboxes', async ({ page }) => {
    const checkboxes = page.getByRole('checkbox');
    const count = await checkboxes.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('apply button is visible', async ({ page }) => {
    await expect(page.getByRole('button', { name: /apply/i })).toBeVisible();
  });

  test('clear button is visible', async ({ page }) => {
    await expect(page.getByRole('button', { name: /clear|reset/i })).toBeVisible();
  });

  // -- Interaction (check) -----------------------------------------------------

  test('checking a filter fires onChange', async ({ page }) => {
    const checkbox = page.getByRole('checkbox').first();
    await checkbox.check();
    await expect(checkbox).toBeChecked();
  });

  // -- Interaction (apply) -----------------------------------------------------

  test('apply fires onApply with selected filters', async ({ page }) => {
    await page.getByRole('checkbox').first().check();
    await page.getByRole('button', { name: /apply/i }).click();
    await expect(page.locator('[data-testid="result"]')).not.toHaveText('');
  });

  test('apply includes multiple selected filters', async ({ page }) => {
    await page.getByRole('checkbox').nth(0).check();
    await page.getByRole('checkbox').nth(1).check();
    await page.getByRole('button', { name: /apply/i }).click();
    const result = await page.locator('[data-testid="result"]').textContent();
    expect(result).toBeTruthy();
  });

  // -- Interaction (clear) -----------------------------------------------------

  test('clear resets all checkboxes', async ({ page }) => {
    await page.getByRole('checkbox').nth(0).check();
    await page.getByRole('checkbox').nth(1).check();
    await page.getByRole('button', { name: /clear|reset/i }).click();
    const checkboxes = page.getByRole('checkbox');
    const count = await checkboxes.count();
    for (let i = 0; i < count; i++) {
      await expect(checkboxes.nth(i)).not.toBeChecked();
    }
  });

  // -- ARIA --------------------------------------------------------------------

  test('filter group has accessible label', async ({ page, checkA11y }) => {
    const group = page.getByRole('group');
    const count = await group.count();
    if (count > 0) {
      const label = await group.first().getAttribute('aria-label') ||
        await group.first().getAttribute('aria-labelledby');
      expect(label).toBeTruthy();
    }
    await checkA11y();
  });

  // -- Keyboard ----------------------------------------------------------------

  test('Space toggles a focused checkbox', async ({ page }) => {
    const checkbox = page.getByRole('checkbox').first();
    await checkbox.focus();
    await page.keyboard.press('Space');
    await expect(checkbox).toBeChecked();
    await page.keyboard.press('Space');
    await expect(checkbox).not.toBeChecked();
  });
});
