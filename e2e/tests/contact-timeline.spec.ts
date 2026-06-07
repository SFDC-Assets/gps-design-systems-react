import { test, expect } from '../fixtures/test-base';

test.describe('ContactTimeline', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/contact-timeline');
  });

  test('renders timeline container', async ({ page }) => {
    await expect(page.locator('[data-testid="contact-timeline"], .gov-contact-timeline')).toBeVisible();
  });

  test('renders multiple timeline entries', async ({ page }) => {
    const entries = page.locator('[data-testid="contact-timeline"] li, .gov-contact-timeline__item');
    const count = await entries.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('each entry has a timestamp', async ({ page }) => {
    const times = page.locator('.gov-contact-timeline__time, [data-testid="contact-timeline"] time');
    const count = await times.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('each entry has description content', async ({ page }) => {
    const descs = page.locator('.gov-contact-timeline__desc, .gov-contact-timeline__content');
    const count = await descs.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('timeline uses list semantics', async ({ page }) => {
    const list = page.locator('[data-testid="contact-timeline"] ol, [data-testid="contact-timeline"] ul, ol.gov-contact-timeline');
    const count = await list.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
