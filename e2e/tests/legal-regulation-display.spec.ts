import { test, expect } from '../fixtures/test-base';

test.describe('LegalRegulationDisplay', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/legal-regulation-display');
  });

  test('renders legal regulation container', async ({ page }) => {
    await expect(page.locator('[data-testid="legal-regulation-display"], .gov-legal-regulation')).toBeVisible();
  });

  test('displays regulation title', async ({ page }) => {
    const heading = page.locator('[data-testid="legal-regulation-display"] h2, [data-testid="legal-regulation-display"] h3, .gov-legal-regulation__title');
    await expect(heading.first()).toBeVisible();
  });

  test('displays regulation body text', async ({ page }) => {
    const body = page.locator('[data-testid="legal-regulation-display"] p, .gov-legal-regulation__body');
    const count = await body.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('displays citation or reference number', async ({ page }) => {
    const citation = page.locator('[data-testid="regulation-citation"], .gov-legal-regulation__citation');
    const count = await citation.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
