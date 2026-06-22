import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioFieldset', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/fieldset');
  });

  test('renders ontario-fieldset custom element', async ({ page }) => {
    await expect(page.locator('ontario-fieldset').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Fieldset');
  });

  test('at least one ontario-fieldset element is present in the DOM', async ({ page }) => {
    const count = await page.locator('ontario-fieldset').count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('ontario-fieldset element is attached to the document', async ({ page }) => {
    const element = page.locator('ontario-fieldset').first();
    await expect(element).toBeAttached();
  });
});
