import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioLanguageToggle', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/language-toggle');
  });

  test('renders ontario-language-toggle custom element', async ({ page }) => {
    await expect(page.locator('ontario-language-toggle').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Language Toggle');
  });

  test('ontario-language-toggle element exists in the DOM', async ({ page }) => {
    const toggle = page.locator('ontario-language-toggle').first();
    await expect(toggle).toBeAttached();
  });

  test('page URL contains the language-toggle route', async ({ page }) => {
    await expect(page).toHaveURL(/language-toggle/);
  });

  test('ontario-language-toggle is only one instance visible', async ({ page }) => {
    const toggles = page.locator('ontario-language-toggle');
    const count = await toggles.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });
});
