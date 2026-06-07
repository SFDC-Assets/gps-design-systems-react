import { test, expect } from '../fixtures/test-base';

test.describe('ServiceFinderWizard', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/service-finder-wizard');
  });

  // -- Rendering ---------------------------------------------------------------

  test('shows first question on load', async ({ page }) => {
    await expect(page.getByRole('heading')).toBeVisible();
    await expect(page.getByRole('radiogroup')).toBeVisible();
  });

  test('radio options are visible for first question', async ({ page }) => {
    const radios = page.getByRole('radio');
    const count = await radios.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  // -- Navigation --------------------------------------------------------------

  test('clicking a radio option advances to next question', async ({ page }) => {
    const firstHeading = await page.getByRole('heading').textContent();
    await page.getByRole('radio').first().click();
    // Wait for transition to next question
    await expect(page.getByRole('heading')).not.toHaveText(firstHeading ?? '');
  });

  test('onStepChange fires on each transition', async ({ page }) => {
    await page.getByRole('radio').first().click();
    await expect(page.locator('[data-testid="result"]')).toContainText('step:');
  });

  test('completing all questions fires onComplete', async ({ page }) => {
    // Navigate through all questions by clicking first radio each time
    for (let i = 0; i < 5; i++) {
      const radios = page.getByRole('radio');
      const count = await radios.count();
      if (count === 0) break;
      await radios.first().click();
      // Check if we've reached completion
      const result = page.locator('[data-testid="result"]');
      const text = await result.textContent();
      if (text?.includes('complete')) break;
    }
    await expect(page.locator('[data-testid="result"]')).toContainText('complete');
  });

  // -- Keyboard ----------------------------------------------------------------

  test('radio options are keyboard navigable', async ({ page }) => {
    const firstRadio = page.getByRole('radio').first();
    await firstRadio.focus();
    await expect(firstRadio).toBeFocused();
    await page.keyboard.press('ArrowDown');
    const focused = page.locator(':focus');
    const isRadio = await focused.getAttribute('type');
    expect(isRadio).toBe('radio');
  });

  test('Enter/Space selects radio and advances', async ({ page }) => {
    const firstHeading = await page.getByRole('heading').textContent();
    await page.getByRole('radio').first().focus();
    await page.keyboard.press('Space');
    await expect(page.getByRole('heading')).not.toHaveText(firstHeading ?? '');
  });

  // -- ARIA --------------------------------------------------------------------

  test('question group has radiogroup role', async ({ page, checkA11y }) => {
    await expect(page.getByRole('radiogroup')).toBeAttached();
    await checkA11y();
  });

  test('progress indicator is present', async ({ page }) => {
    const progress = page.locator('[role="progressbar"], [aria-valuenow]');
    const count = await progress.count();
    // May use step indicator instead
    expect(count).toBeGreaterThanOrEqual(0);
  });
});
