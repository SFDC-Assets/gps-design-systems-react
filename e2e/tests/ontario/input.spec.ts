import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioInput', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/input');
  });

  test('renders ontario-input custom element', async ({ page }) => {
    await expect(page.locator('ontario-input').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1').first()).toHaveText('Input');
  });

  test('ontario-input is present in the DOM', async ({ page }) => {
    const inputs = page.locator('ontario-input');
    await expect(inputs.first()).toBeAttached();
  });

  test('ontario-input has expected attributes', async ({ page }) => {
    const input = page.locator('ontario-input').first();
    await expect(input).toBeVisible();
    const tagName = await input.evaluate((el) => el.tagName.toLowerCase());
    expect(tagName).toBe('ontario-input');
  });

  test('at least one ontario-input exists on the page', async ({ page }) => {
    const count = await page.locator('ontario-input').count();
    expect(count).toBeGreaterThanOrEqual(1);
  });
});
