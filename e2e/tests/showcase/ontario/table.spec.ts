import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioTable — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/table');
  });

  test('renders ontario-table custom element', async ({ page }) => {
    await expect(page.locator('ontario-table').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Table');
  });

  test('ontario-table is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-table').first();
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

  test('table renders caption', async ({ page }) => {
    await expect(page.locator('ontario-table').first()).toHaveClass(/hydrated/);
    await expect(page.locator('text=Sample data')).toBeVisible();
  });

  test('table renders column headers', async ({ page }) => {
    await expect(page.locator('ontario-table').first()).toHaveClass(/hydrated/);
    // Content may be in shadow DOM — check both shadow root and light DOM
    const headerText = await page.locator('ontario-table').evaluate(el => {
      return (el.shadowRoot?.textContent || '') + (el.textContent || '');
    });
    expect(headerText).toContain('Name');
    expect(headerText).toContain('Role');
  });

  test('table renders data rows', async ({ page }) => {
    await expect(page.locator('ontario-table').first()).toHaveClass(/hydrated/);
    // Content may be in shadow DOM — check both shadow root and light DOM
    const tableText = await page.locator('ontario-table').evaluate(el => {
      return (el.shadowRoot?.textContent || '') + (el.textContent || '');
    });
    expect(tableText).toContain('Alice');
    expect(tableText).toContain('Bob');
  });
});
