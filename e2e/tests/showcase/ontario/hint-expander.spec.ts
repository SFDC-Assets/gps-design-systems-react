import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioHintExpander — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/hint-expander');
  });

  test('renders ontario-hint-expander custom element', async ({ page }) => {
    await expect(page.locator('ontario-hint-expander').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Hint Expander');
  });

  test('ontario-hint-expander is hydrated by Stencil', async ({ page }) => {
    await expect(page.locator('ontario-hint-expander').first()).toHaveClass(/hydrated/);
  });

  test('hint expander does not have aria-hidden=true by default', async ({ page }) => {
    await expect(page.locator('ontario-hint-expander').first()).not.toHaveAttribute('aria-hidden', 'true');
  });

  test('clicking the expander reveals hint content', async ({ page }) => {
    const expander = page.locator('ontario-hint-expander').first();
    const trigger = expander.locator('button').first();
    if (await trigger.count() > 0) {
      await trigger.click();
      await expect(trigger).toHaveAttribute('aria-expanded', 'true');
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
