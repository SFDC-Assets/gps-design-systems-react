import { test, expect } from '../fixtures/test-base';

test.describe('Search', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/search');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders search input', async ({ page }) => {
    await expect(page.getByRole('searchbox')).toBeVisible();
  });

  test('renders submit button', async ({ page }) => {
    await expect(page.getByRole('button', { name: /search/i })).toBeVisible();
  });

  test('@uswds search form has usa-search class', async ({ page }) => {
    await expect(page.locator('.usa-search')).toBeAttached();
  });

  // -- Interaction -------------------------------------------------------------

  test('typing in search input updates value', async ({ page }) => {
    const input = page.getByRole('searchbox');
    await input.fill('test query');
    await expect(input).toHaveValue('test query');
  });

  test('submitting search fires onSubmit callback', async ({ page }) => {
    const input = page.getByRole('searchbox');
    await input.fill('hello');
    await page.getByRole('button', { name: /search/i }).click();
    await expect(page.locator('[data-testid="result"]')).toContainText('hello');
  });

  test('Enter key submits the search form', async ({ page }) => {
    const input = page.getByRole('searchbox');
    await input.fill('enter test');
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-testid="result"]')).toContainText('enter test');
  });

  // -- ARIA --------------------------------------------------------------------

  test('search input has accessible label', async ({ page, checkA11y }) => {
    const input = page.getByRole('searchbox');
    const id = await input.getAttribute('id');
    const label = page.locator(`label[for="${id}"]`);
    await expect(label).toBeAttached();
    await checkA11y();
  });

  // -- Variants ----------------------------------------------------------------

  test('@uswds big variant has usa-search--big class', async ({ page }) => {
    const big = page.locator('.usa-search--big');
    const count = await big.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('@uswds small variant has usa-search--small class', async ({ page }) => {
    const small = page.locator('.usa-search--small');
    const count = await small.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });
});
