import { test, expect } from '../fixtures/test-base';

test.describe('Button', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/button');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders default button', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Default' })).toBeVisible();
  });

  test('renders secondary button', async ({ page }) => {
    await expect(page.locator('.usa-button--secondary').first()).toBeVisible();
  });

  test('renders outline button', async ({ page }) => {
    await expect(page.locator('.usa-button--outline').first()).toBeVisible();
  });

  // -- Structure ---------------------------------------------------------------

  test('@uswds button has usa-button class', async ({ page }) => {
    await expect(page.locator('.usa-button').first()).toBeVisible();
  });

  // -- Interaction -------------------------------------------------------------

  test('clicking a button fires onClick callback', async ({ page }) => {
    await page.getByRole('button', { name: 'Default' }).click();
    await expect(page.locator('[data-testid="result"]')).toContainText('clicked:default');
  });

  test('clicking secondary button fires onClick', async ({ page }) => {
    await page.locator('.usa-button--secondary').first().click();
    await expect(page.locator('[data-testid="result"]')).toContainText('clicked:secondary');
  });

  // -- Keyboard ----------------------------------------------------------------

  test('Enter key activates focused button', async ({ page }) => {
    const btn = page.getByRole('button', { name: 'Default' });
    await btn.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-testid="result"]')).toContainText('clicked:default');
  });

  test('Space key activates focused button', async ({ page }) => {
    const btn = page.getByRole('button', { name: 'Default' });
    await btn.focus();
    await page.keyboard.press('Space');
    await expect(page.locator('[data-testid="result"]')).toContainText('clicked:default');
  });

  // -- Disabled state ----------------------------------------------------------

  test('disabled button has disabled attribute', async ({ page }) => {
    const disabled = page.locator('button[disabled]').first();
    await expect(disabled).toBeDisabled();
  });

  test('disabled button does not fire onClick', async ({ page }) => {
    const disabled = page.locator('button[disabled]').first();
    await disabled.click({ force: true });
    const result = page.locator('[data-testid="result"]');
    await expect(result).not.toContainText('clicked:disabled');
  });

  // -- Variants ----------------------------------------------------------------

  test('@uswds big variant has usa-button--big class', async ({ page, checkA11y }) => {
    await expect(page.locator('.usa-button--big').first()).toBeAttached();
    await checkA11y();
  });

  test('@uswds unstyled variant has usa-button--unstyled class', async ({ page }) => {
    await expect(page.locator('.usa-button--unstyled').first()).toBeAttached();
  });
});
