import { test, expect } from '../fixtures/test-base';

test.describe('DatePicker', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/datepicker');
  });

  // -- Rendering ---------------------------------------------------------------

  test('@uswds calendar is not visible on initial load', async ({ page }) => {
    await expect(page.locator('[role="application"]')).not.toBeVisible();
  });

  test('@uswds text input is present with placeholder', async ({ page }) => {
    const input = page.getByRole('textbox');
    await expect(input).toBeVisible();
    await expect(input).toHaveAttribute('placeholder', 'mm/dd/yyyy');
  });

  test('@uswds toggle button has aria-expanded="false" initially', async ({ page }) => {
    const btn = page.locator('.usa-date-picker__button');
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
  });

  // -- Calendar open/close -----------------------------------------------------

  test('toggle button opens the calendar', async ({ page }) => {
    await page.locator('.usa-date-picker__button').click();
    await expect(page.locator('[role="application"]')).toBeVisible();
  });

  test('toggle button aria-expanded is "true" when open', async ({ page }) => {
    await page.locator('.usa-date-picker__button').click();
    await expect(page.locator('.usa-date-picker__button')).toHaveAttribute('aria-expanded', 'true');
  });

  test('clicking toggle again closes the calendar', async ({ page }) => {
    const btn = page.locator('.usa-date-picker__button');
    await btn.click();
    await expect(page.locator('[role="application"]')).toBeVisible();
    await btn.click();
    await expect(page.locator('[role="application"]')).not.toBeVisible();
  });

  test('Escape closes the calendar', async ({ page }) => {
    await page.locator('.usa-date-picker__button').click();
    await expect(page.locator('[role="application"]')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('[role="application"]')).not.toBeVisible();
  });

  // -- ARIA --------------------------------------------------------------------

  test('@uswds calendar has role="application" and aria-label', async ({ page, checkA11y }) => {
    await page.locator('.usa-date-picker__button').click();
    const calendar = page.locator('[role="application"]');
    await expect(calendar).toBeVisible();
    const label = await calendar.getAttribute('aria-label');
    expect(label).toBeTruthy();
    await checkA11y();
  });

  test('@uswds day grid has role="grid" with accessible label', async ({ page }) => {
    await page.locator('.usa-date-picker__button').click();
    const grid = page.locator('table[role="grid"]');
    await expect(grid).toBeVisible();
    const label = await grid.getAttribute('aria-label');
    expect(label).toBeTruthy();
  });

  test('@uswds day cells have role="gridcell"', async ({ page }) => {
    await page.locator('.usa-date-picker__button').click();
    const cells = page.locator('td[role="gridcell"]');
    await expect(cells.first()).toBeVisible();
  });

  test('@uswds selected day cell has aria-selected="true"', async ({ page }) => {
    await page.locator('.usa-date-picker__button').click();
    const dayBtn = page.locator(
      '.usa-date-picker__calendar__date--current-month button'
    ).nth(14);
    await dayBtn.click();
    await page.locator('.usa-date-picker__button').click();
    const selectedCell = page.locator('td[aria-selected="true"]');
    await expect(selectedCell).toBeVisible();
  });

  // -- Focus management --------------------------------------------------------

  test('focus moves into calendar on open', async ({ page }) => {
    await page.locator('.usa-date-picker__button').click();
    const calendar = page.locator('[role="application"]');
    await expect(calendar).toBeVisible();
    const focused = page.locator(':focus');
    const calHandle = await calendar.elementHandle();
    const focusedHandle = await focused.evaluateHandle((el) => el);
    const isInside = await page.evaluate(
      ([f, c]) => (c as Element)?.contains(f as Node) ?? false,
      [focusedHandle, calHandle]
    );
    expect(isInside).toBe(true);
  });

  test('Escape returns focus to toggle button', async ({ page }) => {
    const toggleBtn = page.locator('.usa-date-picker__button');
    await toggleBtn.click();
    await expect(page.locator('[role="application"]')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('[role="application"]')).not.toBeVisible();
    await expect(toggleBtn).toBeFocused();
  });

  // -- Keyboard navigation -----------------------------------------------------

  test('ArrowRight moves focus to the next day', async ({ page }) => {
    await page.locator('.usa-date-picker__button').click();
    const focusedDay = page.locator(
      '.usa-date-picker__calendar__date--current-month button[tabindex="0"]'
    );
    await focusedDay.focus();
    const startDate = await focusedDay.getAttribute('data-date');
    await page.keyboard.press('ArrowRight');
    const newFocused = page.locator(':focus');
    const newDate = await newFocused.getAttribute('data-date');
    expect(newDate).not.toBe(startDate);
  });

  test('ArrowDown moves focus one week forward', async ({ page }) => {
    await page.locator('.usa-date-picker__button').click();
    const focusedDay = page.locator(
      '.usa-date-picker__calendar__date--current-month button[tabindex="0"]'
    );
    await focusedDay.focus();
    const startDate = await focusedDay.getAttribute('data-date');
    await page.keyboard.press('ArrowDown');
    const newFocused = page.locator(':focus');
    const newDate = await newFocused.getAttribute('data-date');
    if (startDate && newDate) {
      const diff =
        (new Date(newDate).getTime() - new Date(startDate).getTime()) /
        (1000 * 60 * 60 * 24);
      expect(diff).toBe(7);
    }
  });

  test('Enter selects a date and closes the calendar', async ({ page }) => {
    await page.locator('.usa-date-picker__button').click();
    const focusedDay = page.locator(
      '.usa-date-picker__calendar__date--current-month button[tabindex="0"]'
    );
    await focusedDay.focus();
    const expectedDate = await focusedDay.getAttribute('data-date');
    await page.keyboard.press('Enter');
    await expect(page.locator('[role="application"]')).not.toBeVisible();
    await expect(page.locator('#iso-value')).toHaveText(expectedDate ?? '');
  });

  // -- Month/Year view switching -----------------------------------------------

  test('clicking month label switches to month view', async ({ page }) => {
    await page.locator('.usa-date-picker__button').click();
    await page.locator('.usa-date-picker__calendar__month-selection').click();
    await expect(
      page.locator('.usa-date-picker__calendar__month-picker')
    ).toBeVisible();
  });

  test('clicking year label switches to year view', async ({ page }) => {
    await page.locator('.usa-date-picker__button').click();
    await page.locator('.usa-date-picker__calendar__year-selection').click();
    await expect(
      page.locator('.usa-date-picker__calendar__year-picker')
    ).toBeVisible();
  });

  // -- Value output ------------------------------------------------------------

  test('selecting a date emits ISO value to output', async ({ page }) => {
    await page.locator('.usa-date-picker__button').click();
    const dayBtn = page.locator(
      '.usa-date-picker__calendar__date--current-month button'
    ).nth(0);
    const expectedDate = await dayBtn.getAttribute('data-date');
    await dayBtn.click();
    await expect(page.locator('#iso-value')).toHaveText(expectedDate ?? '');
  });

  test('selecting a date emits display value to output', async ({ page }) => {
    await page.locator('.usa-date-picker__button').click();
    const dayBtn = page.locator(
      '.usa-date-picker__calendar__date--current-month button'
    ).nth(0);
    await dayBtn.click();
    const displayVal = await page.locator('#display-value').textContent();
    expect(displayVal).toMatch(/^\d{2}\/\d{2}\/\d{4}$/);
  });
});
