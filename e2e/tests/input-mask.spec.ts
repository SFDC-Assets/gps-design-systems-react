import { test, expect } from '../fixtures/test-base';

test.describe('InputMask', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/input-mask');
  });

  // -- Rendering ---------------------------------------------------------------

  test('@uswds input renders with usa-masked class', async ({ page }) => {
    const input = page.locator('section[aria-label="Phone mask"] input');
    await expect(input).toHaveClass(/usa-masked/);
  });

  test('@uswds input renders with usa-input class', async ({ page }) => {
    const input = page.locator('section[aria-label="Phone mask"] input');
    await expect(input).toHaveClass(/usa-input/);
  });

  test('label is associated with input via htmlFor', async ({ page }) => {
    const input = page.locator('section[aria-label="Phone mask"] input');
    const inputId = await input.getAttribute('id');
    const label = page.locator(`label[for="${inputId}"]`);
    await expect(label).toHaveText('Phone number');
  });

  // -- Interaction -------------------------------------------------------------

  test('typing digits updates the value output', async ({ page }) => {
    const input = page.locator('section[aria-label="Phone mask"] input');
    await input.fill('555-867-5309');
    await expect(page.locator('[data-testid="phone-value"]')).toHaveText('555-867-5309');
  });

  test('typing into ZIP mask updates the value output', async ({ page }) => {
    const input = page.locator('section[aria-label="ZIP code mask"] input');
    await input.fill('90210');
    await expect(page.locator('[data-testid="zip-value"]')).toHaveText('90210');
  });

  test('mask character limit prevents over-entry', async ({ page }) => {
    const input = page.locator('section[aria-label="ZIP code mask"] input');
    await input.fill('9021099999');
    const value = await input.inputValue();
    expect(value.length).toBeLessThanOrEqual(5);
  });

  // -- Disabled state ----------------------------------------------------------

  test('disabled input has disabled attribute', async ({ page, checkA11y }) => {
    const input = page.locator('section[aria-label="Disabled mask"] input');
    await expect(input).toBeDisabled();
    await checkA11y();
  });

  // -- Read-only state ---------------------------------------------------------

  test('read-only input has readOnly attribute', async ({ page }) => {
    const input = page.locator('section[aria-label="Read only mask"] input');
    await expect(input).toHaveAttribute('readonly', '');
  });

  test('read-only input value is preserved', async ({ page }) => {
    const input = page.locator('section[aria-label="Read only mask"] input');
    await expect(input).toHaveValue('555-123-4567');
  });

  test('read-only input value cannot be changed by typing', async ({ page }) => {
    const input = page.locator('section[aria-label="Read only mask"] input');
    await input.focus();
    await page.keyboard.type('999');
    await expect(input).toHaveValue('555-123-4567');
  });
});
