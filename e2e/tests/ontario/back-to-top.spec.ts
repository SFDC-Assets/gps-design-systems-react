import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioBackToTop', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/back-to-top');
  });

  test('renders ontario-back-to-top custom element', async ({ page }) => {
    await expect(page.locator('ontario-back-to-top').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Back To Top');
  });

  test('ontario-back-to-top is present in the DOM', async ({ page }) => {
    const count = await page.locator('ontario-back-to-top').count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('ontario-back-to-top element has expected tag in document', async ({ page }) => {
    const element = page.locator('ontario-back-to-top').first();
    await expect(element).toBeAttached();
  });
});
