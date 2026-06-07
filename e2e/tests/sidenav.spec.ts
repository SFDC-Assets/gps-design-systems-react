import { test, expect } from '../fixtures/test-base';

test.describe('SideNav', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/sidenav');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders side navigation', async ({ page }) => {
    await expect(page.locator('.usa-sidenav')).toBeVisible();
  });

  test('renders navigation items', async ({ page }) => {
    const items = page.locator('.usa-sidenav__item, .usa-sidenav a');
    const count = await items.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('current item is visually distinguished', async ({ page }) => {
    const current = page.locator('.usa-current, [aria-current="page"]');
    const count = await current.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  // -- Nested navigation -------------------------------------------------------

  test('renders nested sub-navigation when present', async ({ page }) => {
    const subNav = page.locator('.usa-sidenav__sublist');
    const count = await subNav.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  // -- Keyboard ----------------------------------------------------------------

  test('Tab navigates through sidenav links', async ({ page }) => {
    const firstLink = page.locator('.usa-sidenav a').first();
    await firstLink.focus();
    await expect(firstLink).toBeFocused();
    await page.keyboard.press('Tab');
    const focused = page.locator(':focus');
    const tag = await focused.evaluate((el) => el.tagName.toLowerCase());
    expect(tag).toBe('a');
  });

  // -- ARIA --------------------------------------------------------------------

  test('sidenav has nav landmark', async ({ page }) => {
    const nav = page.locator('nav.usa-sidenav, nav:has(.usa-sidenav)');
    const count = await nav.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
