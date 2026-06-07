import { test, expect } from '../fixtures/test-base';

test.describe('DateRangePicker', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/daterangepicker');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders start date input', async ({ page }) => {
    const startInput = page.locator('.usa-date-range-picker .usa-date-picker').first();
    await expect(startInput).toBeVisible();
  });

  test('renders end date input', async ({ page }) => {
    const pickers = page.locator('.usa-date-range-picker .usa-date-picker');
    await expect(pickers.nth(1)).toBeVisible();
  });

  test('@uswds wrapper has usa-date-range-picker class', async ({ page }) => {
    await expect(page.locator('.usa-date-range-picker')).toBeAttached();
  });

  // -- Interaction -------------------------------------------------------------

  test('selecting start date updates start value', async ({ page }) => {
    const toggleBtns = page.locator('.usa-date-picker__button');
    await toggleBtns.first().click();
    const dayBtn = page.locator(
      '.usa-date-picker__calendar__date--current-month button'
    ).nth(4);
    await dayBtn.click();
    await expect(page.locator('#start-value')).not.toHaveText('');
  });

  test('selecting end date updates end value', async ({ page, checkA11y }) => {
    const toggleBtns = page.locator('.usa-date-picker__button');
    await toggleBtns.nth(1).click();
    const dayBtn = page.locator(
      '.usa-date-picker__calendar__date--current-month button'
    ).nth(20);
    await dayBtn.click();
    await expect(page.locator('#end-value')).not.toHaveText('');
    await checkA11y();
  });

  // -- ARIA --------------------------------------------------------------------

  test('start date input has accessible label', async ({ page }) => {
    const inputs = page.locator('.usa-date-range-picker input[type="text"]');
    const startInput = inputs.first();
    const id = await startInput.getAttribute('id');
    const label = page.locator(`label[for="${id}"]`);
    await expect(label).toBeAttached();
  });

  test('end date input has accessible label', async ({ page }) => {
    const inputs = page.locator('.usa-date-range-picker input[type="text"]');
    const endInput = inputs.nth(1);
    const id = await endInput.getAttribute('id');
    const label = page.locator(`label[for="${id}"]`);
    await expect(label).toBeAttached();
  });
});
