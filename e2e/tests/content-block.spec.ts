import { test, expect } from '../fixtures/test-base';

test.describe('ContentBlock', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/content-block');
  });

  test('renders content block container', async ({ page }) => {
    await expect(page.locator('[data-testid="content-block"], .gov-content-block')).toBeVisible();
  });

  test('displays heading', async ({ page }) => {
    const heading = page.locator('[data-testid="content-block"] h2, [data-testid="content-block"] h3, .gov-content-block__heading');
    await expect(heading.first()).toBeVisible();
  });

  test('displays body text', async ({ page }) => {
    const body = page.locator('[data-testid="content-block"] p, .gov-content-block__body');
    const count = await body.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
