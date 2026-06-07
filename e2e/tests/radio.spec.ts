import { test, expect } from '../fixtures/test-base';

test.describe('Radio', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/radio');
  });

  // -- Rendering ---------------------------------------------------------------

  test('@uswds radio inputs are rendered inside usa-radio wrappers', async ({ page }) => {
    const wrappers = page.locator('.usa-radio');
    await expect(wrappers.first()).toBeVisible();
  });

  test('@uswds radio inputs have type="radio"', async ({ page }) => {
    const inputs = page.locator('.usa-radio__input');
    await expect(inputs.first()).toHaveAttribute('type', 'radio');
  });

  test('all options in a group share the same name attribute', async ({ page }) => {
    const inputs = page.locator('fieldset').first().locator('input[type="radio"]');
    const count = await inputs.count();
    const names = await inputs.evaluateAll((els) =>
      els.map((el) => (el as HTMLInputElement).name)
    );
    expect(new Set(names).size).toBe(1);
    expect(count).toBe(3);
  });

  test('@uswds labels are associated with inputs via htmlFor', async ({ page }) => {
    const firstInput = page.locator('.usa-radio__input').first();
    const inputId = await firstInput.getAttribute('id');
    const label = page.locator(`label[for="${inputId}"]`);
    await expect(label).toBeVisible();
  });

  // -- Interaction -------------------------------------------------------------

  test('clicking a radio selects it', async ({ page }) => {
    const appleLabel = page.locator('fieldset').first().getByText('Apple');
    await appleLabel.click();
    await expect(page.locator('#selected-value')).toHaveText('apple');
  });

  test('clicking a different radio deselects the previous one', async ({ page }) => {
    const fieldset = page.locator('fieldset').first();
    await fieldset.getByText('Apple').click();
    await expect(page.locator('#selected-value')).toHaveText('apple');
    await fieldset.getByText('Banana').click();
    await expect(page.locator('#selected-value')).toHaveText('banana');
  });

  test('checking a radio sets checked=true', async ({ page }) => {
    const fieldset = page.locator('fieldset').first();
    const appleInput = fieldset.locator('input[value="apple"]');
    await expect(appleInput).not.toBeChecked();
    await fieldset.getByText('Apple').click();
    await expect(appleInput).toBeChecked();
  });

  // -- Keyboard navigation -----------------------------------------------------

  test('arrow keys move selection within the radio group', async ({ page, checkA11y }) => {
    const fieldset = page.locator('fieldset').first();
    const appleInput = fieldset.locator('input[value="apple"]');
    await appleInput.focus();
    await appleInput.click();
    await expect(page.locator('#selected-value')).toHaveText('apple');
    await page.keyboard.press('ArrowDown');
    const focused = page.locator(':focus');
    const focusedValue = await focused.getAttribute('value');
    expect(['banana', 'cherry']).toContain(focusedValue);
    await checkA11y();
  });

  // -- Disabled state ----------------------------------------------------------

  test('disabled radio input has disabled attribute', async ({ page }) => {
    const disabledInput = page.locator(
      'fieldset[aria-label="With disabled option"] input[value="apple"]'
    );
    await expect(disabledInput).toBeDisabled();
  });

  test('clicking a disabled radio does not change selection', async ({ page }) => {
    const disabledLabel = page
      .locator('section[aria-label="Disabled radio"]')
      .getByText('Apple (disabled)');
    await disabledLabel.click({ force: true });
    const output = await page.locator('#selected-value').textContent();
    expect(output).not.toBe('apple');
  });

  // -- Tile variant ------------------------------------------------------------

  test('@uswds tile radios have usa-radio--tile class', async ({ page }) => {
    const tileWrappers = page
      .locator('section[aria-label="Tile radios"]')
      .locator('.usa-radio--tile');
    await expect(tileWrappers.first()).toBeVisible();
  });

  test('@uswds tile radio inputs have usa-radio__input--tile class', async ({ page }) => {
    const tileInputs = page
      .locator('section[aria-label="Tile radios"]')
      .locator('.usa-radio__input--tile');
    await expect(tileInputs.first()).toBeAttached();
  });
});
