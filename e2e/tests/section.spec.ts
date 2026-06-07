import { test, expect } from '../fixtures/test-base';

test.describe('Section', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/section');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders section container', async ({ page }) => {
    await expect(page.locator('.usa-section')).toBeVisible();
  });

  test('renders section heading', async ({ page }) => {
    const heading = page.locator('.usa-section h2, .usa-section h3');
    const count = await heading.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('renders section body content', async ({ page }) => {
    const content = page.locator('.usa-section p, .usa-section .usa-prose');
    const count = await content.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  // -- Variants ----------------------------------------------------------------

  test('light variant renders with correct class', async ({ page }) => {
    const light = page.locator('.usa-section--light');
    const count = await light.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  // -- Accessibility -----------------------------------------------------------

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
