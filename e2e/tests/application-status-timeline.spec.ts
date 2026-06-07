import { test, expect } from '../fixtures/test-base';

test.describe('ApplicationStatusTimeline', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/application-status-timeline');
  });

  test('renders timeline container', async ({ page }) => {
    await expect(page.locator('[data-testid="application-status-timeline"], .gov-timeline')).toBeVisible();
  });

  test('renders multiple timeline steps', async ({ page }) => {
    const steps = page.locator('[data-testid="timeline-step"], .gov-timeline__step, .gov-timeline__item');
    const count = await steps.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('current step is visually distinguished', async ({ page }) => {
    const current = page.locator('[aria-current="step"], .gov-timeline__step--current, [data-current="true"]');
    const count = await current.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('completed steps show completed state', async ({ page }) => {
    const completed = page.locator('.gov-timeline__step--complete, [data-status="complete"]');
    const count = await completed.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('each step displays label text', async ({ page }) => {
    const labels = page.locator('.gov-timeline__label, .gov-timeline__step-label');
    const count = await labels.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
