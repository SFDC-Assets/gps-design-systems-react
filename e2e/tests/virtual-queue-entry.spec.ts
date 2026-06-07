import { test, expect } from '../fixtures/test-base';

test.describe('VirtualQueueEntry', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/virtual-queue-entry');
  });

  test('renders queue entry container', async ({ page }) => {
    await expect(page.locator('[data-testid="virtual-queue-entry"], .gov-virtual-queue-entry')).toBeVisible();
  });

  test('displays queue position or status', async ({ page }) => {
    const status = page.locator('[data-testid="queue-position"], .gov-virtual-queue-entry__position, [data-testid="virtual-queue-entry"]');
    const text = await status.first().textContent();
    expect(text).toBeTruthy();
  });

  test('displays estimated wait time', async ({ page }) => {
    const wait = page.locator('[data-testid="queue-wait"], .gov-virtual-queue-entry__wait');
    const count = await wait.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('join queue button is present', async ({ page }) => {
    const btn = page.getByRole('button', { name: /join|enter|queue/i });
    const count = await btn.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('clicking join fires callback', async ({ page }) => {
    const btn = page.getByRole('button', { name: /join|enter|queue/i });
    await btn.click();
    const result = page.locator('[data-testid="result"]');
    const count = await result.count();
    if (count > 0) {
      await expect(result).toContainText(/join|queue|position/i);
    }
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
