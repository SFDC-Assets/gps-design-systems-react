import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioHintExpander', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/hint-expander');
  });

  test('renders ontario-hint-expander custom element', async ({ page }) => {
    await expect(page.locator('ontario-hint-expander').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toHaveText('Hint Expander');
  });

  test('at least one ontario-hint-expander element is present on the page', async ({ page }) => {
    const count = await page.locator('ontario-hint-expander').count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('hint expander element is attached to the DOM', async ({ page }) => {
    const el = page.locator('ontario-hint-expander').first();
    await expect(el).toBeAttached();
  });

  test('hint expander does not have aria-hidden=true by default', async ({ page }) => {
    const el = page.locator('ontario-hint-expander').first();
    await expect(el).not.toHaveAttribute('aria-hidden', 'true');
  });
});
