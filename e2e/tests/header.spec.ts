import { test, expect } from '../fixtures/test-base';

test.describe('Header', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/header');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders header element', async ({ page }) => {
    await expect(page.locator('header.usa-header, .usa-header')).toBeVisible();
  });

  test('displays site title/logo', async ({ page }) => {
    await expect(page.locator('.usa-header .usa-logo, .usa-header__logo')).toBeVisible();
  });

  test('renders primary navigation', async ({ page }) => {
    await expect(page.locator('.usa-nav')).toBeAttached();
  });

  test('navigation contains menu items', async ({ page }) => {
    const items = page.locator('.usa-nav__primary-item, .usa-nav-primary .usa-nav__link');
    const count = await items.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  // -- Mobile menu toggle ------------------------------------------------------

  test('mobile menu button is present', async ({ page }) => {
    const btn = page.locator('.usa-menu-btn, [data-testid="menu-btn"]');
    await expect(btn).toBeAttached();
  });

  // -- ARIA --------------------------------------------------------------------

  test('header uses banner landmark role', async ({ page }) => {
    const header = page.getByRole('banner');
    await expect(header).toBeAttached();
  });

  test('nav element has navigation role', async ({ page }) => {
    const nav = page.locator('.usa-nav');
    await expect(nav).toBeAttached();
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
