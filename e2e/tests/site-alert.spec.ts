import { test, expect } from '../fixtures/test-base';

test.describe('SiteAlert', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/site-alert');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders the info variant', async ({ page }) => {
    await expect(page.locator('.usa-site-alert--info').first()).toBeVisible();
  });

  test('renders the warning variant', async ({ page }) => {
    await expect(page.locator('.usa-site-alert--warning')).toBeVisible();
  });

  test('renders heading text', async ({ page }) => {
    await expect(page.getByText('Informational notice')).toBeVisible();
  });

  // -- USWDS structural conformance --------------------------------------------

  test('@uswds heading element is h2', async ({ page }) => {
    const heading = page.locator('.usa-alert__heading').first();
    await expect(heading).toBeAttached();
    const tagName = await heading.evaluate((el) => el.tagName);
    expect(tagName).toBe('H2');
  });

  test('@uswds heading carries usa-alert__heading class', async ({ page }) => {
    await expect(page.locator('h2.usa-alert__heading').first()).toBeAttached();
  });

  // -- ARIA --------------------------------------------------------------------

  test('info variant uses role="status" (polite)', async ({ page }) => {
    await expect(
      page.locator('.usa-site-alert--info').first()
    ).toHaveAttribute('role', 'status');
  });

  test('warning variant uses role="alert" (assertive)', async ({ page, checkA11y }) => {
    await expect(
      page.locator('.usa-site-alert--warning')
    ).toHaveAttribute('role', 'alert');
    await checkA11y();
  });

  // -- Dismiss -----------------------------------------------------------------

  test('dismissible variant shows a close button', async ({ page }) => {
    await expect(
      page.getByRole('button', { name: 'Close alert' })
    ).toBeVisible();
  });

  test('clicking close removes the alert', async ({ page }) => {
    const dismissible = page.locator('.usa-site-alert').filter({
      has: page.getByRole('button', { name: 'Close alert' }),
    });
    await expect(dismissible).toBeVisible();
    await page.getByRole('button', { name: 'Close alert' }).click();
    await expect(page.locator('#dismissed-confirmation')).toBeVisible();
    await expect(dismissible).not.toBeAttached();
  });
});
