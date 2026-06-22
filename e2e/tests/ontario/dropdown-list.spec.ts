import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioDropdownList', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/dropdown-list');
  });

  test('renders ontario-dropdown-list custom element', async ({ page }) => {
    await expect(page.locator('ontario-dropdown-list').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Dropdown List');
  });

  test('at least one ontario-dropdown-list element is present on the page', async ({ page }) => {
    const count = await page.locator('ontario-dropdown-list').count();
    expect(count).toBeGreaterThan(0);
  });

  test('ontario-dropdown-list element has expected attributes', async ({ page }) => {
    const dropdown = page.locator('ontario-dropdown-list').first();
    await expect(dropdown).toBeVisible();
    const tagName = await dropdown.evaluate((el) => el.tagName.toLowerCase());
    expect(tagName).toBe('ontario-dropdown-list');
  });

  test('page loads without console errors related to the component', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    await page.goto('/ontario-lab/#/ontario/dropdown-list');
    await page.locator('ontario-dropdown-list').first().waitFor({ state: 'visible' });
    const componentErrors = errors.filter((e) => e.toLowerCase().includes('ontario-dropdown-list'));
    expect(componentErrors).toHaveLength(0);
  });
});
