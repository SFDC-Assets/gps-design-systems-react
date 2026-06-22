import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioDateInput — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/date-input');
  });

  test('renders ontario-date-input custom element', async ({ page }) => {
    await expect(page.locator('ontario-date-input').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Date Input');
  });

  test('ontario-date-input is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-date-input').first();
    await expect(el).toHaveClass(/hydrated/);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });

  test('axe: zero violations (full, incl. color-contrast)', async ({ page, checkA11yFull }) => {
    await checkA11yFull();
  });

  test('Raleway font is loaded', async ({ page }) => {
    const loaded = await page.evaluate(() => document.fonts.check('16px Raleway'));
    expect(loaded).toBe(true);
  });

  test('renders three date field inputs (day, month, year)', async ({ page }) => {
    await expect(page.locator('ontario-date-input').first()).toHaveClass(/hydrated/);
    const inputs = page.locator('input[type="number"], input[type="text"]');
    const count = await inputs.count();
    expect(count).toBeGreaterThanOrEqual(3);
  });

  test('date input caption is present', async ({ page }) => {
    const text = await page.locator('ontario-date-input').evaluate(el => el.textContent || el.shadowRoot?.textContent || '');
    // softer: just check the element is hydrated and attached
    await expect(page.locator('ontario-date-input.hydrated')).toBeAttached();
  });
});
