import { test, expect } from '../fixtures/test-base';

test.describe('PhaseBanner', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/phase-banner');
  });

  test('renders phase banner', async ({ page }) => {
    await expect(page.locator('[data-testid="phase-banner"], .gov-phase-banner')).toBeVisible();
  });

  test('displays phase tag (Alpha/Beta)', async ({ page }) => {
    const tag = page.locator('[data-testid="phase-tag"], .gov-phase-banner__tag');
    await expect(tag.first()).toBeVisible();
    const text = await tag.first().textContent();
    expect(text?.toLowerCase()).toMatch(/alpha|beta|prototype/);
  });

  test('displays feedback link or message', async ({ page }) => {
    const banner = page.locator('[data-testid="phase-banner"], .gov-phase-banner');
    const text = await banner.textContent();
    expect(text?.toLowerCase()).toMatch(/feedback|new service|testing/);
  });

  test('feedback link is clickable when present', async ({ page }) => {
    const link = page.locator('[data-testid="phase-banner"] a, .gov-phase-banner a');
    const count = await link.count();
    if (count > 0) {
      const href = await link.first().getAttribute('href');
      expect(href).toBeTruthy();
    }
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
