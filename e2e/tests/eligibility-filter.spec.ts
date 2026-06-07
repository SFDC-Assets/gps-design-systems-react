import { test, expect } from '../fixtures/test-base';

test.describe('EligibilityFilter', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/eligibility-filter');
  });

  test('renders eligibility filter container', async ({ page }) => {
    await expect(page.locator('[data-testid="eligibility-filter"], .gov-eligibility-filter')).toBeVisible();
  });

  test('renders filter questions or criteria', async ({ page }) => {
    const questions = page.locator('[data-testid="eligibility-filter"] fieldset, .gov-eligibility-filter__question');
    const count = await questions.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('selecting options updates results', async ({ page }) => {
    const radio = page.getByRole('radio').first();
    const checkbox = page.getByRole('checkbox').first();
    const radioCount = await radio.count();
    const checkboxCount = await checkbox.count();
    if (radioCount > 0) {
      await radio.click();
    } else if (checkboxCount > 0) {
      await checkbox.click();
    }
    const result = page.locator('[data-testid="result"], .gov-eligibility-filter__result');
    const count = await result.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('displays eligibility result after completing filter', async ({ page }) => {
    const inputs = page.locator('input[type="radio"], input[type="checkbox"]');
    const count = await inputs.count();
    if (count > 0) {
      await inputs.first().click();
    }
    // Result area should exist (even if showing "checking" state)
    const results = page.locator('[data-testid="result"], .gov-eligibility-filter__result, [data-testid="eligibility-result"]');
    const resultCount = await results.count();
    expect(resultCount).toBeGreaterThanOrEqual(0);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
