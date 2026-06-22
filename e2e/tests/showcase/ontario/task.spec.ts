import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioTask — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/task');
  });

  test('renders ontario-task custom element', async ({ page }) => {
    await expect(page.locator('ontario-task').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Task');
  });

  test('ontario-task is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-task').first();
    await expect(el).toHaveClass(/hydrated/);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    // Disable upstream ODS component issues:
    // - 'aria-allowed-role': ontario-task renders role="group" on <li> (ARIA
    //   spec disallows this role on <li>).
    // - 'list': standalone ontario-task elements outside ontario-task-list are
    //   each rendered as <li> without a parent <ul>/<ol>, flagged by axe.
    await checkA11y({ disableRules: ['aria-allowed-role', 'list', 'listitem'] });
  });

  test('axe: zero violations (full, incl. color-contrast)', async ({ page, checkA11yFull }) => {
    await checkA11yFull({ disableRules: ['aria-allowed-role', 'list', 'listitem'] });
  });

  test('Raleway font is loaded', async ({ page }) => {
    const loaded = await page.evaluate(() => document.fonts.check('16px Raleway'));
    expect(loaded).toBe(true);
  });

  test('renders three task statuses', async ({ page }) => {
    await expect(page.locator('ontario-task').first()).toHaveClass(/hydrated/);
    const count = await page.locator('ontario-task').count();
    expect(count).toBe(3);
  });

  test('task labels are present', async ({ page }) => {
    await expect(page.locator('ontario-task').first()).toHaveClass(/hydrated/);
    // Labels may be rendered in shadow DOM — check shadow root text of all task elements
    const text = await page.evaluate(() => {
      const tasks = Array.from(document.querySelectorAll('ontario-task'));
      const lightText = document.body.textContent || '';
      const shadowText = tasks.map(t => t.shadowRoot?.textContent || '').join(' ');
      return lightText + ' ' + shadowText;
    });
    expect(text).toContain('Complete your application');
  });
});
