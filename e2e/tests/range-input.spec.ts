import { test, expect } from '../fixtures/test-base';

test.describe('RangeInput', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/range-input');
  });

  // -- Rendering ---------------------------------------------------------------

  test('@uswds range input has type="range"', async ({ page }) => {
    const input = page.locator('section[aria-label="Basic range"] input');
    await expect(input).toHaveAttribute('type', 'range');
  });

  test('@uswds range input has usa-range class', async ({ page }) => {
    const input = page.locator('section[aria-label="Basic range"] input');
    await expect(input).toHaveClass(/usa-range/);
  });

  test('label is associated with input', async ({ page }) => {
    const input = page.locator('section[aria-label="Basic range"] input');
    const inputId = await input.getAttribute('id');
    const label = page.locator(`label[for="${inputId}"]`);
    await expect(label).toHaveText('Volume');
  });

  // -- Attributes --------------------------------------------------------------

  test('initial value is correct', async ({ page }) => {
    const input = page.locator('section[aria-label="Basic range"] input');
    await expect(input).toHaveValue('50');
  });

  test('min and max attributes are set correctly', async ({ page }) => {
    const input = page.locator('section[aria-label="Basic range"] input');
    await expect(input).toHaveAttribute('min', '0');
    await expect(input).toHaveAttribute('max', '100');
  });

  test('step attribute is set correctly', async ({ page }) => {
    const input = page.locator('section[aria-label="Stepped range"] input');
    await expect(input).toHaveAttribute('step', '10');
  });

  // -- Keyboard interaction ----------------------------------------------------

  test('ArrowRight key increases value', async ({ page }) => {
    const input = page.locator('section[aria-label="Basic range"] input');
    await input.focus();
    await page.keyboard.press('ArrowRight');
    const value = Number(await input.inputValue());
    expect(value).toBeGreaterThan(50);
  });

  test('ArrowLeft key decreases value', async ({ page }) => {
    const input = page.locator('section[aria-label="Basic range"] input');
    await input.focus();
    await page.keyboard.press('ArrowLeft');
    const value = Number(await input.inputValue());
    expect(value).toBeLessThan(50);
  });

  test('value output updates on keyboard interaction', async ({ page, checkA11y }) => {
    const input = page.locator('section[aria-label="Basic range"] input');
    await input.focus();
    await page.keyboard.press('ArrowRight');
    const output = page.locator('[data-testid="range-value"]');
    await expect(output).toHaveText('51');
    await checkA11y();
  });

  // -- Disabled state ----------------------------------------------------------

  test('disabled input has disabled attribute', async ({ page }) => {
    const input = page.locator('section[aria-label="Disabled range"] input');
    await expect(input).toBeDisabled();
  });

  test('disabled input is not interactive via keyboard', async ({ page }) => {
    const input = page.locator('section[aria-label="Disabled range"] input');
    await input.focus({ timeout: 1000 }).catch(() => {});
    await page.keyboard.press('ArrowRight');
    await expect(input).toHaveValue('25');
  });
});
