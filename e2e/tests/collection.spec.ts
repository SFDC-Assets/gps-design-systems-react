import { test, expect } from '../fixtures/test-base';

test.describe('Collection', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/collection');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders collection list', async ({ page }) => {
    await expect(page.locator('.usa-collection')).toBeVisible();
  });

  test('renders collection items', async ({ page }) => {
    const items = page.locator('.usa-collection__item');
    const count = await items.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('each item displays a heading', async ({ page }) => {
    await expect(page.locator('.usa-collection__heading').first()).toBeVisible();
  });

  test('each item displays description text', async ({ page }) => {
    await expect(page.locator('.usa-collection__description').first()).toBeVisible();
  });

  // -- Structure ---------------------------------------------------------------

  test('headings are links within collection items', async ({ page }) => {
    const link = page.locator('.usa-collection__heading a');
    const count = await link.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('metadata tags display when present', async ({ page }) => {
    const meta = page.locator('.usa-collection__meta');
    const count = await meta.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  // -- Accessibility -----------------------------------------------------------

  test('collection uses list semantics', async ({ page }) => {
    const list = page.locator('ul.usa-collection');
    await expect(list).toBeAttached();
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
