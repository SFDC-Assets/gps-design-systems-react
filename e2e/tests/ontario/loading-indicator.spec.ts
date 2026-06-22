import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioLoadingIndicator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/loading-indicator');
  });

  test('renders ontario-loading-indicator custom element', async ({ page }) => {
    await expect(page.locator('ontario-loading-indicator').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Loading Indicator');
  });

  test('ontario-loading-indicator element is present in the DOM', async ({ page }) => {
    const count = await page.locator('ontario-loading-indicator').count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('loading indicator has expected tag name', async ({ page }) => {
    const element = page.locator('ontario-loading-indicator').first();
    await expect(element).toBeVisible();
    const tagName = await element.evaluate((el) => el.tagName.toLowerCase());
    expect(tagName).toBe('ontario-loading-indicator');
  });

  test('loading indicator is rendered within the page content area', async ({ page }) => {
    const element = page.locator('ontario-loading-indicator').first();
    await expect(element).toBeVisible();
    const boundingBox = await element.boundingBox();
    expect(boundingBox).not.toBeNull();
    expect(boundingBox!.width).toBeGreaterThan(0);
    expect(boundingBox!.height).toBeGreaterThan(0);
  });
});
