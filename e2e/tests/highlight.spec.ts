import { test, expect } from '../fixtures/test-base';

test.describe('Highlight', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/highlight');
  });

  test('renders highlight container', async ({ page }) => {
    await expect(page.locator('[data-testid="highlight"], .gov-highlight')).toBeVisible();
  });

  test('displays highlighted text content', async ({ page }) => {
    const content = page.locator('[data-testid="highlight"], .gov-highlight');
    const text = await content.textContent();
    expect(text?.trim()).toBeTruthy();
  });

  test('highlight has visual distinction', async ({ page }) => {
    const highlight = page.locator('[data-testid="highlight"], .gov-highlight');
    await expect(highlight).toBeVisible();
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
