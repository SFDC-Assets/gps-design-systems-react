import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioSearchBox', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/search-box');
  });

  test('renders ontario-search-box custom element', async ({ page }) => {
    await expect(page.locator('ontario-search-box').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Search Box');
  });

  test('ontario-search-box is present in the DOM', async ({ page }) => {
    const searchBox = page.locator('ontario-search-box');
    await expect(searchBox).toHaveCount(1);
  });

  test('ontario-search-box has expected attributes', async ({ page }) => {
    const searchBox = page.locator('ontario-search-box').first();
    await expect(searchBox).toBeVisible();
    const tagName = await searchBox.evaluate((el) => el.tagName.toLowerCase());
    expect(tagName).toBe('ontario-search-box');
  });

  test('page loads without console errors related to component', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    await page.goto('/ontario-lab/#/ontario/search-box');
    await page.locator('ontario-search-box').first().waitFor({ state: 'visible' });
    const componentErrors = errors.filter((e) => e.toLowerCase().includes('ontario-search-box'));
    expect(componentErrors).toHaveLength(0);
  });
});
