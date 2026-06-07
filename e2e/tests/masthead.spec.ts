import { test, expect } from '../fixtures/test-base';

test.describe('Masthead', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/masthead');
  });

  test('renders masthead container', async ({ page }) => {
    await expect(page.locator('[data-testid="masthead"], .gov-masthead')).toBeVisible();
  });

  test('displays site name/logo', async ({ page }) => {
    const logo = page.locator('[data-testid="masthead"] img, [data-testid="masthead-logo"], .gov-masthead__logo');
    const title = page.locator('[data-testid="masthead"] h1, .gov-masthead__title');
    const logoCount = await logo.count();
    const titleCount = await title.count();
    expect(logoCount + titleCount).toBeGreaterThanOrEqual(1);
  });

  test('renders navigation elements', async ({ page }) => {
    const nav = page.locator('[data-testid="masthead"] nav, .gov-masthead nav, .gov-masthead a');
    const count = await nav.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
