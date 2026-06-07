import { test, expect } from '../fixtures/test-base';

test.describe('AgentforceWidget', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/agentforce-widget');
  });

  // -- Idle state --------------------------------------------------------------

  test('renders page heading', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'AgentforceWidget fixture' })).toBeVisible();
  });

  test('widget container is present in idle state', async ({ page }) => {
    await expect(page.getByTestId('agentforce-widget')).toBeAttached();
  });

  test('no loading message in idle state', async ({ page }) => {
    await expect(page.getByText(/loading agentforce/i)).not.toBeVisible();
  });

  test('no error alert in idle state', async ({ page }) => {
    await expect(page.getByRole('alert')).not.toBeVisible();
  });

  // -- Initializing state ------------------------------------------------------

  test('shows loading message while initializing', async ({ page }) => {
    await page.getByLabel(/frontdoorurl/i).fill('mock-valid');
    await page.getByRole('button', { name: 'Activate widget' }).click();
    await expect(page.getByText(/loading agentforce/i)).toBeVisible();
  });

  // -- Ready state -------------------------------------------------------------

  test('loading message disappears after widget is ready', async ({ page }) => {
    await page.getByLabel(/frontdoorurl/i).fill('mock-valid');
    await page.getByRole('button', { name: 'Activate widget' }).click();
    await expect(page.getByText(/loading agentforce/i)).not.toBeVisible({ timeout: 2000 });
  });

  test('SDK stub is mounted in the container after ready', async ({ page }) => {
    await page.getByLabel(/frontdoorurl/i).fill('mock-valid');
    await page.getByRole('button', { name: 'Activate widget' }).click();
    await expect(page.getByTestId('acc-sdk-stub')).toBeVisible({ timeout: 2000 });
  });

  test('onReady fires and updates last-event display', async ({ page }) => {
    await page.getByLabel(/frontdoorurl/i).fill('mock-valid');
    await page.getByRole('button', { name: 'Activate widget' }).click();
    await expect(page.getByTestId('last-event')).toContainText('ready', { timeout: 2000 });
  });

  // -- Error state -------------------------------------------------------------

  test('renders error Alert when SDK fires an error', async ({ page }) => {
    await page.getByLabel(/frontdoorurl/i).fill('mock-error');
    await page.getByRole('button', { name: 'Activate widget' }).click();
    await expect(page.getByRole('alert')).toBeVisible({ timeout: 2000 });
    await expect(page.getByText(/agentforce unavailable/i)).toBeVisible();
  });

  test('onError fires and updates last-event display', async ({ page }) => {
    await page.getByLabel(/frontdoorurl/i).fill('mock-error');
    await page.getByRole('button', { name: 'Activate widget' }).click();
    await expect(page.getByTestId('last-event')).toContainText('error:', { timeout: 2000 });
  });

  // -- Reset -------------------------------------------------------------------

  test('Reset button clears the widget back to idle', async ({ page }) => {
    await page.getByLabel(/frontdoorurl/i).fill('mock-valid');
    await page.getByRole('button', { name: 'Activate widget' }).click();
    await expect(page.getByTestId('acc-sdk-stub')).toBeVisible({ timeout: 2000 });
    await page.getByRole('button', { name: 'Reset' }).click();
    await expect(page.getByTestId('acc-sdk-stub')).not.toBeVisible();
    await expect(page.getByTestId('last-event')).toContainText('idle', { timeout: 3000 });
  });

  // -- Mode toggle -------------------------------------------------------------

  test('mode buttons are present', async ({ page, checkA11y }) => {
    await expect(page.getByRole('button', { name: 'Inline mode' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Floating mode' })).toBeVisible();
    await checkA11y();
  });
});
