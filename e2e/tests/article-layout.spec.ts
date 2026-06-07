import { test, expect } from '../fixtures/test-base';

test.describe('ArticleLayout', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/article-layout');
  });

  test('renders article container', async ({ page }) => {
    await expect(page.locator('article, [data-testid="article-layout"]')).toBeVisible();
  });

  test('displays article heading', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('displays article body content', async ({ page }) => {
    const content = page.locator('article p, [data-testid="article-layout"] p');
    const count = await content.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('renders metadata section (date, author)', async ({ page }) => {
    const meta = page.locator('[data-testid="article-meta"], .gov-article__meta, time');
    const count = await meta.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
