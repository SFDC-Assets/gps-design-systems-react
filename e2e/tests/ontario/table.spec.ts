import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioTable', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/table');
  });

  test('renders ontario-table custom element', async ({ page }) => {
    await expect(page.locator('ontario-table').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Table');
  });

  test('ontario-table element is present in the DOM', async ({ page }) => {
    const table = page.locator('ontario-table');
    await expect(table).toHaveCount(1);
  });

  test('page URL contains ontario/table route', async ({ page }) => {
    expect(page.url()).toContain('#/ontario/table');
  });
});
