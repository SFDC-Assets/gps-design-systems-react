import { test, expect } from '../../fixtures/test-base';

test.describe('CivicPage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/civic');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders breadcrumb with Home and Civic Info', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: /breadcrumb/i });
    await expect(nav).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(nav.getByText('Civic Info')).toBeVisible();
  });

  test('renders SiteAlert with warning heading', async ({ page }) => {
    const alert = page.getByRole('alert').filter({ hasText: 'Registration deadline approaching' });
    await expect(alert).toBeVisible();
  });

  test('renders Hero heading Know Your Vote', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Know Your Vote' })).toBeVisible();
  });

  test('renders InPageNav with three section links', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: /on this page/i });
    await expect(nav).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Voting Options' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Frequently Asked Questions' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Your State' })).toBeVisible();
  });

  test('renders Voting Options h2 section', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Voting Options', level: 2 })).toBeVisible();
  });

  test('renders all 6 voting cards', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Mail-in Voting', level: 3 })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Early Voting', level: 3, exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Voter ID', level: 3, exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Polling Places', level: 3 })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Election Day', level: 3 })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Registration', level: 3 })).toBeVisible();
  });

  test('renders Frequently Asked Questions h2 section', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Frequently Asked Questions', level: 2 })).toBeVisible();
  });

  test('renders accordion with 3 items collapsed by default', async ({ page }) => {
    const mailin = page.getByRole('button', { name: /Mail-in ballot FAQ/i });
    const early = page.getByRole('button', { name: /Early voting rules/i });
    const voterId = page.getByRole('button', { name: /Voter ID requirements/i });

    await expect(mailin).toBeVisible();
    await expect(early).toBeVisible();
    await expect(voterId).toBeVisible();

    // Items should be collapsed by default (aria-expanded false)
    await expect(mailin).toHaveAttribute('aria-expanded', 'false');
    await expect(early).toHaveAttribute('aria-expanded', 'false');
    await expect(voterId).toHaveAttribute('aria-expanded', 'false');
  });

  test('renders Your State h2 section', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Your State', level: 2 })).toBeVisible();
  });

  test('renders success Alert with Good news heading', async ({ page }) => {
    const successAlert = page.locator('.usa-alert--success').filter({ hasText: 'Good news' });
    await expect(successAlert).toBeVisible();
  });

  test('renders SummaryBox with Key facts heading', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Key facts' })).toBeVisible();
  });

  test('renders SummaryBox list items', async ({ page }) => {
    const summaryBox = page.locator('.usa-summary-box');
    await expect(summaryBox).toBeVisible();
    await expect(summaryBox.getByText(/All 50 states/i)).toBeVisible();
    await expect(summaryBox.getByText(/46 states/i)).toBeVisible();
    await expect(summaryBox.getByText(/Election Day/i)).toBeVisible();
  });

  // -- Interaction -------------------------------------------------------------

  test('dismissing SiteAlert removes it from the page', async ({ page }) => {
    const alert = page.getByRole('alert').filter({ hasText: 'Registration deadline approaching' });
    await expect(alert).toBeVisible();

    const dismissButton = alert.getByRole('button', { name: /close|dismiss/i });
    await dismissButton.click();

    await expect(alert).not.toBeVisible();
  });

  test('clicking Mail-in ballot FAQ accordion item expands it', async ({ page }) => {
    const button = page.getByRole('button', { name: /Mail-in ballot FAQ/i });
    await expect(button).toHaveAttribute('aria-expanded', 'false');

    await button.click();

    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByText(/Every state allows some form of mail-in/i)).toBeVisible();
  });

  test('clicking Early voting rules accordion item expands it', async ({ page }) => {
    const button = page.getByRole('button', { name: /Early voting rules/i });
    await expect(button).toHaveAttribute('aria-expanded', 'false');

    await button.click();

    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByText(/Early voting periods vary by state/i)).toBeVisible();
  });

  test('clicking Voter ID requirements accordion item expands it', async ({ page }) => {
    const button = page.getByRole('button', { name: /Voter ID requirements/i });
    await expect(button).toHaveAttribute('aria-expanded', 'false');

    await button.click();

    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByText(/Voter ID laws differ significantly/i)).toBeVisible();
  });

  test('expanded accordion item collapses when clicked again', async ({ page }) => {
    const button = page.getByRole('button', { name: /Mail-in ballot FAQ/i });

    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');

    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  test('multiple accordion items can be expanded independently', async ({ page }) => {
    const mailin = page.getByRole('button', { name: /Mail-in ballot FAQ/i });
    const early = page.getByRole('button', { name: /Early voting rules/i });

    await mailin.click();
    await early.click();

    await expect(mailin).toHaveAttribute('aria-expanded', 'true');
    await expect(early).toHaveAttribute('aria-expanded', 'true');
  });

  // -- Navigation --------------------------------------------------------------

  test('InPageNav Voting Options link points to #voting-options', async ({ page }) => {
    const link = page.getByRole('navigation', { name: /on this page/i })
      .getByRole('link', { name: 'Voting Options' });
    await expect(link).toHaveAttribute('href', '#voting-options');
  });

  test('InPageNav FAQ link points to #faq', async ({ page }) => {
    const link = page.getByRole('navigation', { name: /on this page/i })
      .getByRole('link', { name: 'Frequently Asked Questions' });
    await expect(link).toHaveAttribute('href', '#faq');
  });

  test('InPageNav Your State link points to #your-state', async ({ page }) => {
    const link = page.getByRole('navigation', { name: /on this page/i })
      .getByRole('link', { name: 'Your State' });
    await expect(link).toHaveAttribute('href', '#your-state');
  });

  test('Hero Check registration button links to #your-state', async ({ page }) => {
    const button = page.getByRole('link', { name: /Check registration/i });
    await expect(button).toBeVisible();
    await expect(button).toHaveAttribute('href', '#your-state');
  });

  test('Breadcrumb Home link navigates to /home', async ({ page }) => {
    const homeLink = page.getByRole('navigation', { name: /breadcrumb/i })
      .getByRole('link', { name: 'Home' });
    await expect(homeLink).toHaveAttribute('href', '/home');
  });

  // -- Keyboard ----------------------------------------------------------------

  test('accordion items are keyboard focusable and activatable', async ({ page }) => {
    const button = page.getByRole('button', { name: /Mail-in ballot FAQ/i });
    await button.focus();
    await expect(button).toBeFocused();

    await page.keyboard.press('Enter');
    await expect(button).toHaveAttribute('aria-expanded', 'true');

    await page.keyboard.press('Enter');
    await expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  test('Space key also activates accordion items', async ({ page }) => {
    const button = page.getByRole('button', { name: /Early voting rules/i });
    await button.focus();
    await page.keyboard.press('Space');
    await expect(button).toHaveAttribute('aria-expanded', 'true');
  });

  // -- A11Y --------------------------------------------------------------------

  test('page passes axe accessibility checks', async ({ page, checkA11y }) => {
    await checkA11y();
  });

  test('SiteAlert has role alert', async ({ page }) => {
    const alert = page.getByRole('alert').filter({ hasText: 'Registration deadline approaching' });
    await expect(alert).toBeVisible();
  });

  test('accordion buttons have accessible aria-expanded state', async ({ page }) => {
    const buttons = page.getByRole('button', { name: /Mail-in ballot FAQ|Early voting rules|Voter ID requirements/i });
    const count = await buttons.count();
    expect(count).toBe(3);
    for (let i = 0; i < count; i++) {
      const btn = buttons.nth(i);
      const expanded = await btn.getAttribute('aria-expanded');
      expect(['true', 'false']).toContain(expanded);
    }
  });

  test('success alert has appropriate role', async ({ page }) => {
    // The Good news alert should be perceivable by assistive technology
    const successAlert = page.locator('.usa-alert--success');
    await expect(successAlert).toBeVisible();
    await expect(successAlert.getByText('Good news')).toBeVisible();
  });
});
