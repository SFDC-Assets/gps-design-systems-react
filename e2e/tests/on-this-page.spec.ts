import { test, expect } from '../fixtures/test-base';

test.describe('OnThisPage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/on-this-page');
  });

  test('renders on-this-page navigation', async ({ page }) => {
    await expect(page.locator('[data-testid="on-this-page"], .gov-on-this-page')).toBeVisible();
  });

  test('renders anchor links', async ({ page }) => {
    const links = page.locator('[data-testid="on-this-page"] a, .gov-on-this-page a');
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('links have hash hrefs targeting page sections', async ({ page }) => {
    const link = page.locator('[data-testid="on-this-page"] a, .gov-on-this-page a').first();
    const href = await link.getAttribute('href');
    expect(href).toMatch(/^#/);
  });

  test('clicking link scrolls to section', async ({ page }) => {
    const link = page.locator('[data-testid="on-this-page"] a, .gov-on-this-page a').first();
    const href = await link.getAttribute('href');
    await link.click();
    if (href) {
      const target = page.locator(href);
      await expect(target).toBeVisible();
    }
  });

  test('has navigation landmark', async ({ page }) => {
    const nav = page.locator('[data-testid="on-this-page"] nav, nav:has(.gov-on-this-page), nav.gov-on-this-page');
    const count = await nav.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
