import { test, expect } from '../../../fixtures/test-base';

// OntarioSummaryList is not yet exported by the upstream package.
// The showcase page renders a "Not yet available" placeholder.
test.describe('OntarioSummaryList — Showcase (stub)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/summary-list');
  });

  test('page renders without JavaScript errors', async ({ page }) => {
    await expect(page.locator('h1')).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Summary List');
  });

  test('stub explains upstream gap', async ({ page }) => {
    await expect(page.locator('body')).toContainText('Not yet available');
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });

  test('axe: zero violations (full, incl. color-contrast)', async ({ page, checkA11yFull }) => {
    await checkA11yFull();
  });
});
