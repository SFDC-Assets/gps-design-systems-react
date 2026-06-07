import { test, expect } from '../fixtures/test-base';

test.describe('Download', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/download');
  });

  test('renders download component', async ({ page }) => {
    await expect(page.locator('[data-testid="download"], .gov-download')).toBeVisible();
  });

  test('displays file name', async ({ page }) => {
    const name = page.locator('[data-testid="download-name"], .gov-download__name');
    await expect(name.first()).toBeVisible();
  });

  test('displays file size or type metadata', async ({ page }) => {
    const meta = page.locator('[data-testid="download-meta"], .gov-download__meta, .gov-download__size');
    const count = await meta.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('download link has href attribute', async ({ page }) => {
    const link = page.locator('[data-testid="download"] a, .gov-download a');
    const href = await link.first().getAttribute('href');
    expect(href).toBeTruthy();
  });

  test('link has download attribute or target', async ({ page }) => {
    const link = page.locator('[data-testid="download"] a, .gov-download a').first();
    const dl = await link.getAttribute('download');
    const target = await link.getAttribute('target');
    expect(dl !== null || target !== null).toBe(true);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
