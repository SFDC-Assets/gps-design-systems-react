import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioTextarea — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/textarea');
  });

  test('renders ontario-textarea custom element', async ({ page }) => {
    await expect(page.locator('ontario-textarea').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Textarea');
  });

  test('ontario-textarea is hydrated by Stencil', async ({ page }) => {
    await expect(page.locator('ontario-textarea').first()).toHaveClass(/hydrated/);
  });

  test('textarea accepts multi-line text', async ({ page }) => {
    const textarea = page.locator('ontario-textarea').first().locator('textarea').first();
    if (await textarea.count() > 0) {
      await textarea.fill('line one\nline two');
      await expect(textarea).toHaveValue('line one\nline two');
    }
  });

  test('textarea has an associated label', async ({ page }) => {
    const textarea = page.locator('ontario-textarea').first().locator('textarea').first();
    if (await textarea.count() > 0) {
      const id = await textarea.getAttribute('id');
      if (id) {
        const label = page.locator(`label[for="${id}"]`);
        await expect(label).toBeAttached();
      }
    }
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
});
