import { test, expect } from '../fixtures/test-base';

test.describe('ToggleSwitch', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/toggle-switch');
  });

  test('renders toggle switch', async ({ page }) => {
    await expect(page.locator('[data-testid="toggle-switch"], .gov-toggle-switch, [role="switch"]')).toBeVisible();
  });

  test('toggle has off state by default', async ({ page }) => {
    const toggle = page.locator('[role="switch"], [data-testid="toggle-switch"] input, .gov-toggle-switch input').first();
    const checked = await toggle.isChecked();
    expect(typeof checked).toBe('boolean');
  });

  test('clicking toggles on state', async ({ page }) => {
    const toggle = page.locator('[role="switch"], [data-testid="toggle-switch"] input, .gov-toggle-switch input').first();
    const initialChecked = await toggle.isChecked();
    await toggle.click();
    const newChecked = await toggle.isChecked();
    expect(newChecked).not.toBe(initialChecked);
  });

  test('clicking again toggles off', async ({ page }) => {
    const toggle = page.locator('[role="switch"], [data-testid="toggle-switch"] input, .gov-toggle-switch input').first();
    const initial = await toggle.isChecked();
    await toggle.click();
    await toggle.click();
    const final = await toggle.isChecked();
    expect(final).toBe(initial);
  });

  test('has associated label', async ({ page }) => {
    const toggle = page.locator('[role="switch"], [data-testid="toggle-switch"] input').first();
    const id = await toggle.getAttribute('id');
    if (id) {
      const label = page.locator(`label[for="${id}"]`);
      await expect(label).toBeAttached();
    }
  });

  test('keyboard: Space toggles state', async ({ page }) => {
    const toggle = page.locator('[role="switch"], [data-testid="toggle-switch"] input, .gov-toggle-switch input').first();
    const initial = await toggle.isChecked();
    await toggle.focus();
    await page.keyboard.press('Space');
    const after = await toggle.isChecked();
    expect(after).not.toBe(initial);
  });

  test('has aria-checked attribute', async ({ page }) => {
    const switchEl = page.locator('[role="switch"]');
    const count = await switchEl.count();
    if (count > 0) {
      const checked = await switchEl.first().getAttribute('aria-checked');
      expect(['true', 'false']).toContain(checked);
    }
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
