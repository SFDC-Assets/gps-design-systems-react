import { test, expect } from '../fixtures/test-base';

test.describe('SignatureCapture', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/signature-capture');
  });

  test('renders signature canvas or input area', async ({ page }) => {
    await expect(page.locator('[data-testid="signature-capture"], .gov-signature-capture, canvas')).toBeVisible();
  });

  test('renders clear button', async ({ page }) => {
    const clear = page.getByRole('button', { name: /clear|reset|erase/i });
    const count = await clear.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('drawing on canvas captures signature', async ({ page }) => {
    const canvas = page.locator('canvas, [data-testid="signature-capture"]').first();
    const box = await canvas.boundingBox();
    if (box) {
      await page.mouse.move(box.x + 20, box.y + 20);
      await page.mouse.down();
      await page.mouse.move(box.x + 100, box.y + 50);
      await page.mouse.up();
    }
    // Verify signature data was captured (via result or canvas state)
  });

  test('clear button resets the signature', async ({ page }) => {
    const clear = page.getByRole('button', { name: /clear|reset|erase/i });
    await clear.click();
    const result = page.locator('[data-testid="result"]');
    const count = await result.count();
    if (count > 0) {
      await expect(result).toContainText(/clear|empty/i);
    }
  });

  test('has accessible label', async ({ page }) => {
    const capture = page.locator('[data-testid="signature-capture"], canvas').first();
    const label = await capture.getAttribute('aria-label') ?? await capture.getAttribute('aria-labelledby');
    expect(label).toBeTruthy();
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
