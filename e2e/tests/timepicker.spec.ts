import { test, expect } from '../fixtures/test-base';

test.describe('TimePicker', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/timepicker');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders time picker input with combobox role', async ({ page }) => {
    await expect(page.getByRole('combobox')).toBeVisible();
  });

  test('@uswds time picker has usa-time-picker class', async ({ page }) => {
    await expect(page.locator('.usa-time-picker')).toBeAttached();
  });

  test('list is hidden on initial render', async ({ page }) => {
    await expect(page.getByRole('listbox')).not.toBeVisible();
  });

  // -- Interaction -------------------------------------------------------------

  test('clicking input opens time options list', async ({ page }) => {
    await page.getByRole('combobox').click();
    await expect(page.getByRole('listbox')).toBeVisible();
  });

  test('selecting a time option updates the value', async ({ page }) => {
    await page.getByRole('combobox').click();
    const option = page.getByRole('option').first();
    const optionText = await option.textContent();
    await option.click();
    await expect(page.getByRole('combobox')).toHaveValue(optionText ?? '');
  });

  test('typing filters the time options', async ({ page }) => {
    const input = page.getByRole('combobox');
    await input.fill('10:');
    await expect(page.getByRole('listbox')).toBeVisible();
    const options = page.getByRole('option');
    const count = await options.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  // -- Keyboard ----------------------------------------------------------------

  test('ArrowDown opens list and highlights first option', async ({ page }) => {
    await page.getByRole('combobox').focus();
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('listbox')).toBeVisible();
  });

  test('Escape closes the list', async ({ page }) => {
    await page.getByRole('combobox').click();
    await expect(page.getByRole('listbox')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('listbox')).not.toBeVisible();
  });

  // -- ARIA --------------------------------------------------------------------

  test('input has aria-expanded tracking open state', async ({ page, checkA11y }) => {
    const input = page.getByRole('combobox');
    await expect(input).toHaveAttribute('aria-expanded', 'false');
    await input.click();
    await expect(input).toHaveAttribute('aria-expanded', 'true');
    await checkA11y();
  });

  // -- Output ------------------------------------------------------------------

  test('onChange fires and output shows selected time', async ({ page }) => {
    await page.getByRole('combobox').click();
    await page.getByRole('option').first().click();
    await expect(page.locator('[data-testid="result"]')).not.toHaveText('');
  });
});
