import { test, expect } from '../fixtures/test-base';

test.describe('Tooltip', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/tooltip');
  });

  // -- Rendering ---------------------------------------------------------------

  test('tooltip trigger is visible', async ({ page }) => {
    await expect(page.locator('.usa-tooltip').first()).toBeVisible();
  });

  test('tooltip body is hidden initially', async ({ page }) => {
    await expect(page.locator('.usa-tooltip__body').first()).not.toBeVisible();
  });

  // -- Interaction (mouse) -----------------------------------------------------

  test('hovering trigger shows tooltip', async ({ page }) => {
    const trigger = page.locator('.usa-tooltip').first();
    await trigger.hover();
    await expect(page.locator('.usa-tooltip__body').first()).toBeVisible();
  });

  test('moving mouse away hides tooltip', async ({ page }) => {
    const trigger = page.locator('.usa-tooltip').first();
    await trigger.hover();
    await expect(page.locator('.usa-tooltip__body').first()).toBeVisible();
    await page.locator('body').hover({ position: { x: 0, y: 0 } });
    await expect(page.locator('.usa-tooltip__body').first()).not.toBeVisible();
  });

  // -- Interaction (keyboard) --------------------------------------------------

  test('focusing trigger shows tooltip', async ({ page }) => {
    const trigger = page.locator('.usa-tooltip').first().locator('[data-position]');
    await trigger.focus();
    await expect(page.locator('.usa-tooltip__body').first()).toBeVisible();
  });

  test('Escape hides tooltip while focused', async ({ page }) => {
    const trigger = page.locator('.usa-tooltip').first().locator('[data-position]');
    await trigger.focus();
    await expect(page.locator('.usa-tooltip__body').first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.usa-tooltip__body').first()).not.toBeVisible();
  });

  // -- ARIA --------------------------------------------------------------------

  test('trigger has aria-describedby linking to tooltip', async ({ page, checkA11y }) => {
    const trigger = page.locator('.usa-tooltip').first().locator('[data-position]');
    const describedBy = await trigger.getAttribute('aria-describedby');
    expect(describedBy).toBeTruthy();
    await expect(page.locator(`#${describedBy}`)).toBeAttached();
    await checkA11y();
  });

  test('tooltip body has role="tooltip"', async ({ page }) => {
    await expect(page.locator('.usa-tooltip__body[role="tooltip"]').first()).toBeAttached();
  });

  // -- Position variants -------------------------------------------------------

  test('top position tooltip renders', async ({ page }) => {
    const topTrigger = page.locator('[data-position="top"]').first();
    await topTrigger.hover();
    await expect(page.locator('.usa-tooltip__body--top').first()).toBeVisible();
  });
});
