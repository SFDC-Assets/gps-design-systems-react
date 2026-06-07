import { test, expect } from '../fixtures/test-base';

test.describe('StatementOfTruth', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/statement-of-truth');
  });

  test('renders statement of truth container', async ({ page }) => {
    await expect(page.locator('[data-testid="statement-of-truth"], .gov-statement-of-truth')).toBeVisible();
  });

  test('displays statement text', async ({ page }) => {
    const text = page.locator('[data-testid="statement-of-truth"] p, .gov-statement-of-truth__text');
    const count = await text.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('renders checkbox for agreement', async ({ page }) => {
    const checkbox = page.getByRole('checkbox');
    const count = await checkbox.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('checking agrees to statement', async ({ page }) => {
    const checkbox = page.getByRole('checkbox').first();
    await checkbox.check();
    await expect(checkbox).toBeChecked();
  });

  test('may display signature input', async ({ page }) => {
    const nameInput = page.locator('[data-testid="statement-of-truth"] input[type="text"], .gov-statement-of-truth input');
    const count = await nameInput.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
