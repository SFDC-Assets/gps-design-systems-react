import { test, expect } from '../fixtures/test-base';

test.describe('Alert', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/alert');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders info alert', async ({ page }) => {
    await expect(page.locator('.usa-alert--info').first()).toBeVisible();
  });

  test('renders warning alert', async ({ page }) => {
    await expect(page.locator('.usa-alert--warning').first()).toBeVisible();
  });

  test('renders success alert', async ({ page }) => {
    await expect(page.locator('.usa-alert--success').first()).toBeVisible();
  });

  test('renders error alert', async ({ page }) => {
    await expect(page.locator('.usa-alert--error').first()).toBeVisible();
  });

  // -- Structure ---------------------------------------------------------------

  test('@uswds alert has usa-alert class', async ({ page }) => {
    await expect(page.locator('.usa-alert').first()).toBeVisible();
  });

  test('@uswds alert body has usa-alert__body class', async ({ page }) => {
    await expect(page.locator('.usa-alert__body').first()).toBeAttached();
  });

  test('@uswds heading has usa-alert__heading class', async ({ page }) => {
    await expect(page.locator('.usa-alert__heading').first()).toBeAttached();
  });

  test('@uswds text has usa-alert__text class', async ({ page }) => {
    await expect(page.locator('.usa-alert__text').first()).toBeAttached();
  });

  // -- ARIA --------------------------------------------------------------------

  test('error alert has role="alert"', async ({ page, checkA11y }) => {
    await expect(page.locator('.usa-alert--error').first()).toHaveAttribute('role', 'alert');
    await checkA11y();
  });

  test('info alert has role="status"', async ({ page }) => {
    await expect(page.locator('.usa-alert--info').first()).toHaveAttribute('role', 'status');
  });

  // -- Slim variant ------------------------------------------------------------

  test('@uswds slim variant has usa-alert--slim class', async ({ page }) => {
    await expect(page.locator('.usa-alert--slim').first()).toBeAttached();
  });

  // -- No icon variant ---------------------------------------------------------

  test('@uswds no-icon variant has usa-alert--no-icon class', async ({ page }) => {
    await expect(page.locator('.usa-alert--no-icon').first()).toBeAttached();
  });
});
