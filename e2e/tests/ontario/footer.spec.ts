import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioFooter', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/footer');
  });

  test('renders ontario-footer custom element', async ({ page }) => {
    await expect(page.locator('ontario-footer').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1').first()).toHaveText('Footer');
  });

  test('ontario-footer element is present in the DOM', async ({ page }) => {
    const footer = page.locator('ontario-footer');
    await expect(footer).toHaveCount(1);
  });

  test('ontario-footer has expected tag name', async ({ page }) => {
    const footer = page.locator('ontario-footer').first();
    await expect(footer).toBeVisible();
    const tagName = await footer.evaluate((el) => el.tagName.toLowerCase());
    expect(tagName).toBe('ontario-footer');
  });

  test('page loads without errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto('/ontario-lab/#/ontario/footer');
    await page.locator('ontario-footer').first().waitFor({ state: 'visible' });
    expect(errors).toHaveLength(0);
  });
});
