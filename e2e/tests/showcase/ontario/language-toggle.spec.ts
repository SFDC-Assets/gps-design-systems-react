import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioLanguageToggle — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/language-toggle');
  });

  test('renders ontario-language-toggle custom element', async ({ page }) => {
    await expect(page.locator('ontario-language-toggle').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Language Toggle');
  });

  test('ontario-language-toggle is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-language-toggle').first();
    await expect(el).toHaveClass(/hydrated/);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });

  test('axe: zero violations (full, incl. color-contrast)', async ({ page, checkA11yFull }) => {
    await checkA11yFull();
  });

  test('Raleway font is loaded', async ({ page }) => {
    const loaded = await page.evaluate(() => document.fonts.check('16px Raleway'));
    expect(loaded).toBe(true);
  });

  test('renders language toggle link', async ({ page }) => {
    await expect(page.locator('ontario-language-toggle').first()).toHaveClass(/hydrated/);
    // Language toggle renders a link or button to switch language
    await expect(page.locator('ontario-language-toggle a, ontario-language-toggle button').first()).toBeAttached();
  });

  test('toggle is keyboard-focusable', async ({ page }) => {
    await expect(page.locator('ontario-language-toggle').first()).toHaveClass(/hydrated/);
    const link = page.locator('ontario-language-toggle a').first();
    if (await link.count() > 0) {
      await link.focus();
      await expect(link).toBeFocused();
    }
  });
});
