import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioCheckboxes', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/checkboxes');
  });

  test('renders ontario-checkboxes custom element', async ({ page }) => {
    await expect(page.locator('ontario-checkboxes').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toHaveText('Checkboxes');
  });

  test('at least one ontario-checkboxes element is present on the page', async ({ page }) => {
    const checkboxes = page.locator('ontario-checkboxes');
    await expect(checkboxes.first()).toBeVisible();
    const count = await checkboxes.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('ontario-checkboxes element is attached to the DOM', async ({ page }) => {
    const element = page.locator('ontario-checkboxes').first();
    await expect(element).toBeAttached();
  });

  test('page renders without console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    await page.goto('/ontario-lab/#/ontario/checkboxes');
    await page.locator('ontario-checkboxes').first().waitFor({ state: 'visible' });
    expect(errors).toHaveLength(0);
  });
});
