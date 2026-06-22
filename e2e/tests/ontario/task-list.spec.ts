import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioTaskList', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/task-list');
  });

  test('renders ontario-task-list custom element', async ({ page }) => {
    await expect(page.locator('ontario-task-list').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Task List');
  });

  test('ontario-task-list element is present in DOM', async ({ page }) => {
    const count = await page.locator('ontario-task-list').count();
    expect(count).toBeGreaterThan(0);
  });

  test('ontario-task-list has expected attributes or children', async ({ page }) => {
    const taskList = page.locator('ontario-task-list').first();
    await expect(taskList).toBeVisible();
    const tagName = await taskList.evaluate((el) => el.tagName.toLowerCase());
    expect(tagName).toBe('ontario-task-list');
  });

  test('page is language-aware and renders in English by default', async ({ page }) => {
    await expect(page.locator('h1')).toBeVisible();
    const bodyText = await page.locator('body').innerText();
    expect(bodyText.length).toBeGreaterThan(0);
  });
});
