import { test, expect } from '../fixtures/test-base';

test.describe('UtilityList', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/utility-list');
  });

  test('renders utility list container', async ({ page }) => {
    await expect(page.locator('[data-testid="utility-list"], .gov-utility-list')).toBeVisible();
  });

  test('renders utility links', async ({ page }) => {
    const links = page.locator('[data-testid="utility-list"] a, .gov-utility-list a');
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('each link has accessible text', async ({ page }) => {
    const links = page.locator('[data-testid="utility-list"] a, .gov-utility-list a');
    const count = await links.count();
    for (let i = 0; i < Math.min(count, 3); i++) {
      const text = await links.nth(i).textContent();
      expect(text?.trim()).toBeTruthy();
    }
  });

  test('uses list semantics', async ({ page }) => {
    const list = page.locator('[data-testid="utility-list"] ul, [data-testid="utility-list"] ol, ul.gov-utility-list');
    const count = await list.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
