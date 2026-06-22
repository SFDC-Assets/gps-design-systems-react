import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioTask', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/task');
  });

  test('renders ontario-task custom element', async ({ page }) => {
    await expect(page.locator('ontario-task').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toHaveText('Task');
  });

  test('renders not-started variant', async ({ page }) => {
    await expect(page.locator('ontario-task').nth(0)).toBeVisible();
  });

  test('renders in-progress variant', async ({ page }) => {
    await expect(page.locator('ontario-task').nth(1)).toBeVisible();
  });

  test('renders complete variant', async ({ page }) => {
    await expect(page.locator('ontario-task').nth(2)).toBeVisible();
  });

  test('renders multiple ontario-task elements on the page', async ({ page }) => {
    const tasks = page.locator('ontario-task');
    await expect(tasks).toHaveCount(3);
  });
});
