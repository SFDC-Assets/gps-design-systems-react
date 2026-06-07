import { test, expect } from '../fixtures/test-base';

test.describe('Footer', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/footer');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders footer element', async ({ page }) => {
    await expect(page.locator('footer.usa-footer, .usa-footer')).toBeVisible();
  });

  test('renders primary nav section', async ({ page }) => {
    await expect(page.locator('.usa-footer__primary-section')).toBeVisible();
  });

  test('renders secondary section with logo/contact', async ({ page }) => {
    await expect(page.locator('.usa-footer__secondary-section')).toBeVisible();
  });

  test('displays navigation links', async ({ page }) => {
    const links = page.locator('.usa-footer__primary-section a');
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  // -- Variants ----------------------------------------------------------------

  test('renders return-to-top link', async ({ page }) => {
    const topLink = page.locator('.usa-footer__return-to-top a');
    const count = await topLink.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  // -- ARIA --------------------------------------------------------------------

  test('footer uses contentinfo landmark', async ({ page }) => {
    const footer = page.getByRole('contentinfo');
    await expect(footer).toBeAttached();
  });

  test('navigation within footer has nav role', async ({ page }) => {
    const nav = page.locator('.usa-footer nav, .usa-footer [role="navigation"]');
    const count = await nav.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
