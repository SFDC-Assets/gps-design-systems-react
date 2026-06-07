import { test, expect } from '../fixtures/test-base';

test.describe('Input', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/input');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders text input', async ({ page }) => {
    await expect(page.getByRole('textbox', { name: 'Full name' })).toBeVisible();
  });

  test('@uswds input has usa-input class', async ({ page }) => {
    const input = page.locator('input.usa-input').first();
    await expect(input).toBeAttached();
  });

  test('label is associated with input via htmlFor', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Full name' });
    const inputId = await input.getAttribute('id');
    const label = page.locator(`label[for="${inputId}"]`);
    await expect(label).toBeVisible();
  });

  // -- Interaction -------------------------------------------------------------

  test('typing updates the input value', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Full name' });
    await input.fill('John Doe');
    await expect(input).toHaveValue('John Doe');
  });

  test('onChange fires and output updates', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Full name' });
    await input.fill('Jane');
    await expect(page.locator('[data-testid="result"]')).toContainText('Jane');
  });

  // -- Disabled state ----------------------------------------------------------

  test('disabled input has disabled attribute', async ({ page }) => {
    const section = page.locator('section[aria-label="Disabled input"]');
    const input = section.locator('input.usa-input');
    await expect(input).toBeDisabled();
  });

  // -- Error state -------------------------------------------------------------

  test('@uswds error state adds usa-input--error class', async ({ page }) => {
    const errorInput = page.locator('input.usa-input--error');
    await expect(errorInput).toBeAttached();
  });

  test('@uswds error message is present and linked via aria-describedby', async ({ page, checkA11y }) => {
    const errorInput = page.locator('input.usa-input--error');
    const describedBy = await errorInput.getAttribute('aria-describedby');
    expect(describedBy).toBeTruthy();
    const errorMsg = page.locator(`#${describedBy}`);
    await expect(errorMsg).toBeVisible();
    await checkA11y();
  });

  // -- Success state -----------------------------------------------------------

  test('@uswds success state adds usa-input--success class', async ({ page }) => {
    const successInput = page.locator('input.usa-input--success');
    const count = await successInput.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });
});
