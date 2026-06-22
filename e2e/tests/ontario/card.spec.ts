import { test, expect } from '../../fixtures/test-base';

test.describe('OntarioCard', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario-lab/#/ontario/card');
  });

  test('renders ontario-card custom element', async ({ page }) => {
    await expect(page.locator('ontario-card').first()).toBeVisible();
  });

  test('page has h1 with component name', async ({ page }) => {
    await expect(page.locator('h1')).toHaveText('Card');
  });

  test('at least one ontario-card is present on the page', async ({ page }) => {
    const cards = page.locator('ontario-card');
    await expect(cards).toHaveCount(await cards.count());
    expect(await cards.count()).toBeGreaterThan(0);
  });

  test('ontario-card href attribute is sanitized or present', async ({ page }) => {
    const card = page.locator('ontario-card').first();
    await expect(card).toBeVisible();
    const href = await card.getAttribute('href');
    if (href !== null) {
      expect(href).not.toContain('javascript:');
    }
  });

  test('page loads without console errors related to ontario-card', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    await page.goto('/ontario-lab/#/ontario/card');
    await page.locator('ontario-card').first().waitFor({ state: 'visible' });
    const cardErrors = errors.filter(e => e.toLowerCase().includes('ontario-card'));
    expect(cardErrors).toHaveLength(0);
  });
});
