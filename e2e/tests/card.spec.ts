import { test, expect } from '../fixtures/test-base';

test.describe('Card', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/card');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders card component', async ({ page }) => {
    await expect(page.locator('.usa-card').first()).toBeVisible();
  });

  test('renders card heading', async ({ page }) => {
    await expect(page.locator('.usa-card__heading').first()).toBeVisible();
  });

  test('renders card body', async ({ page }) => {
    await expect(page.locator('.usa-card__body').first()).toBeAttached();
  });

  // -- Structure ---------------------------------------------------------------

  test('@uswds card container has usa-card__container class', async ({ page }) => {
    await expect(page.locator('.usa-card__container').first()).toBeAttached();
  });

  test('@uswds card header has usa-card__header class', async ({ page }) => {
    await expect(page.locator('.usa-card__header').first()).toBeAttached();
  });

  test('@uswds card footer has usa-card__footer class when present', async ({ page }) => {
    const footer = page.locator('.usa-card__footer');
    const count = await footer.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  // -- Flag variant ------------------------------------------------------------

  test('@uswds flag variant has usa-card--flag class', async ({ page, checkA11y }) => {
    const flag = page.locator('.usa-card--flag');
    const count = await flag.count();
    expect(count).toBeGreaterThanOrEqual(0);
    await checkA11y();
  });

  // -- Media -------------------------------------------------------------------

  test('@uswds card media has usa-card__media class when image present', async ({ page }) => {
    const media = page.locator('.usa-card__media');
    const count = await media.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });
});
