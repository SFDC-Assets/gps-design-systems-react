import { test, expect } from '../fixtures/test-base';

test.describe('Textarea', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/textarea');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders textarea element', async ({ page }) => {
    await expect(page.locator('textarea.usa-textarea').first()).toBeVisible();
  });

  test('label is associated with textarea', async ({ page }) => {
    const textarea = page.locator('textarea.usa-textarea').first();
    const id = await textarea.getAttribute('id');
    const label = page.locator(`label[for="${id}"]`);
    await expect(label).toBeVisible();
  });

  // -- Interaction -------------------------------------------------------------

  test('typing updates the textarea value', async ({ page }) => {
    const textarea = page.locator('textarea.usa-textarea').first();
    await textarea.fill('Hello world');
    await expect(textarea).toHaveValue('Hello world');
  });

  test('onChange fires and output updates', async ({ page }) => {
    const textarea = page.locator('textarea.usa-textarea').first();
    await textarea.fill('test content');
    await expect(page.locator('[data-testid="result"]')).toContainText('test content');
  });

  // -- Disabled state ----------------------------------------------------------

  test('disabled textarea has disabled attribute', async ({ page }) => {
    const section = page.locator('section[aria-label="Disabled textarea"]');
    const textarea = section.locator('textarea.usa-textarea');
    await expect(textarea).toBeDisabled();
  });

  // -- Error state -------------------------------------------------------------

  test('@uswds error state adds usa-input--error class', async ({ page, checkA11y }) => {
    const errorTextarea = page.locator('textarea.usa-input--error');
    await expect(errorTextarea).toBeAttached();
    await checkA11y();
  });
});
