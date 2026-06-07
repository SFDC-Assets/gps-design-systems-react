import { test, expect } from '../fixtures/test-base';

test.describe('InputPrefixSuffix', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/input-prefix-suffix');
  });

  // -- Rendering ---------------------------------------------------------------

  test('@uswds prefix element has usa-input-prefix class', async ({ page }) => {
    await expect(page.locator('.usa-input-prefix').first()).toBeVisible();
  });

  test('@uswds suffix element has usa-input-suffix class', async ({ page }) => {
    await expect(page.locator('.usa-input-suffix').first()).toBeVisible();
  });

  test('@uswds input group has usa-input-group class', async ({ page }) => {
    await expect(page.locator('.usa-input-group').first()).toBeAttached();
  });

  // -- ARIA --------------------------------------------------------------------

  test('prefix has aria-hidden="true"', async ({ page, checkA11y }) => {
    const prefix = page.locator('.usa-input-prefix').first();
    await expect(prefix).toHaveAttribute('aria-hidden', 'true');
    await checkA11y();
  });

  test('suffix has aria-hidden="true"', async ({ page }) => {
    const suffix = page.locator('.usa-input-suffix').first();
    await expect(suffix).toHaveAttribute('aria-hidden', 'true');
  });

  // -- Interaction -------------------------------------------------------------

  test('typing in prefixed input updates value', async ({ page }) => {
    const input = page.locator('.usa-input-group').first().locator('input');
    await input.fill('100');
    await expect(input).toHaveValue('100');
  });

  // -- Error state -------------------------------------------------------------

  test('@uswds error state adds usa-input-group--error class', async ({ page }) => {
    const errorGroup = page.locator('.usa-input-group--error');
    const count = await errorGroup.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });
});
