import { test, expect } from '../fixtures/test-base';

test.describe('MediaBlock', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/media-block');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders media block container', async ({ page }) => {
    await expect(page.locator('.usa-media-block')).toBeVisible();
  });

  test('renders media element (image area)', async ({ page }) => {
    await expect(page.locator('.usa-media-block__img')).toBeVisible();
  });

  test('renders body content', async ({ page }) => {
    await expect(page.locator('.usa-media-block__body')).toBeVisible();
  });

  // -- Structure ---------------------------------------------------------------

  test('image area contains img or svg', async ({ page }) => {
    const media = page.locator('.usa-media-block__img img, .usa-media-block__img svg');
    const count = await media.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  // -- Accessibility -----------------------------------------------------------

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
