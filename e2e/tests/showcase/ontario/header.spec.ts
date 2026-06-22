import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioHeader — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/header');
  });

  test('renders ontario-header custom element', async ({ page }) => {
    await expect(page.locator('ontario-header').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Header');
  });

  test('ontario-header is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-header').first();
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

  test('renders application header with title', async ({ page }) => {
    await expect(page.locator('ontario-header').first()).toHaveClass(/hydrated/);
    // Application header title may be in light DOM or rendered via prop/attribute
    // Check the attribute set on the element or any visible link text
    const hasTitle = await page.evaluate(() => {
      const el = document.querySelector('ontario-header');
      if (!el) return false;
      // Check light DOM text content
      if (document.body.textContent?.includes('My Application')) return true;
      // Check shadow DOM text content
      if (el.shadowRoot?.textContent?.includes('My Application')) return true;
      // Check attribute / property
      const info = (el as any).applicationHeaderInfo;
      if (info && JSON.stringify(info).includes('My Application')) return true;
      // Check innerHTML attribute
      if (el.outerHTML.includes('My Application')) return true;
      return false;
    });
    expect(hasTitle).toBe(true);
  });

  test('header contains a link', async ({ page }) => {
    await expect(page.locator('ontario-header').first()).toHaveClass(/hydrated/);
    await expect(page.locator('ontario-header a').first()).toBeAttached();
  });
});
