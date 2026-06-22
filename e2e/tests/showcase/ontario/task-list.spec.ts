import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioTaskList — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/task-list');
  });

  test('renders ontario-task-list custom element', async ({ page }) => {
    await expect(page.locator('ontario-task-list').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Task List');
  });

  test('ontario-task-list is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-task-list').first();
    await expect(el).toHaveClass(/hydrated/);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    // Disable upstream ODS component issues:
    // - 'aria-allowed-role': ontario-task renders role="group" on <li>.
    // - 'aria-required-children': ontario-task-list renders <ul role="list">
    //   <slot/></ul> — the <slot> placeholder is not a valid list child, causing
    //   axe to flag missing required children before slot content fills in.
    await checkA11y({ disableRules: ['aria-allowed-role', 'aria-required-children'] });
  });

  test('axe: zero violations (full, incl. color-contrast)', async ({ page, checkA11yFull }) => {
    await checkA11yFull({ disableRules: ['aria-allowed-role', 'aria-required-children'] });
  });

  test('Raleway font is loaded', async ({ page }) => {
    const loaded = await page.evaluate(() => document.fonts.check('16px Raleway'));
    expect(loaded).toBe(true);
  });

  test('renders task list heading', async ({ page }) => {
    await expect(page.locator('ontario-task-list').first()).toHaveClass(/hydrated/);
    await expect(page.locator('text=Application steps')).toBeVisible();
  });

  test('renders task items inside the list', async ({ page }) => {
    await expect(page.locator('ontario-task').first()).toHaveClass(/hydrated/);
    const count = await page.locator('ontario-task').count();
    expect(count).toBe(3);
  });
});
