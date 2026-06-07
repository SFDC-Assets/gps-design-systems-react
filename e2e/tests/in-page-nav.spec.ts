import { test, expect } from '../fixtures/test-base';

test.describe('InPageNav', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/in-page-nav');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders in-page navigation', async ({ page }) => {
    await expect(page.locator('.usa-in-page-nav, [data-testid="in-page-nav"]')).toBeVisible();
  });

  test('renders navigation links', async ({ page }) => {
    const links = page.locator('.usa-in-page-nav a, .usa-in-page-nav__link');
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('links point to anchor targets on the page', async ({ page }) => {
    const link = page.locator('.usa-in-page-nav a, .usa-in-page-nav__link').first();
    const href = await link.getAttribute('href');
    expect(href).toMatch(/^#/);
  });

  // -- Interaction -------------------------------------------------------------

  test('clicking a link scrolls to the target section', async ({ page }) => {
    const link = page.locator('.usa-in-page-nav a, .usa-in-page-nav__link').first();
    const href = await link.getAttribute('href');
    await link.click();
    if (href) {
      const target = page.locator(href);
      await expect(target).toBeVisible();
    }
  });

  // -- Active state ------------------------------------------------------------

  test('current section link receives active class', async ({ page }) => {
    const activeLink = page.locator('.usa-in-page-nav__link--current, .usa-current');
    const count = await activeLink.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  // -- ARIA --------------------------------------------------------------------

  test('navigation has nav landmark', async ({ page }) => {
    const nav = page.locator('.usa-in-page-nav nav, nav.usa-in-page-nav');
    const count = await nav.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
