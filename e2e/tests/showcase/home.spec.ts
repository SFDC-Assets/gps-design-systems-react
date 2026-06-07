import { test, expect } from '../../fixtures/test-base';

test.describe('HomePage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/home');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders hero heading "USWDS React Components"', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'USWDS React Components' })
    ).toBeVisible();
  });

  test('renders hero "Browse components" link pointing to /civic', async ({ page }) => {
    const link = page.getByRole('link', { name: 'Browse components' });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', /\/civic/);
  });

  test('renders "USWDS 3.13" tag', async ({ page }) => {
    await expect(page.getByText('USWDS 3.13')).toBeVisible();
  });

  test('renders "React 18" tag', async ({ page }) => {
    await expect(page.getByText('React 18')).toBeVisible();
  });

  test('renders "WCAG 2.1 AA" tag', async ({ page }) => {
    await expect(page.getByText('WCAG 2.1 AA')).toBeVisible();
  });

  test('renders Alert with heading "Getting started"', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'Getting started' })
    ).toBeVisible();
  });

  test('renders h2 "Component Categories"', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 2, name: 'Component Categories' })
    ).toBeVisible();
  });

  test('renders CardGroup with 6 category cards', async ({ page }) => {
    const cardHeadings = ['Alerts', 'Forms', 'Navigation', 'Content', 'Data', 'Overlays'];
    for (const name of cardHeadings) {
      await expect(page.getByRole('heading', { name })).toBeVisible();
    }
  });

  test('renders "View Alerts" card link', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'View Alerts' })).toBeVisible();
  });

  test('renders "View Forms" card link', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'View Forms' })).toBeVisible();
  });

  test('renders "View Navigation" card link', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'View Navigation' })).toBeVisible();
  });

  test('renders "View Content" card link', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'View Content' })).toBeVisible();
  });

  test('renders "View Data" card link', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'View Data' })).toBeVisible();
  });

  test('renders "View Overlays" card link', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'View Overlays' })).toBeVisible();
  });

  test('"View Alerts" link points to /banner', async ({ page }) => {
    const link = page.getByRole('link', { name: 'View Alerts' });
    await expect(link).toHaveAttribute('href', /\/banner/);
  });

  test('"View Forms" link points to /combobox', async ({ page }) => {
    const link = page.getByRole('link', { name: 'View Forms' });
    await expect(link).toHaveAttribute('href', /\/combobox/);
  });

  // -- Navigation ---------------------------------------------------------------

  test('clicking "View Forms" navigates to /combobox', async ({ page }) => {
    await page.getByRole('link', { name: 'View Forms' }).click();
    await expect(page).toHaveURL(/\/combobox/);
  });

  test('clicking "Browse components" navigates to /civic', async ({ page }) => {
    await page.getByRole('link', { name: 'Browse components' }).click();
    await expect(page).toHaveURL(/\/civic/);
  });

  // -- A11Y --------------------------------------------------------------------

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
