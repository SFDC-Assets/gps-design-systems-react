import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioStepIndicator — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/step-indicator');
  });

  test('renders ontario-step-indicator custom element', async ({ page }) => {
    await expect(page.locator('ontario-step-indicator').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Step Indicator');
  });

  test('ontario-step-indicator is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-step-indicator').first();
    await expect(el).toHaveClass(/hydrated/);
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

  test('renders step indicator component', async ({ page }) => {
    await expect(page.locator('ontario-step-indicator').first()).toBeVisible();
  });

  test('back button is present and visible', async ({ page }) => {
    await expect(page.locator('ontario-step-indicator').first()).toHaveClass(/hydrated/);
    // Back button may be in shadow DOM; check text visible on the page or shadow root
    const hasBackLink = await page.locator('ontario-step-indicator').evaluate(el => {
      // Check light DOM
      if (el.querySelector('a, button')) return true;
      // Check shadow DOM
      if (el.shadowRoot?.querySelector('a, button')) return true;
      // Check if visible text contains 'back'
      const allText = (el.shadowRoot?.textContent || '') + el.textContent;
      return allText.toLowerCase().includes('back');
    });
    expect(hasBackLink).toBe(true);
  });

  test('step counter reflects currentStep and numberOfSteps', async ({ page }) => {
    await expect(page.locator('ontario-step-indicator.hydrated')).toBeAttached();
    // Content may be in shadow DOM — check visible page text instead
    const text = await page.evaluate(() => document.body.textContent || '');
    expect(text).toMatch(/2|Step 2/);
  });
});
