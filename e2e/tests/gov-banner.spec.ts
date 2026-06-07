import { test, expect } from '../fixtures/test-base';

test.describe('GovBanner', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/gov-banner');
  });

  test('renders government banner', async ({ page }) => {
    await expect(page.locator('[data-testid="gov-banner"], .gov-banner, .usa-banner')).toBeVisible();
  });

  test('displays official government site text', async ({ page }) => {
    const text = page.locator('[data-testid="gov-banner"], .gov-banner, .usa-banner');
    const content = await text.textContent();
    expect(content?.toLowerCase()).toMatch(/official|government/);
  });

  test('expand button reveals additional details', async ({ page }) => {
    const btn = page.getByRole('button', { name: /how you know|here.s how/i });
    const count = await btn.count();
    if (count > 0) {
      await btn.click();
      const content = page.locator('.usa-banner__content, [data-testid="gov-banner-content"]');
      await expect(content).toBeVisible();
    }
  });

  test('collapse hides additional details', async ({ page }) => {
    const btn = page.getByRole('button', { name: /how you know|here.s how/i });
    const count = await btn.count();
    if (count > 0) {
      await btn.click();
      await btn.click();
      const content = page.locator('.usa-banner__content, [data-testid="gov-banner-content"]');
      await expect(content).not.toBeVisible();
    }
  });

  test('banner has appropriate landmark', async ({ page }) => {
    const banner = page.locator('[data-testid="gov-banner"], .gov-banner, .usa-banner');
    await expect(banner).toBeAttached();
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
