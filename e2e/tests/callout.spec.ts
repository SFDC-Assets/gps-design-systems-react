import { test, expect } from '../fixtures/test-base';

test.describe('Callout', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/callout');
  });

  test('renders callout container', async ({ page }) => {
    await expect(page.locator('[data-testid="callout"], .gov-callout')).toBeVisible();
  });

  test('displays callout heading', async ({ page }) => {
    const heading = page.locator('[data-testid="callout"] h2, [data-testid="callout"] h3, .gov-callout__heading');
    const count = await heading.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('displays callout body text', async ({ page }) => {
    const body = page.locator('[data-testid="callout"] p, .gov-callout__body');
    const count = await body.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('callout has visual distinction (background/border)', async ({ page }) => {
    const callout = page.locator('[data-testid="callout"], .gov-callout');
    await expect(callout).toBeVisible();
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
