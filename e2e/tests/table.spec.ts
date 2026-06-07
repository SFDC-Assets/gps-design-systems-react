import { test, expect } from '../fixtures/test-base';

test.describe('Table', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/table');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders column headers', async ({ page }) => {
    await expect(page.getByRole('columnheader', { name: 'Name' }).first()).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Role' }).first()).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Location' }).first()).toBeVisible();
  });

  test('renders data rows', async ({ page }) => {
    await expect(page.getByRole('rowheader', { name: 'Alice' }).first()).toBeVisible();
    await expect(page.getByRole('rowheader', { name: 'Bob' }).first()).toBeVisible();
  });

  // -- USWDS structural conformance --------------------------------------------

  test('@uswds scrollable container is present', async ({ page }) => {
    await expect(page.locator('.usa-table-container--scrollable')).toBeAttached();
  });

  test('@uswds scrollable container has tabindex="0" for keyboard scrolling', async ({ page }) => {
    await expect(
      page.locator('.usa-table-container--scrollable')
    ).toHaveAttribute('tabindex', '0');
  });

  test('@uswds scrollable container is keyboard-focusable via Tab', async ({ page }) => {
    const scrollable = page.locator('.usa-table-container--scrollable');
    await scrollable.focus();
    await expect(scrollable).toBeFocused();
  });

  // -- Sortable table ----------------------------------------------------------

  test('sortable column headers are buttons', async ({ page }) => {
    const sortableName = page.locator('table').nth(2).getByRole('button', { name: 'Name' });
    await expect(sortableName).toBeVisible();
  });

  test('active sort column has aria-sort attribute', async ({ page, checkA11y }) => {
    const sortableTable = page.locator('table').nth(2);
    const nameTh = sortableTable.locator('th').filter({ hasText: 'Name' });
    await expect(nameTh).toHaveAttribute('aria-sort');
    await checkA11y();
  });

  test('inactive sort columns have aria-sort="none"', async ({ page }) => {
    const sortableTable = page.locator('table').nth(2);
    const roleTh = sortableTable.locator('th').filter({ hasText: 'Role' });
    await expect(roleTh).toHaveAttribute('aria-sort', 'none');
  });
});
