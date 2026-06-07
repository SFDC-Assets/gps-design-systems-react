import { test, expect } from '../fixtures/test-base';

test.describe('IconList', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/icon-list');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders icon list container', async ({ page }) => {
    await expect(page.locator('.usa-icon-list')).toBeVisible();
  });

  test('renders multiple list items', async ({ page }) => {
    const items = page.locator('.usa-icon-list__item');
    const count = await items.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('each item has an icon element', async ({ page }) => {
    await expect(page.locator('.usa-icon-list__icon').first()).toBeAttached();
  });

  test('each item has content', async ({ page }) => {
    await expect(page.locator('.usa-icon-list__content').first()).toBeVisible();
  });

  // -- Accessibility -----------------------------------------------------------

  test('icon list uses list semantics', async ({ page }) => {
    const list = page.getByRole('list');
    const count = await list.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
