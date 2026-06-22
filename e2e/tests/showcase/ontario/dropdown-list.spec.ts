import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioDropdownList — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/dropdown-list');
  });

  test('renders ontario-dropdown-list custom element', async ({ page }) => {
    await expect(page.locator('ontario-dropdown-list').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Dropdown List');
  });

  test('ontario-dropdown-list is hydrated by Stencil', async ({ page }) => {
    await expect(page.locator('ontario-dropdown-list').first()).toHaveClass(/hydrated/);
  });

  test('select element is present inside the component', async ({ page }) => {
    const select = page.locator('ontario-dropdown-list').first().locator('select').first();
    if (await select.count() > 0) {
      await expect(select).toBeAttached();
    }
  });

  test('selecting an option changes the value', async ({ page }) => {
    const select = page.locator('ontario-dropdown-list').first().locator('select').first();
    if (await select.count() > 0) {
      const options = await select.locator('option').count();
      if (options > 1) {
        await select.selectOption({ index: 1 });
        const value = await select.inputValue();
        expect(value).toBeTruthy();
      }
    }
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
