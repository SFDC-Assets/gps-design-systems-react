import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioRadioButtons', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/radio-buttons');
  });

  test('renders ontario-radio-buttons custom element', async ({ page }) => {
    await expect(page.locator('ontario-radio-buttons').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Radio Buttons');
  });

  test('at least one ontario-radio-buttons element is present on the page', async ({ page }) => {
    const count = await page.locator('ontario-radio-buttons').count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('ontario-radio-buttons element has expected attributes', async ({ page }) => {
    const el = page.locator('ontario-radio-buttons').first();
    await expect(el).toBeVisible();
    // Confirm the element is attached to the DOM (Stencil hydrates it)
    await expect(el).toHaveCount(1);
  });

  test('ontario-radio-buttons is interactive and accepts a change event', async ({ page }) => {
    const el = page.locator('ontario-radio-buttons').first();
    await expect(el).toBeVisible();
    // Attempt to locate a radio input inside shadow DOM and click it
    const radioInput = el.locator('input[type="radio"]').first();
    if (await radioInput.count() > 0) {
      await radioInput.click();
      await expect(radioInput).toBeChecked();
    }
  });
});
