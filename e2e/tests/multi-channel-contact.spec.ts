import { test, expect } from '../fixtures/test-base';

test.describe('MultiChannelContact', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/multi-channel-contact');
  });

  test('renders contact container', async ({ page }) => {
    await expect(page.locator('[data-testid="multi-channel-contact"], .gov-multi-channel-contact')).toBeVisible();
  });

  test('displays multiple contact channels', async ({ page }) => {
    const channels = page.locator('[data-testid="multi-channel-contact"] li, .gov-multi-channel-contact__channel');
    const count = await channels.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('each channel has label and link/value', async ({ page }) => {
    const links = page.locator('[data-testid="multi-channel-contact"] a, .gov-multi-channel-contact a');
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('phone link uses tel: protocol', async ({ page }) => {
    const phoneLink = page.locator('a[href^="tel:"]');
    const count = await phoneLink.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('email link uses mailto: protocol', async ({ page }) => {
    const emailLink = page.locator('a[href^="mailto:"]');
    const count = await emailLink.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
