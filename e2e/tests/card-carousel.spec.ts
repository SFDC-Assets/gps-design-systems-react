import { test, expect } from '../fixtures/test-base';

test.describe('CardCarousel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/card-carousel');
  });

  test('renders carousel container', async ({ page }) => {
    await expect(page.locator('[data-testid="card-carousel"], .gov-card-carousel')).toBeVisible();
  });

  test('renders multiple cards', async ({ page }) => {
    const cards = page.locator('[data-testid="card-carousel"] .usa-card, .gov-card-carousel__item');
    const count = await cards.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('navigation buttons are present', async ({ page }) => {
    const prevBtn = page.getByRole('button', { name: /prev|back|left/i });
    const nextBtn = page.getByRole('button', { name: /next|forward|right/i });
    const prevCount = await prevBtn.count();
    const nextCount = await nextBtn.count();
    expect(prevCount + nextCount).toBeGreaterThanOrEqual(1);
  });

  test('clicking next advances the carousel', async ({ page }) => {
    const nextBtn = page.getByRole('button', { name: /next|forward|right/i });
    const count = await nextBtn.count();
    if (count > 0) {
      await nextBtn.click();
      await expect(page.locator('[data-testid="result"]')).toContainText(/slide|index|1/);
    }
  });

  test('clicking previous goes back', async ({ page }) => {
    const nextBtn = page.getByRole('button', { name: /next|forward|right/i });
    const prevBtn = page.getByRole('button', { name: /prev|back|left/i });
    const nextCount = await nextBtn.count();
    const prevCount = await prevBtn.count();
    if (nextCount > 0 && prevCount > 0) {
      await nextBtn.click();
      await prevBtn.click();
      await expect(page.locator('[data-testid="result"]')).toContainText(/slide|index|0/);
    }
  });

  test('carousel has aria-roledescription or label', async ({ page }) => {
    const carousel = page.locator('[data-testid="card-carousel"], .gov-card-carousel');
    const label = await carousel.getAttribute('aria-label') ??
      await carousel.getAttribute('aria-roledescription');
    expect(label).toBeTruthy();
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
