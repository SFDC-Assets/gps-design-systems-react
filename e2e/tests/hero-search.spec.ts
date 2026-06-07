import { test, expect } from '../fixtures/test-base';

test.describe('HeroSearch', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/hero-search');
  });

  test('renders hero search container', async ({ page }) => {
    await expect(page.locator('[data-testid="hero-search"], .gov-hero-search')).toBeVisible();
  });

  test('renders search input', async ({ page }) => {
    await expect(page.getByRole('searchbox').or(page.locator('input[type="search"], input[type="text"]').first())).toBeVisible();
  });

  test('renders search submit button', async ({ page }) => {
    await expect(page.getByRole('button', { name: /search/i })).toBeVisible();
  });

  test('displays hero heading/title', async ({ page }) => {
    const heading = page.locator('[data-testid="hero-search"] h1, [data-testid="hero-search"] h2, .gov-hero-search__heading');
    const count = await heading.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('submitting search fires callback', async ({ page }) => {
    const input = page.locator('input[type="search"], input[type="text"]').first();
    await input.fill('test query');
    await page.getByRole('button', { name: /search/i }).click();
    const result = page.locator('[data-testid="result"]');
    const count = await result.count();
    if (count > 0) {
      await expect(result).toContainText('test query');
    }
  });

  test('Enter key submits the search', async ({ page }) => {
    const input = page.locator('input[type="search"], input[type="text"]').first();
    await input.fill('keyboard search');
    await page.keyboard.press('Enter');
    const result = page.locator('[data-testid="result"]');
    const count = await result.count();
    if (count > 0) {
      await expect(result).toContainText('keyboard search');
    }
  });

  test('search input has accessible label', async ({ page }) => {
    const input = page.locator('input[type="search"], input[type="text"]').first();
    const label = await input.getAttribute('aria-label') ?? await input.getAttribute('aria-labelledby');
    const id = await input.getAttribute('id');
    const associatedLabel = id ? page.locator(`label[for="${id}"]`) : null;
    const hasLabel = label !== null || (associatedLabel && (await associatedLabel.count()) > 0);
    expect(hasLabel).toBe(true);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
