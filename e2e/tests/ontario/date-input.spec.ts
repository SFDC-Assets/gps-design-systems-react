import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioDateInput', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/date-input');
  });

  test('renders ontario-date-input custom element', async ({ page }) => {
    await expect(page.locator('ontario-date-input').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Date Input');
  });

  test('ontario-date-input element is present in the DOM', async ({ page }) => {
    const count = await page.locator('ontario-date-input').count();
    expect(count).toBeGreaterThan(0);
  });

  test('ontario-date-input does not have aria-hidden', async ({ page }) => {
    const el = page.locator('ontario-date-input').first();
    await expect(el).toBeVisible();
    const ariaHidden = await el.getAttribute('aria-hidden');
    expect(ariaHidden).not.toBe('true');
  });

  test('page loads without console errors related to ontario-date-input', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    await page.goto('/ontario-lab/#/ontario/date-input');
    await page.locator('ontario-date-input').first().waitFor({ state: 'visible' });
    const relevantErrors = errors.filter(e => e.toLowerCase().includes('ontario-date-input'));
    expect(relevantErrors).toHaveLength(0);
  });
});
