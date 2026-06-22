import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioAside', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/aside');
  });

  test('renders ontario-aside custom element', async ({ page }) => {
    await expect(page.locator('ontario-aside').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Aside');
  });

  test('ontario-aside element is present in the DOM', async ({ page }) => {
    const aside = page.locator('ontario-aside');
    await expect(aside).toHaveCount(1);
  });

  test('ontario-aside element has expected tag name', async ({ page }) => {
    const aside = page.locator('ontario-aside').first();
    await expect(aside).toBeVisible();
    const tagName = await aside.evaluate((el) => el.tagName.toLowerCase());
    expect(tagName).toBe('ontario-aside');
  });
});
