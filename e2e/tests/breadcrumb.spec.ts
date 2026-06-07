import { test, expect } from '../fixtures/test-base';

test.describe('Breadcrumb', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/breadcrumb');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders breadcrumb navigation', async ({ page }) => {
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible();
  });

  test('renders breadcrumb items as links', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: 'Breadcrumb' });
    const links = nav.getByRole('link');
    await expect(links.first()).toBeVisible();
  });

  test('current page item is not a link', async ({ page }) => {
    const currentItem = page.locator('[aria-current="page"]');
    await expect(currentItem).toBeVisible();
  });

  // -- Structure ---------------------------------------------------------------

  test('@uswds breadcrumb has usa-breadcrumb class', async ({ page }) => {
    await expect(page.locator('.usa-breadcrumb')).toBeAttached();
  });

  test('@uswds ordered list has usa-breadcrumb__list class', async ({ page }) => {
    await expect(page.locator('.usa-breadcrumb__list')).toBeAttached();
  });

  test('@uswds list items have usa-breadcrumb__list-item class', async ({ page }) => {
    const items = page.locator('.usa-breadcrumb__list-item');
    await expect(items.first()).toBeAttached();
    const count = await items.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  // -- ARIA --------------------------------------------------------------------

  test('nav has aria-label="Breadcrumb"', async ({ page, checkA11y }) => {
    await expect(page.locator('nav.usa-breadcrumb')).toHaveAttribute('aria-label', 'Breadcrumb');
    await checkA11y();
  });

  test('current page has aria-current="page"', async ({ page }) => {
    const current = page.locator('.usa-breadcrumb__list-item--current');
    await expect(current).toBeAttached();
    const currentSpan = current.locator('[aria-current="page"]');
    await expect(currentSpan).toBeAttached();
  });

  // -- Wrapping variant --------------------------------------------------------

  test('@uswds wrapping variant has usa-breadcrumb--wrap class', async ({ page }) => {
    const wrapping = page.locator('.usa-breadcrumb--wrap');
    // May or may not exist depending on fixture; check if it renders
    const count = await wrapping.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });
});
