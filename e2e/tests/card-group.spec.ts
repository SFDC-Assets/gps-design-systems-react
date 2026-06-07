import { test, expect } from '../fixtures/test-base';

test.describe('CardGroup', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/card-group');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders card group container', async ({ page }) => {
    await expect(page.locator('.usa-card-group')).toBeVisible();
  });

  test('renders multiple cards in the group', async ({ page }) => {
    const cards = page.locator('.usa-card-group .usa-card');
    const count = await cards.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('cards display headings', async ({ page }) => {
    await expect(page.locator('.usa-card__heading').first()).toBeVisible();
  });

  test('cards display body content', async ({ page }) => {
    await expect(page.locator('.usa-card__body').first()).toBeVisible();
  });

  // -- Layout ------------------------------------------------------------------

  test('card group uses list element structure', async ({ page }) => {
    const list = page.locator('ul.usa-card-group, ol.usa-card-group');
    const count = await list.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  // -- Accessibility -----------------------------------------------------------

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
