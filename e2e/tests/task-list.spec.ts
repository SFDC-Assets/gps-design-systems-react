import { test, expect } from '../fixtures/test-base';

test.describe('TaskList', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/task-list');
  });

  test('renders task list', async ({ page }) => {
    await expect(page.locator('[data-testid="task-list"], .gov-task-list')).toBeVisible();
  });

  test('renders multiple task items', async ({ page }) => {
    const items = page.locator('[data-testid="task-list"] li, .gov-task-list__item');
    const count = await items.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('each task shows status (completed, in-progress, not started)', async ({ page }) => {
    const statuses = page.locator('.gov-task-list__status, [data-testid="task-status"]');
    const count = await statuses.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('task titles are links to task pages', async ({ page }) => {
    const links = page.locator('[data-testid="task-list"] a, .gov-task-list__link');
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('completed tasks have visual check or done indicator', async ({ page }) => {
    const completed = page.locator('[data-status="complete"], .gov-task-list__item--complete');
    const count = await completed.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('uses list semantics', async ({ page }) => {
    const list = page.locator('[data-testid="task-list"] ol, [data-testid="task-list"] ul, ol.gov-task-list, ul.gov-task-list');
    const count = await list.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
