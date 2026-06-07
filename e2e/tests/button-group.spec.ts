import { test, expect } from '../fixtures/test-base';

test.describe('ButtonGroup', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/button-group');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders button group container', async ({ page }) => {
    await expect(page.locator('.usa-button-group')).toBeVisible();
  });

  test('renders multiple buttons within group', async ({ page }) => {
    const buttons = page.locator('.usa-button-group .usa-button');
    const count = await buttons.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('renders segmented variant', async ({ page }) => {
    await expect(page.locator('.usa-button-group--segmented')).toBeAttached();
  });

  // -- Structure ---------------------------------------------------------------

  test('button group items use usa-button-group__item class', async ({ page }) => {
    const items = page.locator('.usa-button-group__item');
    const count = await items.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  // -- Keyboard ----------------------------------------------------------------

  test('Tab navigates between buttons in group', async ({ page }) => {
    const firstBtn = page.locator('.usa-button-group .usa-button').first();
    await firstBtn.focus();
    await expect(firstBtn).toBeFocused();
    await page.keyboard.press('Tab');
    const focused = page.locator(':focus');
    await expect(focused).toHaveClass(/usa-button/);
  });

  // -- Accessibility -----------------------------------------------------------

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
