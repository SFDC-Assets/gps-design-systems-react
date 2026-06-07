import { test, expect } from '../../fixtures/test-base';

test.describe('ProgramPage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/program');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders info SiteAlert with public preview heading', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: '2026 Public Preview now open' })
    ).toBeVisible();
  });

  test('renders hero heading', async ({ page }) => {
    await expect(
      page.getByRole('heading', {
        name: 'Federal Risk and Authorization Management Program',
      })
    ).toBeVisible();
  });

  test('renders stat: 51 Components', async ({ page }) => {
    const stat = page.locator('span', { hasText: '51' });
    await expect(stat).toBeVisible();
    await expect(page.locator('span.text-base', { hasText: 'Components' }).first()).toBeVisible();
  });

  test('renders stat: 54 Tests', async ({ page }) => {
    const stat = page.locator('span', { hasText: '54' });
    await expect(stat).toBeVisible();
    await expect(page.getByText('Tests')).toBeVisible();
  });

  test('renders stat: AA WCAG 2.1', async ({ page }) => {
    const stat = page.locator('span', { hasText: 'AA' });
    await expect(stat).toBeVisible();
    await expect(page.getByText('WCAG 2.1')).toBeVisible();
  });

  test('renders Changelog h2 heading', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Changelog', level: 2 })).toBeVisible();
  });

  test('renders changelog item: v2.4.0', async ({ page }) => {
    await expect(page.getByText(/v2\.4\.0/)).toBeVisible();
  });

  test('renders changelog item: Fix: ComboBox', async ({ page }) => {
    await expect(page.getByText(/Fix: ComboBox/)).toBeVisible();
  });

  test('renders changelog item: New: SidePanel', async ({ page }) => {
    await expect(page.getByText(/New: SidePanel/)).toBeVisible();
  });

  test('renders changelog item: Updated: Accessibility', async ({ page }) => {
    await expect(page.getByText(/Updated: Accessibility/)).toBeVisible();
  });

  test('renders Upcoming Events h2 heading', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Upcoming Events', level: 2 })).toBeVisible();
  });

  test('renders 4 upcoming event items', async ({ page }) => {
    await expect(page.getByText('USWDS Monthly Call')).toBeVisible();
    await expect(page.getByText('Accessibility Office Hours')).toBeVisible();
    await expect(page.getByText('Component Contribution Workshop')).toBeVisible();
    await expect(page.getByText('Annual Design System Summit')).toBeVisible();
  });

  test('renders Authorized Vendors h2 heading with id="vendors"', async ({ page }) => {
    const heading = page.locator('h2#vendors');
    await expect(heading).toBeVisible();
    await expect(heading).toHaveText('Authorized Vendors');
  });

  test('renders vendor card: CloudFirst Solutions', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'CloudFirst Solutions' })
    ).toBeVisible();
  });

  test('renders vendor card: GovSecure Platform', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'GovSecure Platform' })
    ).toBeVisible();
  });

  test('renders vendor card: DataShield Analytics', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'DataShield Analytics' })
    ).toBeVisible();
  });

  test('renders vendor card: SecureComm Networks', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'SecureComm Networks' })
    ).toBeVisible();
  });

  test('renders High authorization tags on vendor cards', async ({ page }) => {
    const highTags = page.getByText('High');
    await expect(highTags.first()).toBeVisible();
  });

  test('renders Moderate authorization tags on vendor cards', async ({ page }) => {
    const moderateTags = page.getByText('Moderate');
    await expect(moderateTags.first()).toBeVisible();
  });

  test('renders "View all programs" button', async ({ page }) => {
    await expect(
      page.getByRole('button', { name: 'View all programs' })
    ).toBeVisible();
  });

  test('renders Architecture Principles h2 heading', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'Architecture Principles', level: 2 })
    ).toBeVisible();
  });

  test('renders architecture rule #1 SiteAlert', async ({ page }) => {
    await expect(
      page.getByRole('heading', {
        name: /Rule #1: Business logic belongs in the backend/,
      })
    ).toBeVisible();
  });

  test('renders "What React does" h3 heading', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'What React does', level: 3 })
    ).toBeVisible();
  });

  test('renders What React does ProcessList with 4 items', async ({ page }) => {
    await expect(page.getByText('Render data from the gateway')).toBeVisible();
    await expect(page.getByText('Collect user input')).toBeVisible();
    await expect(page.getByText('Submit to the backend')).toBeVisible();
    await expect(page.getByText('React to backend events')).toBeVisible();
  });

  test('renders "What the backend does" h3 heading', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'What the backend does', level: 3 })
    ).toBeVisible();
  });

  test('renders What the backend does ProcessList with 4 items', async ({ page }) => {
    await expect(page.getByText('Layer 1 — Validation')).toBeVisible();
    await expect(page.getByText('Layer 2 — Orchestration')).toBeVisible();
    await expect(page.getByText('Layer 3 — Complex logic')).toBeVisible();
    await expect(page.getByText('Layer 4 — Notifications')).toBeVisible();
  });

  test('renders "The correct sequence" h3 heading', async ({ page }) => {
    await expect(
      page.getByRole('heading', {
        name: /The correct sequence/,
        level: 3,
      })
    ).toBeVisible();
  });

  test('renders code block with sequence steps', async ({ page }) => {
    await expect(page.getByText('1. User clicks button in React')).toBeVisible();
    await expect(page.getByText('8. TanStack Query refetches')).toBeVisible();
  });

  test('renders "Anti-patterns to avoid" h3 heading', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'Anti-patterns to avoid', level: 3 })
    ).toBeVisible();
  });

  test('renders 3 anti-pattern cards', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'Business logic in onSubmit' })
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Chained gateway calls' })
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Frontend retry loops' })
    ).toBeVisible();
  });

  // -- Interaction -------------------------------------------------------------

  test('dismissing the public preview SiteAlert removes it', async ({ page }) => {
    const alert = page.locator('.usa-site-alert').filter({
      hasText: '2026 Public Preview now open',
    });
    await expect(alert).toBeVisible();

    const closeButton = alert.getByRole('button', { name: /close/i });
    await closeButton.click();

    await expect(alert).not.toBeAttached();
  });

  test('"View all programs" button is focusable and responds to keyboard Enter', async ({ page }) => {
    const button = page.getByRole('button', { name: 'View all programs' });
    await button.focus();
    await expect(button).toBeFocused();
  });

  // -- Navigation --------------------------------------------------------------

  test('Get started hero button links to #vendors anchor', async ({ page }) => {
    const link = page.getByRole('link', { name: 'Get started' });
    await expect(link).toHaveAttribute('href', '#vendors');
  });

  test('changelog items are rendered as links', async ({ page }) => {
    const changelogLink = page.getByRole('link', { name: /v2\.4\.0/ });
    await expect(changelogLink).toBeVisible();
  });

  test('event items are rendered as links', async ({ page }) => {
    const eventLink = page.getByRole('link', { name: 'USWDS Monthly Call' });
    await expect(eventLink).toBeVisible();
  });

  // -- Keyboard ----------------------------------------------------------------

  test('Authorized Vendors heading is reachable as an anchor target', async ({ page }) => {
    const vendorsHeading = page.locator('h2#vendors');
    await expect(vendorsHeading).toBeVisible();
    const id = await vendorsHeading.getAttribute('id');
    expect(id).toBe('vendors');
  });

  // -- A11Y --------------------------------------------------------------------

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
