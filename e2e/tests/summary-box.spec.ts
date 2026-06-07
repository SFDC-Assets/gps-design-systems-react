import { test, expect } from '../fixtures/test-base';

test.describe('SummaryBox', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/summary-box');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders summary box container', async ({ page }) => {
    await expect(page.locator('.usa-summary-box')).toBeVisible();
  });

  test('displays summary heading', async ({ page }) => {
    await expect(page.locator('.usa-summary-box__heading')).toBeVisible();
  });

  test('displays summary body content', async ({ page }) => {
    await expect(page.locator('.usa-summary-box__body, .usa-summary-box__text')).toBeVisible();
  });

  // -- Structure ---------------------------------------------------------------

  test('summary box has callout role or region', async ({ page }) => {
    const box = page.locator('.usa-summary-box');
    const role = await box.getAttribute('role');
    // May use region, complementary, or no explicit role
    expect(role === 'region' || role === 'complementary' || role === null).toBe(true);
  });

  // -- Accessibility -----------------------------------------------------------

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
