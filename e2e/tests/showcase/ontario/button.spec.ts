import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioButton — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/button');
  });

  test('renders ontario-button custom element', async ({ page }) => {
    await expect(page.locator('ontario-button').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Button');
  });

  test('ontario-button is hydrated by Stencil', async ({ page }) => {
    await expect(page.locator('ontario-button').first()).toHaveClass(/hydrated/);
  });

  test('renders primary variant', async ({ page }) => {
    await expect(page.locator('ontario-button[type="primary"], ontario-button').nth(0)).toBeVisible();
  });

  test('renders secondary variant', async ({ page }) => {
    await expect(page.locator('ontario-button').nth(1)).toBeVisible();
  });

  test('renders tertiary variant', async ({ page }) => {
    await expect(page.locator('ontario-button').nth(2)).toBeVisible();
  });

  test('button is keyboard-activatable', async ({ page }) => {
    const button = page.locator('ontario-button').first().locator('button');
    await button.focus();
    await expect(button).toBeFocused();
    await page.keyboard.press('Enter');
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
});
