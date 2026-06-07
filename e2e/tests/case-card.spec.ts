import { test, expect } from '../fixtures/test-base';

test.describe('CaseCard', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/case-card');
  });

  test('renders case card', async ({ page }) => {
    await expect(page.locator('[data-testid="case-card"], .gov-case-card')).toBeVisible();
  });

  test('displays case title', async ({ page }) => {
    const title = page.locator('[data-testid="case-card"] h3, .gov-case-card__title');
    await expect(title.first()).toBeVisible();
  });

  test('displays case status', async ({ page }) => {
    const status = page.locator('[data-testid="case-status"], .gov-case-card__status');
    await expect(status.first()).toBeVisible();
  });

  test('displays case ID or reference number', async ({ page }) => {
    const ref = page.locator('[data-testid="case-ref"], .gov-case-card__ref');
    const count = await ref.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('card links to case detail', async ({ page }) => {
    const link = page.locator('[data-testid="case-card"] a, .gov-case-card a');
    const count = await link.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
