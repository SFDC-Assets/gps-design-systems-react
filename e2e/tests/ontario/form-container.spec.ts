import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioFormContainer', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/form-container');
  });

  test('renders ontario-form-container custom element', async ({ page }) => {
    await expect(page.locator('ontario-form-container').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Form Container');
  });

  test('ontario-form-container is present in the DOM', async ({ page }) => {
    const count = await page.locator('ontario-form-container').count();
    expect(count).toBeGreaterThan(0);
  });

  test('ontario-form-container renders children', async ({ page }) => {
    const container = page.locator('ontario-form-container').first();
    await expect(container).toBeVisible();
    const children = container.locator('*');
    const childCount = await children.count();
    expect(childCount).toBeGreaterThan(0);
  });
});
