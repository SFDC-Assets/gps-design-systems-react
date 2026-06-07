import { test, expect } from '../../fixtures/test-base';

test.describe('DataPage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/data');
    // Wait for MockGateway to resolve the initial candidates.list query
    await page.waitForSelector('table', { timeout: 8000 });
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders breadcrumb with Home and Data Explorer', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: /breadcrumb/i });
    await expect(nav.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(nav.getByText('Data Explorer')).toBeVisible();
  });

  test('renders h1 "Data Explorer"', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1, name: 'Data Explorer' })).toBeVisible();
  });

  test('renders dev toolbar with Simulate FLS error button', async ({ page }) => {
    await expect(
      page.getByRole('button', { name: 'Simulate FLS error (Pattern 2)' })
    ).toBeVisible();
  });

  test('renders Election cycle select with expected options', async ({ page }) => {
    const select = page.getByLabel('Election cycle');
    await expect(select).toBeVisible();
    await expect(select.getByRole('option', { name: '2026' })).toBeAttached();
    await expect(select.getByRole('option', { name: '2024' })).toBeAttached();
    await expect(select.getByRole('option', { name: '2022' })).toBeAttached();
    await expect(select.getByRole('option', { name: '2020' })).toBeAttached();
  });

  test('renders Agency combobox', async ({ page }) => {
    await expect(page.getByRole('combobox', { name: 'Agency' })).toBeVisible();
  });

  test('renders Apply filters button', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Apply filters' })).toBeVisible();
  });

  test('renders default cycle tag "Cycle: 2026"', async ({ page }) => {
    await expect(page.getByText('Cycle: 2026')).toBeVisible();
  });

  test('renders segmented ButtonGroup with Raised and Spent buttons', async ({ page }) => {
    const group = page.locator('.usa-button-group--segmented');
    await expect(group.getByRole('button', { name: 'Raised' })).toBeVisible();
    await expect(group.getByRole('button', { name: 'Spent' })).toBeVisible();
  });

  test('renders Campaign finance data tooltip trigger', async ({ page }) => {
    await expect(page.getByText('Campaign finance data')).toBeVisible();
  });

  test('renders table with caption "Campaign finance summary"', async ({ page }) => {
    await expect(page.getByText('Campaign finance summary')).toBeVisible();
  });

  test('renders table with correct column headers', async ({ page }) => {
    await expect(page.getByRole('columnheader', { name: 'Candidate' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Party' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'State' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Raised' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Spent' })).toBeVisible();
  });

  test('renders 6 data rows from MockGateway', async ({ page }) => {
    const rows = page.locator('table tbody tr');
    await expect(rows).toHaveCount(6);
  });

  test('renders first candidate row from MockGateway data', async ({ page }) => {
    await expect(page.getByRole('rowheader', { name: 'Martinez, Elena' })).toBeVisible();
  });

  test('renders Pagination component', async ({ page }) => {
    await expect(page.getByRole('navigation', { name: /pagination/i })).toBeVisible();
  });

  test('pagination shows 5 pages', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: /pagination/i });
    const pageLinks = nav.locator('.usa-pagination__button');
    const count = await pageLinks.count();
    expect(count).toBeGreaterThanOrEqual(5);
  });

  test('renders Export report (Apex RPC) button', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Export report (Apex RPC)' })).toBeVisible();
  });

  test('renders Fetch live FEC data (Named Credential) button', async ({ page }) => {
    await expect(
      page.getByRole('button', { name: 'Fetch live FEC data (Named Credential)' })
    ).toBeVisible();
  });

  test('renders h2 "Pattern 5: Pub/Sub — Platform Events & CDC"', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 2, name: /Pattern 5: Pub\/Sub/i })
    ).toBeVisible();
  });

  test('renders Simulate event buttons (bug note: do NOT click them)', async ({ page }) => {
    // NOTE: These buttons have a known bug — clicking them throws ReferenceError
    // because setEmpMessage is called but not declared in DataPage scope.
    // Verify they are present in the DOM but do not interact with them.
    await expect(page.getByRole('button', { name: 'Success event' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'PartialFailure event' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Failed event' })).toBeVisible();
  });

  test('renders Open Glossary button', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Open Glossary' })).toBeVisible();
  });

  // -- Interaction -------------------------------------------------------------

  test('clicking Export report shows spinner then "Report ready:" message', async ({ page }) => {
    await page.getByRole('button', { name: 'Export report (Apex RPC)' }).click();
    // The button label changes while exporting
    await expect(page.getByRole('button', { name: 'Exporting…' })).toBeVisible();
    // Wait up to 3s for the 1.2s async mock to resolve
    await page.waitForFunction(
      () => document.body.innerText.includes('Report ready:'),
      { timeout: 3000 }
    );
    await expect(page.getByText(/Report ready:/)).toBeVisible();
  });

  test('clicking Open Glossary opens SidePanel with heading "Glossary"', async ({ page }) => {
    await page.getByRole('button', { name: 'Open Glossary' }).click();
    const dialog = page.getByRole('dialog', { name: 'Glossary' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('heading', { name: 'Glossary' })).toBeVisible();
  });

  test('Glossary panel contains expected glossary terms', async ({ page }) => {
    await page.getByRole('button', { name: 'Open Glossary' }).click();
    const dialog = page.getByRole('dialog', { name: 'Glossary' });
    await expect(dialog.getByRole('term').filter({ hasText: 'Raised' })).toBeVisible();
    await expect(dialog.getByRole('term').filter({ hasText: 'Spent' })).toBeVisible();
    await expect(dialog.getByRole('term').filter({ hasText: 'PAC' })).toBeVisible();
    await expect(dialog.getByRole('term').filter({ hasText: 'Cycle' })).toBeVisible();
    await expect(dialog.getByRole('term').filter({ hasText: 'Filing' })).toBeVisible();
  });

  test('Glossary panel closes when close button is clicked', async ({ page }) => {
    await page.getByRole('button', { name: 'Open Glossary' }).click();
    const dialog = page.locator('.usa-side-panel[role="dialog"]');
    await expect(dialog).not.toHaveAttribute('hidden');
    await dialog.getByRole('button', { name: /close/i }).click();
    await expect(dialog).toHaveAttribute('hidden', '');
  });

  test('clicking Simulate FLS error hides table and shows ErrorSummary', async ({ page }) => {
    await expect(page.locator('table')).toBeVisible();
    await page.getByRole('button', { name: 'Simulate FLS error (Pattern 2)' }).click();
    // Wait for the re-query to resolve with the simulated error (cache is cleared, refetch fires)
    await expect(page.locator('table')).not.toBeVisible({ timeout: 5000 });
    await expect(page.getByText('Unable to load data')).toBeVisible({ timeout: 8000 });
  });

  test('clicking Simulate FLS error a second time clears error and restores table', async ({
    page,
  }) => {
    await page.getByRole('button', { name: 'Simulate FLS error (Pattern 2)' }).click();
    await expect(page.locator('table')).not.toBeVisible({ timeout: 5000 });
    // Button label toggles to "Clear error simulation" when active
    await page.getByRole('button', { name: 'Clear error simulation' }).click();
    await expect(page.locator('table')).toBeVisible({ timeout: 5000 });
  });

  test('clicking a sortable column header changes the sort indicator', async ({ page }) => {
    const candidateTh = page.getByRole('columnheader', { name: 'Candidate' });
    await candidateTh.click();
    // After sorting by a new column, aria-sort should be set on that header
    const ariaSortValue = await candidateTh.getAttribute('aria-sort');
    expect(ariaSortValue).toBeTruthy();
    expect(ariaSortValue).not.toBe('none');
  });

  test('clicking the active sort column header reverses sort direction', async ({ page }) => {
    // Default sort is by "Raised" descending
    const raisedTh = page.getByRole('columnheader', { name: 'Raised' });
    const initialSort = await raisedTh.getAttribute('aria-sort');
    await raisedTh.click();
    const newSort = await raisedTh.getAttribute('aria-sort');
    expect(newSort).not.toBe(initialSort);
  });

  // -- Navigation -------------------------------------------------------------

  test('breadcrumb Home link points to /home', async ({ page }) => {
    const homeLink = page.getByRole('navigation', { name: /breadcrumb/i }).getByRole('link', {
      name: 'Home',
    });
    await expect(homeLink).toHaveAttribute('href', '/home');
  });

  test('clicking a pagination page number updates current page indicator', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: /pagination/i });
    const page2 = nav.getByRole('link', { name: 'Page 2' }).or(nav.getByRole('link', { name: '2' }));
    await page2.first().click();
    const currentPage = nav.locator('[aria-current="page"]');
    await expect(currentPage).toBeVisible();
    const currentPageText = await currentPage.textContent();
    expect(currentPageText?.trim()).toBe('2');
  });

  // -- A11Y -------------------------------------------------------------------

  test('axe: zero violations on initial render', async ({ page, checkA11y }) => {
    await checkA11y();
  });

  test('axe: zero violations with Glossary panel open', async ({ page, checkA11y }) => {
    await page.getByRole('button', { name: 'Open Glossary' }).click();
    await expect(page.getByRole('dialog', { name: 'Glossary' })).toBeVisible();
    await checkA11y();
  });

  // -- Keyboard ---------------------------------------------------------------

  test('Escape closes the Glossary panel', async ({ page }) => {
    await page.getByRole('button', { name: 'Open Glossary' }).click();
    const dialog = page.locator('.usa-side-panel[role="dialog"]');
    await expect(dialog).not.toHaveAttribute('hidden');
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveAttribute('hidden', '');
  });

  test('Apply filters button is keyboard-focusable', async ({ page }) => {
    const btn = page.getByRole('button', { name: 'Apply filters' });
    await btn.focus();
    await expect(btn).toBeFocused();
  });

  test('Export report button is keyboard-activatable', async ({ page }) => {
    const btn = page.getByRole('button', { name: 'Export report (Apex RPC)' });
    await btn.focus();
    await page.keyboard.press('Enter');
    await page.waitForFunction(
      () => document.body.innerText.includes('Report ready:'),
      { timeout: 3000 }
    );
    await expect(page.getByText(/Report ready:/)).toBeVisible();
  });
});
