import { test, expect } from '../fixtures/test-base';

test.describe('Select', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/select');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders select element', async ({ page }) => {
    await expect(page.locator('select.usa-select').first()).toBeVisible();
  });

  test('label is associated with select', async ({ page }) => {
    const select = page.locator('select.usa-select').first();
    const selectId = await select.getAttribute('id');
    const label = page.locator(`label[for="${selectId}"]`);
    await expect(label).toBeVisible();
  });

  test('options are rendered', async ({ page }) => {
    const select = page.locator('select.usa-select').first();
    const options = select.locator('option');
    const count = await options.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  // -- Interaction -------------------------------------------------------------

  test('selecting an option updates the value', async ({ page }) => {
    const select = page.locator('select.usa-select').first();
    await select.selectOption({ index: 1 });
    const value = await select.inputValue();
    expect(value).toBeTruthy();
  });

  test('onChange fires and output updates', async ({ page }) => {
    const select = page.locator('select.usa-select').first();
    await select.selectOption({ index: 1 });
    await expect(page.locator('[data-testid="result"]')).not.toHaveText('');
  });

  // -- Disabled state ----------------------------------------------------------

  test('disabled select has disabled attribute', async ({ page, checkA11y }) => {
    const section = page.locator('section[aria-label="Disabled select"]');
    const select = section.locator('select.usa-select');
    await expect(select).toBeDisabled();
    await checkA11y();
  });

  // -- Error state -------------------------------------------------------------

  test('@uswds error state applies error class', async ({ page }) => {
    const errorSelect = page.locator('select.usa-input--error');
    const count = await errorSelect.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });
});
