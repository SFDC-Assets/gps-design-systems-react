import { test, expect } from '../fixtures/test-base';

test.describe('Icon', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/icon');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders icon elements', async ({ page }) => {
    const icons = page.locator('.usa-icon, svg.usa-icon');
    const count = await icons.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('renders icons at different sizes', async ({ page }) => {
    const sizedIcons = page.locator('[class*="usa-icon--size"]');
    const count = await sizedIcons.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  // -- ARIA --------------------------------------------------------------------

  test('decorative icons have aria-hidden="true"', async ({ page }) => {
    const icon = page.locator('.usa-icon').first();
    const hidden = await icon.getAttribute('aria-hidden');
    expect(hidden).toBe('true');
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
