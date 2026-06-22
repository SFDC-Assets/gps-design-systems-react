import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioTextarea', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/textarea');
  });

  test('renders ontario-textarea custom element', async ({ page }) => {
    await expect(page.locator('ontario-textarea').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toHaveText('Textarea');
  });

  test('at least one ontario-textarea element is present on the page', async ({ page }) => {
    const count = await page.locator('ontario-textarea').count();
    expect(count).toBeGreaterThan(0);
  });

  test('ontario-textarea is attached to the DOM', async ({ page }) => {
    const textarea = page.locator('ontario-textarea').first();
    await expect(textarea).toBeAttached();
  });

  test('page URL contains ontario/textarea hash route', async ({ page }) => {
    await expect(page).toHaveURL(/ontario\/textarea/);
  });
});
