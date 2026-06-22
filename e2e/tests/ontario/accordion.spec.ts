import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioAccordion', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/accordion');
  });

  test('renders ontario-accordion custom element', async ({ page }) => {
    await expect(page.locator('ontario-accordion').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Accordion');
  });

  test('at least one ontario-accordion element is present on the page', async ({ page }) => {
    const accordions = page.locator('ontario-accordion');
    await expect(accordions).toHaveCount(await accordions.count());
    expect(await accordions.count()).toBeGreaterThan(0);
  });

  test('ontario-accordion element has expected tag in the DOM', async ({ page }) => {
    const accordion = page.locator('ontario-accordion').first();
    await expect(accordion).toBeVisible();
    const tagName = await accordion.evaluate((el) => el.tagName.toLowerCase());
    expect(tagName).toBe('ontario-accordion');
  });

  test('page loads without JavaScript errors related to ontario-accordion', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    await page.goto('/ontario-lab/#/ontario/accordion');
    await page.locator('ontario-accordion').first().waitFor({ state: 'visible' });
    const accordionErrors = errors.filter((e) => e.toLowerCase().includes('ontario-accordion'));
    expect(accordionErrors).toHaveLength(0);
  });
});
