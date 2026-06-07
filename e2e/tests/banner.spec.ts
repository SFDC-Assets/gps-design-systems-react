import { test, expect } from '../fixtures/test-base';

test.describe('Banner', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/banner');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders the gov banner section', async ({ page }) => {
    await expect(page.locator('section.usa-banner').first()).toBeVisible();
  });

  test('has the aria-label landmark label', async ({ page }) => {
    const banner = page.locator('section.usa-banner').first();
    await expect(banner).toHaveAttribute('aria-label');
    const label = await banner.getAttribute('aria-label');
    expect(label!.length).toBeGreaterThan(0);
  });

  // -- USWDS class conformance -------------------------------------------------

  test('@uswds banner header carries usa-banner__header class', async ({ page }) => {
    await expect(
      page.locator('section.usa-banner .usa-banner__header').first()
    ).toBeAttached();
  });

  test('@uswds toggle button has aria-expanded attribute', async ({ page }) => {
    const btn = page.locator('.usa-banner__button').first();
    await expect(btn).toHaveAttribute('aria-expanded');
  });

  test('@uswds toggle button has aria-controls pointing to content section', async ({ page }) => {
    const btn = page.locator('.usa-banner__button').first();
    const controlsId = await btn.getAttribute('aria-controls');
    expect(controlsId).toBeTruthy();
    await expect(page.locator(`#${controlsId}`)).toBeAttached();
  });

  // -- Expand / collapse -------------------------------------------------------

  test('content section is hidden before the toggle button is clicked', async ({ page }) => {
    const btn = page.locator('.usa-banner__button').first();
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
    const controlsId = await btn.getAttribute('aria-controls');
    await expect(page.locator(`#${controlsId}`)).toBeHidden();
  });

  test('clicking the toggle button expands the banner content', async ({ page, checkA11y }) => {
    const btn = page.locator('.usa-banner__button').first();
    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
    const controlsId = await btn.getAttribute('aria-controls');
    await expect(page.locator(`#${controlsId}`)).toBeVisible();
    await checkA11y({ disableRules: ['landmark-unique'] });
  });

  test('clicking the toggle button a second time collapses the content', async ({ page }) => {
    const btn = page.locator('.usa-banner__button').first();
    await btn.click();
    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
    const controlsId = await btn.getAttribute('aria-controls');
    await expect(page.locator(`#${controlsId}`)).toBeHidden();
  });

  // -- Content conformance -----------------------------------------------------

  test('@uswds expanded content contains .gov explanation panel', async ({ page }) => {
    const btn = page.locator('.usa-banner__button').first();
    await btn.click();
    await expect(page.locator('.usa-banner__guidance').first()).toBeVisible();
  });

  test('@uswds flag image is present in the header', async ({ page }) => {
    await expect(
      page.locator('.usa-banner__header img').first()
    ).toBeAttached();
  });

  // -- mil variant -------------------------------------------------------------

  test('mil variant renders a second banner', async ({ page }) => {
    const banners = page.locator('section.usa-banner');
    await expect(banners).toHaveCount(3);
  });
});
