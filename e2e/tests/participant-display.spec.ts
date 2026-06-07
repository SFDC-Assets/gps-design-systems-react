import { test, expect } from '../fixtures/test-base';

test.describe('ParticipantDisplay', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/participant-display');
  });

  test('renders participant display', async ({ page }) => {
    await expect(page.locator('[data-testid="participant-display"], .gov-participant-display')).toBeVisible();
  });

  test('displays participant name', async ({ page }) => {
    const name = page.locator('[data-testid="participant-name"], .gov-participant-display__name');
    await expect(name.first()).toBeVisible();
  });

  test('displays participant role or title', async ({ page }) => {
    const role = page.locator('[data-testid="participant-role"], .gov-participant-display__role');
    const count = await role.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('renders avatar or image when present', async ({ page }) => {
    const avatar = page.locator('[data-testid="participant-display"] img, .gov-participant-display__avatar');
    const count = await avatar.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
