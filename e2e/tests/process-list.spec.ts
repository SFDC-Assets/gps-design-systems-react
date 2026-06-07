import { test, expect } from '../fixtures/test-base';

test.describe('ProcessList', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/process-list');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders process list container', async ({ page }) => {
    await expect(page.locator('.usa-process-list')).toBeVisible();
  });

  test('renders multiple process steps', async ({ page }) => {
    const items = page.locator('.usa-process-list__item');
    const count = await items.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('each step has a heading', async ({ page }) => {
    await expect(page.locator('.usa-process-list__heading').first()).toBeVisible();
  });

  // -- Structure ---------------------------------------------------------------

  test('process list uses ordered list semantics', async ({ page }) => {
    const ol = page.locator('ol.usa-process-list');
    await expect(ol).toBeAttached();
  });

  test('steps display descriptive content', async ({ page }) => {
    const content = page.locator('.usa-process-list__item p, .usa-process-list__item .usa-prose');
    const count = await content.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  // -- Accessibility -----------------------------------------------------------

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
