import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioStepIndicator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/step-indicator');
  });

  test('renders ontario-step-indicator custom element', async ({ page }) => {
    await expect(page.locator('ontario-step-indicator').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Step Indicator');
  });

  test('at least one ontario-step-indicator element exists on the page', async ({ page }) => {
    const count = await page.locator('ontario-step-indicator').count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('ontario-step-indicator is attached to the DOM', async ({ page }) => {
    const element = page.locator('ontario-step-indicator').first();
    await expect(element).toBeAttached();
  });

  test('page loads without console errors related to the component', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    await page.goto('/ontario-lab/#/ontario/step-indicator');
    await page.locator('ontario-step-indicator').first().waitFor({ state: 'attached' });
    const componentErrors = errors.filter((e) => e.toLowerCase().includes('ontario-step-indicator'));
    expect(componentErrors).toHaveLength(0);
  });
});
