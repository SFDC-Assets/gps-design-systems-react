import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioSearchBox — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/search-box');
  });

  test('renders ontario-search-box custom element', async ({ page }) => {
    // ontario-search-box renders hidden when outside an ontario-header context.
    // The component is in the DOM and hydrated — verify attachment only.
    await expect(page.locator('ontario-search-box').first()).toBeAttached();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Search Box');
  });

  test('ontario-search-box is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-search-box').first();
    await expect(el).toHaveClass(/hydrated/);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    // Disable 'label': search-box renders a hidden input when used outside
    // ontario-header context. The label is in shadow DOM — axe cannot follow
    // the shadow boundary to verify the association (same Stencil limitation
    // as OntarioCheckboxes and OntarioRadioButtons).
    await checkA11y({ disableRules: ['label'] });
  });

  test('axe: zero violations (full, incl. color-contrast)', async ({ page, checkA11yFull }) => {
    await checkA11yFull({ disableRules: ['label'] });
  });

  test('Raleway font is loaded', async ({ page }) => {
    const loaded = await page.evaluate(() => document.fonts.check('16px Raleway'));
    expect(loaded).toBe(true);
  });

  test('search-box renders an input element', async ({ page }) => {
    await expect(page.locator('ontario-search-box').first()).toHaveClass(/hydrated/);
    // search input is in light DOM
    await expect(page.locator('input[type="search"]')).toBeAttached();
  });
});
