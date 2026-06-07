import { test, expect } from '../fixtures/test-base';

test.describe('PrefillNotice', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/prefill-notice');
  });

  test('renders prefill notice', async ({ page }) => {
    await expect(page.locator('[data-testid="prefill-notice"], .gov-prefill-notice')).toBeVisible();
  });

  test('displays informational message about prefilled data', async ({ page }) => {
    const notice = page.locator('[data-testid="prefill-notice"], .gov-prefill-notice');
    const text = await notice.textContent();
    expect(text?.toLowerCase()).toMatch(/prefill|pre-fill|saved|account/);
  });

  test('has info or status role', async ({ page }) => {
    const notice = page.locator('[role="status"], [role="note"], [data-testid="prefill-notice"]');
    const count = await notice.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
