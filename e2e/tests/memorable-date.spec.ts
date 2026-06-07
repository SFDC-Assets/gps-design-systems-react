import { test, expect } from '../fixtures/test-base';

test.describe('MemorableDate', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/memorable-date');
  });

  // -- Rendering ---------------------------------------------------------------

  test('@uswds fieldset wrapper is present', async ({ page }) => {
    const fieldset = page.locator('section[aria-label="Basic date"] fieldset.usa-fieldset');
    await expect(fieldset).toBeVisible();
  });

  test('@uswds memorable-date group is present', async ({ page }) => {
    const group = page.locator('section[aria-label="Basic date"] .usa-memorable-date');
    await expect(group).toBeVisible();
  });

  test('legend text is rendered', async ({ page }) => {
    const legend = page.locator('section[aria-label="Basic date"] legend.usa-legend');
    await expect(legend).toHaveText('Date of birth');
  });

  test('help text is rendered', async ({ page }) => {
    const hint = page.locator('section[aria-label="Basic date"] .usa-hint');
    await expect(hint).toHaveText('For example: January 19 2000');
  });

  // -- Attributes --------------------------------------------------------------

  test('@uswds month field is a select element with usa-select class', async ({ page }) => {
    const monthSelect = page.locator(
      'section[aria-label="Basic date"] .usa-memorable-date select.usa-select'
    );
    await expect(monthSelect).toBeVisible();
  });

  test('@uswds day field is a text input with usa-input class', async ({ page }) => {
    const dayInput = page.locator(
      'section[aria-label="Basic date"] .usa-form-group--day input.usa-input'
    );
    await expect(dayInput).toBeVisible();
    await expect(dayInput).toHaveAttribute('type', 'text');
    await expect(dayInput).toHaveAttribute('inputmode', 'numeric');
  });

  test('@uswds year field is a text input with usa-input class', async ({ page }) => {
    const yearInput = page.locator(
      'section[aria-label="Basic date"] .usa-form-group--year input.usa-input'
    );
    await expect(yearInput).toBeVisible();
    await expect(yearInput).toHaveAttribute('type', 'text');
    await expect(yearInput).toHaveAttribute('inputmode', 'numeric');
  });

  // -- Interaction -------------------------------------------------------------

  test('selecting a month updates month value', async ({ page }) => {
    const section = page.locator('section[aria-label="Basic date"]');
    const monthSelect = section.locator('select.usa-select');
    await monthSelect.selectOption('1');
    await expect(monthSelect).toHaveValue('1');
  });

  test('typing in day field accepts numeric input', async ({ page }) => {
    const section = page.locator('section[aria-label="Basic date"]');
    const dayInput = section.locator('.usa-form-group--day input.usa-input');
    await dayInput.fill('19');
    await expect(dayInput).toHaveValue('19');
  });

  test('typing in year field accepts numeric input', async ({ page }) => {
    const section = page.locator('section[aria-label="Basic date"]');
    const yearInput = section.locator('.usa-form-group--year input.usa-input');
    await yearInput.fill('2000');
    await expect(yearInput).toHaveValue('2000');
  });

  test('onChange fires and output updates after all three fields are filled', async ({ page }) => {
    const section = page.locator('section[aria-label="Basic date"]');
    const monthSelect = section.locator('select.usa-select');
    const dayInput = section.locator('.usa-form-group--day input.usa-input');
    const yearInput = section.locator('.usa-form-group--year input.usa-input');
    await monthSelect.selectOption('1');
    await dayInput.fill('19');
    await yearInput.fill('2000');
    const output = page.locator('[data-testid="date-value"]');
    await expect(output).toHaveText('2000-01-19');
  });

  // -- Keyboard ----------------------------------------------------------------

  test('Tab moves focus from month to day to year', async ({ page, checkA11y }) => {
    const section = page.locator('section[aria-label="Basic date"]');
    const monthSelect = section.locator('select.usa-select');
    const dayInput = section.locator('.usa-form-group--day input.usa-input');
    const yearInput = section.locator('.usa-form-group--year input.usa-input');
    await monthSelect.focus();
    await expect(monthSelect).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(dayInput).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(yearInput).toBeFocused();
    await checkA11y();
  });

  // -- Disabled state ----------------------------------------------------------

  test('disabled state: all fields disabled', async ({ page }) => {
    const section = page.locator('section[aria-label="Disabled date"]');
    await expect(section.locator('select.usa-select')).toBeDisabled();
    await expect(section.locator('.usa-form-group--day input.usa-input')).toBeDisabled();
    await expect(section.locator('.usa-form-group--year input.usa-input')).toBeDisabled();
  });

  // -- Invalid state -----------------------------------------------------------

  test('@uswds invalid state: fields have aria-invalid="true"', async ({ page }) => {
    const section = page.locator('section[aria-label="Required date"]');
    await expect(section.locator('select.usa-select')).toHaveAttribute('aria-invalid', 'true');
    await expect(section.locator('.usa-form-group--day input.usa-input')).toHaveAttribute('aria-invalid', 'true');
    await expect(section.locator('.usa-form-group--year input.usa-input')).toHaveAttribute('aria-invalid', 'true');
  });
});
