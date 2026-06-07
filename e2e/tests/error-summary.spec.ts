import { test, expect } from '../fixtures/test-base';

test.describe('ErrorSummary', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/error-summary');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders error summary container', async ({ page }) => {
    await expect(page.locator('.usa-error-message, [data-testid="error-summary"]')).toBeVisible();
  });

  test('displays heading text', async ({ page }) => {
    await expect(page.getByRole('heading')).toBeVisible();
  });

  test('displays list of error links', async ({ page }) => {
    const links = page.locator('[data-testid="error-summary"] a, .usa-error-message a');
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  // -- Interaction -------------------------------------------------------------

  test('clicking error link focuses target field', async ({ page }) => {
    const link = page.locator('[data-testid="error-summary"] a, .usa-error-message a').first();
    const count = await link.count();
    if (count > 0) {
      await link.click();
      const focused = page.locator(':focus');
      const tag = await focused.evaluate((el) => el.tagName.toLowerCase());
      expect(['input', 'select', 'textarea']).toContain(tag);
    }
  });

  // -- ARIA --------------------------------------------------------------------

  test('error summary has role="alert" or aria-live', async ({ page }) => {
    const container = page.locator('[role="alert"], [aria-live="assertive"], [aria-live="polite"]');
    const count = await container.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
