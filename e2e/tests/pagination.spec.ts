import { test, expect } from '../fixtures/test-base';

test.describe('Pagination', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/pagination');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders pagination navigation', async ({ page }) => {
    await expect(page.getByRole('navigation', { name: 'Pagination' })).toBeVisible();
  });

  test('@uswds pagination has usa-pagination class', async ({ page }) => {
    await expect(page.locator('.usa-pagination')).toBeAttached();
  });

  test('renders page number links', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: 'Pagination' });
    const links = nav.getByRole('link');
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(3);
  });

  test('current page is indicated with aria-current="page"', async ({ page }) => {
    const currentPage = page.locator('[aria-current="page"]');
    await expect(currentPage).toBeVisible();
  });

  // -- Interaction -------------------------------------------------------------

  test('clicking a page number navigates to that page', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: 'Pagination' });
    const page2Link = nav.getByRole('link', { name: '2' });
    await page2Link.click();
    await expect(page.locator('[data-testid="result"]')).toContainText('page:2');
  });

  test('clicking next arrow navigates forward', async ({ page }) => {
    const nextLink = page.locator('.usa-pagination__next-page');
    await nextLink.click();
    await expect(page.locator('[data-testid="result"]')).toContainText('page:2');
  });

  test('clicking previous arrow navigates backward', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: 'Pagination' });
    await nav.getByRole('link', { name: '3' }).click();
    const prevLink = page.locator('.usa-pagination__previous-page');
    await prevLink.click();
    await expect(page.locator('[data-testid="result"]')).toContainText('page:2');
  });

  // -- ARIA --------------------------------------------------------------------

  test('nav has aria-label="Pagination"', async ({ page, checkA11y }) => {
    await expect(
      page.getByRole('navigation', { name: 'Pagination' })
    ).toHaveAttribute('aria-label', 'Pagination');
    await checkA11y();
  });

  test('page links have aria-label with page number', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: 'Pagination' });
    const firstPageLink = nav.locator('.usa-pagination__button').first();
    const label = await firstPageLink.getAttribute('aria-label');
    expect(label).toContain('Page');
  });
});
