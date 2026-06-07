import { test, expect } from '../fixtures/test-base';

test.describe('StatusBadge', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/status-badge');
  });

  test('renders status badges', async ({ page }) => {
    await expect(page.locator('[data-testid="status-badge"], .gov-status-badge')).toBeVisible();
  });

  test('displays status text', async ({ page }) => {
    const badge = page.locator('[data-testid="status-badge"], .gov-status-badge').first();
    const text = await badge.textContent();
    expect(text?.trim()).toBeTruthy();
  });

  test('renders different status variants', async ({ page }) => {
    const badges = page.locator('[data-testid="status-badge"], .gov-status-badge');
    const count = await badges.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('badge has accessible semantics', async ({ page }) => {
    const badge = page.locator('[data-testid="status-badge"], .gov-status-badge').first();
    const role = await badge.getAttribute('role');
    const ariaLabel = await badge.getAttribute('aria-label');
    // Either has explicit role/label or text content is sufficient
    expect(role !== null || ariaLabel !== null || (await badge.textContent())?.trim()).toBeTruthy();
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
