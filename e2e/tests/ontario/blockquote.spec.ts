import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioBlockquote', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/blockquote');
  });

  test('renders ontario-blockquote custom element', async ({ page }) => {
    await expect(page.locator('ontario-blockquote').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Blockquote');
  });

  test('at least one ontario-blockquote element is present on the page', async ({ page }) => {
    const count = await page.locator('ontario-blockquote').count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('ontario-blockquote element is attached to the DOM', async ({ page }) => {
    const element = page.locator('ontario-blockquote').first();
    await expect(element).toBeAttached();
  });

  test('page loads without console errors related to ontario-blockquote', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    await page.goto('/ontario-lab/#/ontario/blockquote');
    await page.locator('ontario-blockquote').first().waitFor({ state: 'visible' });
    const blockquoteErrors = errors.filter((e) => e.toLowerCase().includes('ontario-blockquote'));
    expect(blockquoteErrors).toHaveLength(0);
  });
});
