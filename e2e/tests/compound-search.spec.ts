import { test, expect } from '../fixtures/test-base';

test.describe('CompoundSearch', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/compound-search');
  });

  // -- Rendering ---------------------------------------------------------------

  test('primary search field is visible', async ({ page }) => {
    await expect(page.getByRole('searchbox').first()).toBeVisible();
  });

  test('submit button is visible', async ({ page }) => {
    await expect(page.getByRole('button', { name: /search/i })).toBeVisible();
  });

  // -- Interaction (primary) ---------------------------------------------------

  test('primary field accepts input', async ({ page }) => {
    const primary = page.getByRole('searchbox').first();
    await primary.fill('test query');
    await expect(primary).toHaveValue('test query');
  });

  // -- Interaction (secondary) -------------------------------------------------

  test('secondary field accepts input when present', async ({ page }) => {
    const fields = page.getByRole('searchbox');
    const count = await fields.count();
    if (count > 1) {
      const secondary = fields.nth(1);
      await secondary.fill('location');
      await expect(secondary).toHaveValue('location');
    }
  });

  // -- Submit ------------------------------------------------------------------

  test('submit fires onSearch with primary value', async ({ page }) => {
    const primary = page.getByRole('searchbox').first();
    await primary.fill('jobs');
    await page.getByRole('button', { name: /search/i }).click();
    await expect(page.locator('[data-testid="result"]')).toContainText('jobs');
  });

  test('submit fires onSearch with both values', async ({ page }) => {
    const fields = page.getByRole('searchbox');
    await fields.first().fill('developer');
    const count = await fields.count();
    if (count > 1) {
      await fields.nth(1).fill('DC');
    }
    await page.getByRole('button', { name: /search/i }).click();
    await expect(page.locator('[data-testid="result"]')).toContainText('developer');
  });

  test('Enter key submits from primary field', async ({ page }) => {
    const primary = page.getByRole('searchbox').first();
    await primary.fill('enter-test');
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-testid="result"]')).toContainText('enter-test');
  });

  // -- ARIA --------------------------------------------------------------------

  test('search fields have accessible labels', async ({ page, checkA11y }) => {
    const primary = page.getByRole('searchbox').first();
    const id = await primary.getAttribute('id');
    if (id) {
      const label = page.locator(`label[for="${id}"]`);
      await expect(label).toBeAttached();
    }
    await checkA11y();
  });

  // -- Keyboard ----------------------------------------------------------------

  test('Tab moves between fields and submit button', async ({ page }) => {
    const primary = page.getByRole('searchbox').first();
    await primary.focus();
    await expect(primary).toBeFocused();
    await page.keyboard.press('Tab');
    const focused = page.locator(':focus');
    const tag = await focused.evaluate((el) => el.tagName);
    expect(['INPUT', 'BUTTON', 'SELECT']).toContain(tag);
  });
});
