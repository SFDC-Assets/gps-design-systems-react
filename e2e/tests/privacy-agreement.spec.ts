import { test, expect } from '../fixtures/test-base';

test.describe('PrivacyAgreement', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/privacy-agreement');
  });

  test('renders privacy agreement container', async ({ page }) => {
    await expect(page.locator('[data-testid="privacy-agreement"], .gov-privacy-agreement')).toBeVisible();
  });

  test('displays agreement text', async ({ page }) => {
    const text = page.locator('[data-testid="privacy-agreement"] p, .gov-privacy-agreement__text');
    const count = await text.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('renders checkbox for acceptance', async ({ page }) => {
    const checkbox = page.getByRole('checkbox');
    const count = await checkbox.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('checking checkbox indicates agreement', async ({ page }) => {
    const checkbox = page.getByRole('checkbox').first();
    await checkbox.check();
    await expect(checkbox).toBeChecked();
  });

  test('unchecking revokes agreement', async ({ page }) => {
    const checkbox = page.getByRole('checkbox').first();
    await checkbox.check();
    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
