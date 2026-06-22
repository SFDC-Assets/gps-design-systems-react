import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioCriticalAlert', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/critical-alert');
  });

  test('renders ontario-critical-alert custom element', async ({ page }) => {
    await expect(page.locator('ontario-critical-alert').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toHaveText('Critical Alert');
  });

  test('ontario-critical-alert element is present in the DOM', async ({ page }) => {
    const count = await page.locator('ontario-critical-alert').count();
    expect(count).toBeGreaterThan(0);
  });

  test('ontario-critical-alert has expected tag name', async ({ page }) => {
    const element = page.locator('ontario-critical-alert').first();
    await expect(element).toBeVisible();
    const tagName = await element.evaluate((el) => el.tagName.toLowerCase());
    expect(tagName).toBe('ontario-critical-alert');
  });

  test('page loads without errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto('/ontario-lab/#/ontario/critical-alert');
    await page.locator('ontario-critical-alert').first().waitFor({ state: 'visible' });
    expect(errors).toHaveLength(0);
  });
});
