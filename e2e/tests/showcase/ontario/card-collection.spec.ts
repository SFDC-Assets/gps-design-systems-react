import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioCardCollection — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/card-collection');
  });

  test('renders ontario-card-collection custom element', async ({ page }) => {
    await expect(page.locator('ontario-card-collection').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Card Collection');
  });

  test('ontario-card-collection is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-card-collection').first();
    await expect(el).toHaveClass(/hydrated/);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    // Disable list/listitem: OntarioCardCollection renders <ul><slot/></ul> in
    // its shadow DOM. Stencil projects slotted <li> children into the shadow
    // <ul>, but axe sees the raw <slot> element as a non-<li> list child and
    // the projected <li> as floating outside a list — a known axe limitation
    // with Stencil slot rendering.
    await checkA11y({ disableRules: ['list', 'listitem'] });
  });

  test('axe: zero violations (full, incl. color-contrast)', async ({ page, checkA11yFull }) => {
    await checkA11yFull({ disableRules: ['list', 'listitem'] });
  });

  test('Raleway font is loaded', async ({ page }) => {
    const loaded = await page.evaluate(() => document.fonts.check('16px Raleway'));
    expect(loaded).toBe(true);
  });

  test('renders three cards', async ({ page }) => {
    await expect(page.locator('ontario-card-collection').first()).toHaveClass(/hydrated/);
    const count = await page.locator('ontario-card').count();
    expect(count).toBe(3);
  });

  test('all cards are visible', async ({ page }) => {
    const cards = page.locator('ontario-card');
    await expect(cards.nth(0)).toBeVisible();
    await expect(cards.nth(1)).toBeVisible();
    await expect(cards.nth(2)).toBeVisible();
  });
});
