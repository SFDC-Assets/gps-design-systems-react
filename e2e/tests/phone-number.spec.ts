import { test, expect } from '../fixtures/test-base';

test.describe('PhoneNumber', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/phone-number');
  });

  test('renders phone number component', async ({ page }) => {
    await expect(page.locator('[data-testid="phone-number"], .gov-phone-number')).toBeVisible();
  });

  test('displays formatted phone number', async ({ page }) => {
    const phone = page.locator('[data-testid="phone-number"], .gov-phone-number');
    const text = await phone.textContent();
    expect(text).toMatch(/\d/);
  });

  test('phone link uses tel: protocol', async ({ page }) => {
    const link = page.locator('[data-testid="phone-number"] a[href^="tel:"], .gov-phone-number a[href^="tel:"]');
    const count = await link.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
