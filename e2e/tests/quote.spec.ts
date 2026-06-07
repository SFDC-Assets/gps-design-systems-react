import { test, expect } from '../fixtures/test-base';

test.describe('Quote', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/quote');
  });

  test('renders quote element', async ({ page }) => {
    await expect(page.locator('blockquote, [data-testid="quote"], .gov-quote')).toBeVisible();
  });

  test('displays quote text', async ({ page }) => {
    const quote = page.locator('blockquote, [data-testid="quote"], .gov-quote');
    const text = await quote.textContent();
    expect(text?.trim()).toBeTruthy();
  });

  test('displays attribution/citation', async ({ page }) => {
    const cite = page.locator('cite, figcaption, [data-testid="quote-attribution"], .gov-quote__attribution');
    const count = await cite.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
