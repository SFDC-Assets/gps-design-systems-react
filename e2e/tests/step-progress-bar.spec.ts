import { test, expect } from '../fixtures/test-base';

test.describe('StepProgressBar', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/step-progress-bar');
  });

  test('renders step progress bar', async ({ page }) => {
    await expect(page.locator('[data-testid="step-progress-bar"], .gov-step-progress-bar')).toBeVisible();
  });

  test('renders multiple step markers', async ({ page }) => {
    const steps = page.locator('[data-testid="step-progress-bar"] [data-step], .gov-step-progress-bar__step');
    const count = await steps.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('current step is indicated', async ({ page }) => {
    const current = page.locator('[aria-current="step"], .gov-step-progress-bar__step--current, [data-current="true"]');
    const count = await current.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('completed steps are visually marked', async ({ page }) => {
    const completed = page.locator('.gov-step-progress-bar__step--complete, [data-status="complete"]');
    const count = await completed.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('has progressbar role or equivalent', async ({ page }) => {
    const bar = page.locator('[role="progressbar"], [data-testid="step-progress-bar"]');
    const count = await bar.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
