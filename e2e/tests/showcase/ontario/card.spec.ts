import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioCard — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/card');
  });

  test('renders ontario-card custom element', async ({ page }) => {
    await expect(page.locator('ontario-card').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Card');
  });

  test('ontario-card is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-card').first();
    await expect(el).toHaveClass(/hydrated/);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    // Disable 'listitem': OntarioCard renders as <li> — designed as a child of
    // OntarioCardCollection. Used standalone on this showcase page it is a <li>
    // without a parent list, which axe flags as a structural violation.
    await checkA11y({ disableRules: ['listitem'] });
  });

  test('axe: zero violations (full, incl. color-contrast)', async ({ page, checkA11yFull }) => {
    await checkA11yFull({ disableRules: ['listitem'] });
  });

  test('Raleway font is loaded', async ({ page }) => {
    const loaded = await page.evaluate(() => document.fonts.check('16px Raleway'));
    expect(loaded).toBe(true);
  });

  test('renders card label', async ({ page }) => {
    await expect(page.locator('text=Sample Card')).toBeVisible();
  });

  test('card contains a link', async ({ page }) => {
    await expect(page.locator('ontario-card a')).toBeAttached();
  });
});
