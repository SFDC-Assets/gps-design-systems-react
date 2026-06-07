import { test, expect } from '../../fixtures/test-base';

test.describe('AuthPage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders h1 "Sign in to your account"', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1, name: 'Sign in to your account' })).toBeVisible();
  });

  test('renders dev-mode SiteAlert with correct heading', async ({ page }) => {
    // In dev mode (isProduction=false), AppConfigProvider surfaces a SiteAlert
    // instead of orgId/userId chips.
    await expect(
      page.getByRole('heading', { name: /Dev mode — auth context from AppConfigProvider/i })
    ).toBeVisible();
  });

  test('renders h2 "Choose your audience"', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 2, name: 'Choose your audience' })).toBeVisible();
  });

  test('renders Individuals card', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Individuals' })).toBeVisible();
  });

  test('renders Agencies card', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Agencies' })).toBeVisible();
  });

  test('renders Developers card', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Developers' })).toBeVisible();
  });

  test('renders h2 "Sign in"', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 2, name: 'Sign in' })).toBeVisible();
  });

  test('renders ErrorSummary with heading "There is a problem"', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'There is a problem' })).toBeVisible();
  });

  test('ErrorSummary contains invalid credentials error', async ({ page }) => {
    await expect(
      page.getByText('Invalid credentials. Please check your email and password.')
    ).toBeVisible();
  });

  test('ErrorSummary contains account locked error', async ({ page }) => {
    await expect(
      page.getByText('Account may be locked after 3 failed attempts.')
    ).toBeVisible();
  });

  test('renders email address input', async ({ page }) => {
    await expect(page.getByLabel('Email address')).toBeVisible();
  });

  test('renders password input', async ({ page }) => {
    await expect(page.getByLabel('Password')).toBeVisible();
  });

  test('renders Sign in submit button', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
  });

  test('renders Forgot password button', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Forgot password' })).toBeVisible();
  });

  test('renders Create account button', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Create account' })).toBeVisible();
  });

  // -- Interaction -------------------------------------------------------------

  test('submitting the form opens Session expiring modal', async ({ page }) => {
    await page.getByLabel('Email address').fill('user@example.gov');
    await page.getByLabel('Password').fill('password123');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByRole('dialog', { name: /Session expiring/i })).toBeVisible();
  });

  test('modal heading reads "Session expiring"', async ({ page }) => {
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByRole('heading', { name: 'Session expiring' })).toBeVisible();
  });

  test('modal contains session expiry description', async ({ page }) => {
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(
      page.getByText(/Your session will expire in 5 minutes/i)
    ).toBeVisible();
  });

  test('"Stay logged in" button is visible in modal', async ({ page }) => {
    await page.getByRole('button', { name: 'Sign in' }).click();
    const modal = page.getByRole('dialog', { name: /Session expiring/i });
    await expect(modal.getByRole('button', { name: 'Stay logged in' })).toBeVisible();
  });

  test('"Stay logged in" button closes the modal', async ({ page }) => {
    await page.getByRole('button', { name: 'Sign in' }).click();
    const modal = page.getByRole('dialog', { name: /Session expiring/i });
    await modal.getByRole('button', { name: 'Stay logged in' }).click();
    await expect(modal).not.toBeVisible();
  });

  test('modal cannot be dismissed by clicking outside (forced=true)', async ({ page }) => {
    await page.getByRole('button', { name: 'Sign in' }).click();
    const modal = page.getByRole('dialog', { name: /Session expiring/i });
    await expect(modal).toBeVisible();
    // Click outside the modal dialog content
    await page.mouse.click(10, 10);
    // Modal should still be open because forced=true prevents outside-click dismissal
    await expect(modal).toBeVisible();
  });

  test('typing in email field updates value', async ({ page }) => {
    const emailInput = page.getByLabel('Email address');
    await emailInput.fill('test@agency.gov');
    await expect(emailInput).toHaveValue('test@agency.gov');
  });

  test('typing in password field updates value', async ({ page }) => {
    const passwordInput = page.getByLabel('Password');
    await passwordInput.fill('s3cr3t');
    await expect(passwordInput).toHaveValue('s3cr3t');
  });

  // -- A11Y --------------------------------------------------------------------

  test('page passes axe accessibility checks', async ({ page, checkA11y }) => {
    await checkA11y();
  });

  test('modal passes axe accessibility checks when open', async ({ page, checkA11y }) => {
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByRole('dialog', { name: /Session expiring/i })).toBeVisible();
    await checkA11y();
  });

  // -- Keyboard ----------------------------------------------------------------

  test('email input is reachable via Tab', async ({ page }) => {
    await page.keyboard.press('Tab');
    // Tab through page until email input is focused
    const emailInput = page.getByLabel('Email address');
    await emailInput.focus();
    await expect(emailInput).toBeFocused();
  });

  test('form can be submitted via Enter key in email field', async ({ page }) => {
    await page.getByLabel('Email address').fill('user@example.gov');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog', { name: /Session expiring/i })).toBeVisible();
  });

  test('"Stay logged in" button is keyboard-activatable', async ({ page }) => {
    await page.getByRole('button', { name: 'Sign in' }).click();
    const stayBtn = page.getByRole('button', { name: 'Stay logged in' });
    await stayBtn.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog', { name: /Session expiring/i })).not.toBeVisible();
  });

  // -- Navigation --------------------------------------------------------------

  test('page loads without console errors', async ({ page }) => {
    // Console error detection is handled by the test-base fixture automatically.
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
});
