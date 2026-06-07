import { test, expect } from '../fixtures/test-base';

test.describe('Identifier', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/identifier');
  });

  // -- Structure ---------------------------------------------------------------

  test('@uswds masthead section is present with correct CSS class', async ({ page }) => {
    const full = page.getByRole('region', { name: 'Full identifier' });
    const masthead = full.locator('.usa-identifier__section--masthead');
    await expect(masthead).toBeVisible();
  });

  test('@uswds identifier wrapper has usa-identifier class', async ({ page }) => {
    const wrapper = page.locator('.usa-identifier');
    await expect(wrapper.first()).toBeVisible();
  });

  test('@uswds identifier uses nav element for required links section', async ({ page }) => {
    const nav = page
      .locator('section[aria-label="Full identifier"]')
      .locator('nav.usa-identifier__section--required-links');
    await expect(nav).toBeVisible();
  });

  // -- Domain ------------------------------------------------------------------

  test('domain text is rendered', async ({ page }) => {
    const domain = page
      .locator('section[aria-label="Full identifier"]')
      .locator('.usa-identifier__identity-domain');
    await expect(domain).toHaveText('example.gov');
  });

  // -- Parent agency -----------------------------------------------------------

  test('parent agency name is rendered', async ({ page }) => {
    const disclaimer = page
      .locator('section[aria-label="Full identifier"]')
      .locator('.usa-identifier__identity-disclaimer');
    await expect(disclaimer).toContainText('General Services Administration');
  });

  test('parent agency link has correct href', async ({ page }) => {
    const link = page
      .locator('section[aria-label="Full identifier"]')
      .locator('.usa-identifier__identity-disclaimer a');
    await expect(link).toHaveAttribute('href', 'https://www.gsa.gov');
  });

  // -- Required links ----------------------------------------------------------

  test('required links section is rendered', async ({ page, checkA11y }) => {
    const nav = page
      .locator('section[aria-label="Full identifier"]')
      .locator('.usa-identifier__section--required-links');
    await expect(nav).toBeVisible();
    await checkA11y();
  });

  test('each required link is present with correct text', async ({ page }) => {
    const links = page
      .locator('section[aria-label="Full identifier"]')
      .locator('.usa-identifier__required-link');
    await expect(links).toHaveCount(4);
    await expect(links.nth(0)).toHaveText('About example.gov');
    await expect(links.nth(1)).toHaveText('Accessibility statement');
    await expect(links.nth(2)).toHaveText('FOIA requests');
    await expect(links.nth(3)).toHaveText('Privacy policy');
  });

  // -- USA.gov section ---------------------------------------------------------

  test('@uswds usa.gov section is rendered when showUsagov=true', async ({ page }) => {
    const usagov = page
      .locator('section[aria-label="Full identifier"]')
      .locator('.usa-identifier__section--usagov');
    await expect(usagov).toBeVisible();
  });

  test('usa.gov section is not rendered when showUsagov=false', async ({ page }) => {
    const usagov = page
      .locator('section[aria-label="Minimal identifier"]')
      .locator('.usa-identifier__section--usagov');
    await expect(usagov).toHaveCount(0);
  });

  // -- Minimal identifier ------------------------------------------------------

  test('minimal identifier renders domain', async ({ page }) => {
    const domain = page
      .locator('section[aria-label="Minimal identifier"]')
      .locator('.usa-identifier__identity-domain');
    await expect(domain).toHaveText('minimal.gov');
  });
});
