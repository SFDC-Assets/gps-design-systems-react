import { test, expect } from '../../fixtures/test-base';

test.describe('TopicPage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/topic');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders emergency SiteAlert with text "Emergency notice"', async ({ page }) => {
    await expect(page.getByText('Emergency notice')).toBeVisible();
  });

  test('renders hero heading "You have rights."', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'You have rights.' })
    ).toBeVisible();
  });

  test('renders sidenav with "Wages and Hours" as the current item', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Wages and Hours' })).toBeVisible();
  });

  test('renders sidenav item "Workplace Safety"', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Workplace Safety' })).toBeVisible();
  });

  test('renders sidenav item "Discrimination"', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Discrimination' })).toBeVisible();
  });

  test('renders sidenav item "Family and Medical Leave"', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Family and Medical Leave' })).toBeVisible();
  });

  test('renders sidenav item "Workers Compensation"', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Workers Compensation' })).toBeVisible();
  });

  test('renders h2 "Workplace Issues"', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 2, name: 'Workplace Issues' })
    ).toBeVisible();
  });

  test('renders card heading "Minimum Wage"', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Minimum Wage', exact: true, level: 3 })).toBeVisible();
  });

  test('renders card heading "Overtime Pay"', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Overtime Pay' })).toBeVisible();
  });

  test('renders card heading "Workplace Safety"', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Workplace Safety' })).toBeVisible();
  });

  test('renders card heading "Discrimination"', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Discrimination' })).toBeVisible();
  });

  test('renders card heading "Family Leave"', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Family Leave' })).toBeVisible();
  });

  test('renders card heading "Workers Comp"', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Workers Comp' })).toBeVisible();
  });

  test('renders h2 "Frequently Asked Questions"', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 2, name: 'Frequently Asked Questions' })
    ).toBeVisible();
  });

  test('renders accordion item "Minimum wage rules"', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Minimum wage rules' })).toBeVisible();
  });

  test('renders accordion item "Overtime calculation"', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Overtime calculation' })).toBeVisible();
  });

  test('renders accordion item "How to file a complaint"', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'How to file a complaint' })).toBeVisible();
  });

  test('renders h2 "Resources"', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 2, name: 'Resources' })
    ).toBeVisible();
  });

  test('renders IconList item "WORK Center"', async ({ page }) => {
    await expect(page.getByText('WORK Center')).toBeVisible();
  });

  test('renders IconList item "elaws Advisor"', async ({ page }) => {
    await expect(page.getByText('elaws Advisor')).toBeVisible();
  });

  test('renders IconList item "Employer.gov"', async ({ page }) => {
    await expect(page.getByText('Employer.gov')).toBeVisible();
  });

  test('renders slim info Alert "Last updated June 2026"', async ({ page }) => {
    await expect(page.getByText('Last updated June 2026')).toBeVisible();
  });

  // -- Interaction ---------------------------------------------------------------

  test('dismissing the emergency SiteAlert removes it from the page', async ({ page }) => {
    const alert = page.getByText('Emergency notice');
    await expect(alert).toBeVisible();

    // The USWDS SiteAlert dismiss button has accessible name "Close"
    const dismissButton = page.getByRole('button', { name: /close/i }).first();
    await dismissButton.click();

    await expect(alert).not.toBeVisible();
  });

  test('accordion items start collapsed', async ({ page }) => {
    const button = page.getByRole('button', { name: 'Minimum wage rules' });
    // USWDS accordion buttons use aria-expanded="false" when collapsed
    await expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  test('clicking accordion "Minimum wage rules" expands it', async ({ page }) => {
    const button = page.getByRole('button', { name: 'Minimum wage rules' });
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
  });

  test('clicking expanded accordion "Minimum wage rules" collapses it', async ({ page }) => {
    const button = page.getByRole('button', { name: 'Minimum wage rules' });
    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  test('clicking accordion "Overtime calculation" expands it', async ({ page }) => {
    const button = page.getByRole('button', { name: 'Overtime calculation' });
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
  });

  test('clicking accordion "How to file a complaint" expands it', async ({ page }) => {
    const button = page.getByRole('button', { name: 'How to file a complaint' });
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
  });

  // -- Keyboard ----------------------------------------------------------------

  test('accordion "Minimum wage rules" can be expanded via Enter key', async ({ page }) => {
    const button = page.getByRole('button', { name: 'Minimum wage rules' });
    await button.focus();
    await page.keyboard.press('Enter');
    await expect(button).toHaveAttribute('aria-expanded', 'true');
  });

  test('accordion "Overtime calculation" can be expanded via Space key', async ({ page }) => {
    const button = page.getByRole('button', { name: 'Overtime calculation' });
    await button.focus();
    await page.keyboard.press('Space');
    await expect(button).toHaveAttribute('aria-expanded', 'true');
  });

  // -- A11Y --------------------------------------------------------------------

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
