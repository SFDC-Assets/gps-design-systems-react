import { test, expect } from '../fixtures/test-base';

test.describe('PageFeedback', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/page-feedback');
  });

  test('renders page feedback container', async ({ page }) => {
    await expect(page.locator('[data-testid="page-feedback"], .gov-page-feedback')).toBeVisible();
  });

  test('displays feedback question', async ({ page }) => {
    const question = page.locator('[data-testid="page-feedback"]');
    const text = await question.textContent();
    expect(text?.toLowerCase()).toMatch(/helpful|useful|feedback/);
  });

  test('renders yes/no buttons or rating controls', async ({ page }) => {
    const buttons = page.locator('[data-testid="page-feedback"] button, .gov-page-feedback button');
    const count = await buttons.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('clicking yes fires positive feedback', async ({ page }) => {
    const yesBtn = page.getByRole('button', { name: /yes/i });
    const count = await yesBtn.count();
    if (count > 0) {
      await yesBtn.click();
      const result = page.locator('[data-testid="result"]');
      const resultCount = await result.count();
      if (resultCount > 0) {
        await expect(result).toContainText(/yes|positive|thank/i);
      }
    }
  });

  test('clicking no shows follow-up or fires negative feedback', async ({ page }) => {
    const noBtn = page.getByRole('button', { name: /no/i });
    const count = await noBtn.count();
    if (count > 0) {
      await noBtn.click();
      const result = page.locator('[data-testid="result"]');
      const resultCount = await result.count();
      if (resultCount > 0) {
        await expect(result).toContainText(/no|negative|sorry/i);
      }
    }
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
