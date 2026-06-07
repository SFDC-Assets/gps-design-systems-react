import { test, expect } from '../fixtures/test-base';

test.describe('SkipNav', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/skip-nav');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders skip navigation link', async ({ page }) => {
    await expect(page.locator('.usa-skipnav, a[href="#main-content"]')).toBeAttached();
  });

  test('skip link targets main content', async ({ page }) => {
    const link = page.locator('.usa-skipnav, a[href="#main-content"]').first();
    const href = await link.getAttribute('href');
    expect(href).toMatch(/#main-content|#content/);
  });

  // -- Keyboard interaction ----------------------------------------------------

  test('skip link becomes visible on focus', async ({ page }) => {
    const link = page.locator('.usa-skipnav, a[href="#main-content"]').first();
    await link.focus();
    await expect(link).toBeVisible();
  });

  test('activating skip link moves focus to main content', async ({ page }) => {
    const link = page.locator('.usa-skipnav, a[href="#main-content"]').first();
    await link.focus();
    await page.keyboard.press('Enter');
    const focused = page.locator(':focus');
    const id = await focused.getAttribute('id');
    expect(id).toMatch(/main-content|content/);
  });

  // -- Accessibility -----------------------------------------------------------

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
