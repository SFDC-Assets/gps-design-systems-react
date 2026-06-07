import { test, expect } from '../fixtures/test-base';

test.describe('ProseBlock', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/prose-block');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders prose block container', async ({ page }) => {
    await expect(page.locator('.usa-prose')).toBeVisible();
  });

  test('renders heading content', async ({ page }) => {
    const heading = page.locator('.usa-prose h1, .usa-prose h2, .usa-prose h3');
    const count = await heading.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('renders paragraph content', async ({ page }) => {
    await expect(page.locator('.usa-prose p').first()).toBeVisible();
  });

  // -- Sanitization ------------------------------------------------------------

  test('renders safe HTML without script injection', async ({ page }) => {
    const scripts = page.locator('.usa-prose script');
    const count = await scripts.count();
    expect(count).toBe(0);
  });

  // -- Accessibility -----------------------------------------------------------

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
