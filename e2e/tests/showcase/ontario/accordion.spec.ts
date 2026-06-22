import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioAccordion — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/accordion');
  });

  test('renders ontario-accordion custom element', async ({ page }) => {
    await expect(page.locator('ontario-accordion').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Accordion');
  });

  test('ontario-accordion is hydrated by Stencil', async ({ page }) => {
    await expect(page.locator('ontario-accordion').first()).toHaveClass(/hydrated/);
  });

  test('accordion toggle opens panel', async ({ page }) => {
    const accordion = page.locator('ontario-accordion').first();
    const button = accordion.locator('button').first();
    await button.click();
    // After click the button should be aria-expanded=true
    await expect(button).toHaveAttribute('aria-expanded', 'true');
  });

  test('accordion toggle closes open panel', async ({ page }) => {
    const accordion = page.locator('ontario-accordion').first();
    const button = accordion.locator('button').first();
    await button.click();
    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  test('accordion button is keyboard-activatable', async ({ page }) => {
    const accordion = page.locator('ontario-accordion').first();
    const button = accordion.locator('button').first();
    await button.focus();
    await page.keyboard.press('Enter');
    await expect(button).toHaveAttribute('aria-expanded', 'true');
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
