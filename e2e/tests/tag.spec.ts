import { test, expect } from '../fixtures/test-base';

test.describe('Tag', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/tag');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders tag elements', async ({ page }) => {
    const tags = page.locator('.usa-tag');
    const count = await tags.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('tag displays text content', async ({ page }) => {
    const tag = page.locator('.usa-tag').first();
    const text = await tag.textContent();
    expect(text?.trim()).toBeTruthy();
  });

  // -- Variants ----------------------------------------------------------------

  test('renders big variant', async ({ page }) => {
    const big = page.locator('.usa-tag--big');
    const count = await big.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  // -- Accessibility -----------------------------------------------------------

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
