import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioCardCollection', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/card-collection');
  });

  test('renders ontario-card-collection custom element', async ({ page }) => {
    await expect(page.locator('ontario-card-collection').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Card Collection');
  });

  test('ontario-card-collection element is present in the DOM', async ({ page }) => {
    const count = await page.locator('ontario-card-collection').count();
    expect(count).toBeGreaterThan(0);
  });

  test('page loads without console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    await page.goto('/ontario-lab/#/ontario/card-collection');
    await page.locator('ontario-card-collection').first().waitFor({ state: 'visible' });
    expect(errors.filter(e => !e.includes('favicon'))).toHaveLength(0);
  });

  test('ontario-card-collection element has expected tag name', async ({ page }) => {
    const tagName = await page.locator('ontario-card-collection').first().evaluate(el => el.tagName.toLowerCase());
    expect(tagName).toBe('ontario-card-collection');
  });
});
