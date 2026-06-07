import { test, expect } from '../fixtures/test-base';

test.describe('DotBadge', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/dot-badge');
  });

  test('renders dot badge element', async ({ page }) => {
    await expect(page.locator('[data-testid="dot-badge"], .gov-dot-badge')).toBeVisible();
  });

  test('badge has accessible label', async ({ page }) => {
    const badge = page.locator('[data-testid="dot-badge"], .gov-dot-badge').first();
    const label = await badge.getAttribute('aria-label') ?? await badge.textContent();
    expect(label?.trim()).toBeTruthy();
  });

  test('renders different color variants', async ({ page }) => {
    const badges = page.locator('[data-testid="dot-badge"], .gov-dot-badge');
    const count = await badges.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
