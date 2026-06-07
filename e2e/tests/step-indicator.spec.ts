import { test, expect } from '../fixtures/test-base';

test.describe('StepIndicator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/step-indicator');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders step indicator container', async ({ page }) => {
    await expect(page.locator('.usa-step-indicator')).toBeVisible();
  });

  test('renders step segments', async ({ page }) => {
    const segments = page.locator('.usa-step-indicator__segment');
    const count = await segments.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('displays current step heading', async ({ page }) => {
    await expect(page.locator('.usa-step-indicator__heading')).toBeVisible();
  });

  // -- State -------------------------------------------------------------------

  test('completed steps have complete class', async ({ page }) => {
    const complete = page.locator('.usa-step-indicator__segment--complete');
    const count = await complete.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('current step has current class', async ({ page }) => {
    const current = page.locator('.usa-step-indicator__segment--current');
    await expect(current).toBeAttached();
  });

  // -- ARIA --------------------------------------------------------------------

  test('step indicator has aria-label or heading label', async ({ page }) => {
    const heading = page.locator('.usa-step-indicator__heading');
    const text = await heading.textContent();
    expect(text).toBeTruthy();
  });

  test('counters display step position', async ({ page }) => {
    const counter = page.locator('.usa-step-indicator__current-step, .usa-step-indicator__total-steps');
    const count = await counter.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
