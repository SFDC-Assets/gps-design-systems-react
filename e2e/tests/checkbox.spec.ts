import { test, expect } from '../fixtures/test-base';

test.describe('Checkbox', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/checkbox');
  });

  // -- Rendering ---------------------------------------------------------------

  test('@uswds checkbox inputs are rendered inside usa-checkbox wrappers', async ({ page }) => {
    const wrappers = page.locator('.usa-checkbox');
    await expect(wrappers.first()).toBeVisible();
  });

  test('@uswds checkbox inputs have type="checkbox"', async ({ page }) => {
    const inputs = page.locator('.usa-checkbox__input');
    await expect(inputs.first()).toHaveAttribute('type', 'checkbox');
  });

  test('@uswds labels are associated with inputs via htmlFor', async ({ page }) => {
    const firstInput = page.locator('.usa-checkbox__input').first();
    const inputId = await firstInput.getAttribute('id');
    const label = page.locator(`label[for="${inputId}"]`);
    await expect(label).toBeVisible();
  });

  // -- Interaction -------------------------------------------------------------

  test('clicking a checkbox checks it and updates output', async ({ page }) => {
    const fieldset = page.locator('fieldset').first();
    await fieldset.getByText('Apple').click();
    await expect(page.locator('#checked-values')).toHaveText('apple');
  });

  test('clicking a checked checkbox unchecks it and updates output', async ({ page }) => {
    const fieldset = page.locator('fieldset').first();
    await fieldset.getByText('Apple').click();
    await expect(page.locator('#checked-values')).toHaveText('apple');
    await fieldset.getByText('Apple').click();
    await expect(page.locator('#checked-values')).toHaveText('');
  });

  test('multiple checkboxes can be checked simultaneously', async ({ page }) => {
    const fieldset = page.locator('fieldset').first();
    await fieldset.getByText('Apple').click();
    await fieldset.getByText('Cherry').click();
    const output = await page.locator('#checked-values').textContent();
    expect(output).toContain('apple');
    expect(output).toContain('cherry');
  });

  // -- Keyboard ----------------------------------------------------------------

  test('Space key toggles a focused checkbox', async ({ page, checkA11y }) => {
    const fieldset = page.locator('fieldset').first();
    const appleInput = fieldset.locator('input[value="apple"]');
    await appleInput.focus();
    await page.keyboard.press('Space');
    await expect(page.locator('#checked-values')).toHaveText('apple');
    await page.keyboard.press('Space');
    await expect(page.locator('#checked-values')).toHaveText('');
    await checkA11y();
  });

  // -- Disabled state ----------------------------------------------------------

  test('disabled checkbox input has disabled attribute', async ({ page }) => {
    const section = page.locator('section[aria-label="Disabled checkbox"]');
    const disabledInput = section.locator('input[value="apple"]');
    await expect(disabledInput).toBeDisabled();
  });

  test('clicking a disabled checkbox does not change output', async ({ page }) => {
    const section = page.locator('section[aria-label="Disabled checkbox"]');
    const disabledLabel = section.getByText('Apple (disabled, checked)');
    await disabledLabel.click({ force: true });
    const output = await page.locator('#checked-values').textContent();
    expect(output).not.toContain('apple');
  });

  // -- Tile variant ------------------------------------------------------------

  test('@uswds tile checkboxes have usa-checkbox--tile class', async ({ page }) => {
    const tileWrappers = page
      .locator('section[aria-label="Tile checkboxes"]')
      .locator('.usa-checkbox--tile');
    await expect(tileWrappers.first()).toBeVisible();
  });

  test('@uswds tile checkbox inputs have usa-checkbox__input--tile class', async ({ page }) => {
    const tileInputs = page
      .locator('section[aria-label="Tile checkboxes"]')
      .locator('.usa-checkbox__input--tile');
    await expect(tileInputs.first()).toBeAttached();
  });

  // -- Indeterminate -----------------------------------------------------------

  test('indeterminate checkbox has indeterminate property set', async ({ page }) => {
    const section = page.locator('section[aria-label="Indeterminate checkbox"]');
    const input = section.locator('input[type="checkbox"]');
    const isIndeterminate = await input.evaluate(
      (el) => (el as HTMLInputElement).indeterminate
    );
    expect(isIndeterminate).toBe(true);
  });
});
