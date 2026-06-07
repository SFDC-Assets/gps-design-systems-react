import { test, expect } from '../fixtures/test-base';

test.describe('FormNavigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/form-navigation');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders section list', async ({ page }) => {
    const nav = page.getByRole('navigation');
    await expect(nav).toBeVisible();
  });

  test('renders multiple section links', async ({ page }) => {
    const links = page.getByRole('navigation').getByRole('link');
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('active section has current modifier class', async ({ page }) => {
    const current = page.locator('[aria-current="step"], [aria-current="page"], .current');
    await expect(current).toBeAttached();
  });

  // -- Interaction -------------------------------------------------------------

  test('clicking a section fires onNavigate with correct sectionId', async ({ page }) => {
    const links = page.getByRole('navigation').getByRole('link');
    await links.nth(1).click();
    await expect(page.locator('[data-testid="result"]')).toContainText('section');
  });

  test('clicking different sections updates result', async ({ page }) => {
    const links = page.getByRole('navigation').getByRole('link');
    await links.nth(0).click();
    const firstResult = await page.locator('[data-testid="result"]').textContent();
    await links.nth(1).click();
    const secondResult = await page.locator('[data-testid="result"]').textContent();
    expect(firstResult).not.toBe(secondResult);
  });

  // -- ARIA --------------------------------------------------------------------

  test('navigation has accessible label', async ({ page, checkA11y }) => {
    const nav = page.getByRole('navigation');
    const label = await nav.getAttribute('aria-label');
    expect(label).toBeTruthy();
    await checkA11y();
  });

  // -- Keyboard ----------------------------------------------------------------

  test('sections are keyboard navigable via Tab', async ({ page }) => {
    const links = page.getByRole('navigation').getByRole('link');
    await links.first().focus();
    await expect(links.first()).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(links.nth(1)).toBeFocused();
  });

  test('Enter activates a focused section link', async ({ page }) => {
    const links = page.getByRole('navigation').getByRole('link');
    await links.nth(1).focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-testid="result"]')).toContainText('section');
  });
});
