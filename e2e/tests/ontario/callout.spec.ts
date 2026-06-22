import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioCallout', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/callout');
  });

  test('renders ontario-callout custom element', async ({ page }) => {
    await expect(page.locator('ontario-callout').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toHaveText('Callout');
  });

  test('ontario-callout element is present in the DOM', async ({ page }) => {
    const count = await page.locator('ontario-callout').count();
    expect(count).toBeGreaterThan(0);
  });

  test('ontario-callout has expected tag name', async ({ page }) => {
    const el = page.locator('ontario-callout').first();
    await expect(el).toBeVisible();
    const tagName = await el.evaluate((node) => node.tagName.toLowerCase());
    expect(tagName).toBe('ontario-callout');
  });

  test('page loads without console errors for callout component', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    await page.goto('/ontario-lab/#/ontario/callout');
    await page.locator('ontario-callout').first().waitFor({ state: 'visible' });
    const stencilErrors = errors.filter((e) => e.includes('ontario-callout'));
    expect(stencilErrors).toHaveLength(0);
  });
});
