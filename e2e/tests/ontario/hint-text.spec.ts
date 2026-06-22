import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioHintText', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/hint-text');
  });

  test('renders ontario-hint-text custom element', async ({ page }) => {
    await expect(page.locator('ontario-hint-text').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Hint Text');
  });

  test('ontario-hint-text element exists in the DOM', async ({ page }) => {
    const count = await page.locator('ontario-hint-text').count();
    expect(count).toBeGreaterThan(0);
  });

  test('ontario-hint-text element is attached to the page', async ({ page }) => {
    const element = page.locator('ontario-hint-text').first();
    await expect(element).toBeAttached();
  });
});
