import { test, expect } from '../fixtures/test-base';

test.describe('EventCalendar', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/event-calendar');
  });

  // -- Rendering ---------------------------------------------------------------

  test('month heading is visible', async ({ page }) => {
    await expect(page.getByRole('heading')).toBeVisible();
  });

  test('calendar grid renders', async ({ page }) => {
    const grid = page.locator('table, [role="grid"], .calendar-grid');
    await expect(grid.first()).toBeVisible();
  });

  test('events render in calendar', async ({ page }) => {
    const events = page.locator('[data-event], .event, .calendar-event');
    const count = await events.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  // -- Interaction (event click) -----------------------------------------------

  test('clicking event fires onEventClick', async ({ page }) => {
    const event = page.locator('[data-event], .event, .calendar-event').first();
    await event.click();
    await expect(page.locator('[data-testid="result"]')).not.toHaveText('');
  });

  // -- Navigation --------------------------------------------------------------

  test('navigate to next month', async ({ page }) => {
    const heading = await page.getByRole('heading').textContent();
    const nextBtn = page.getByRole('button', { name: /next/i });
    await nextBtn.click();
    await expect(page.getByRole('heading')).not.toHaveText(heading ?? '');
  });

  test('navigate to previous month', async ({ page }) => {
    const heading = await page.getByRole('heading').textContent();
    const prevBtn = page.getByRole('button', { name: /prev/i });
    await prevBtn.click();
    await expect(page.getByRole('heading')).not.toHaveText(heading ?? '');
  });

  // -- ARIA --------------------------------------------------------------------

  test('navigation buttons have accessible labels', async ({ page, checkA11y }) => {
    const nextBtn = page.getByRole('button', { name: /next/i });
    await expect(nextBtn).toBeVisible();
    const prevBtn = page.getByRole('button', { name: /prev/i });
    await expect(prevBtn).toBeVisible();
    await checkA11y();
  });

  // -- Keyboard ----------------------------------------------------------------

  test('event is keyboard accessible', async ({ page }) => {
    const event = page.locator('[data-event], .event, .calendar-event').first();
    await event.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-testid="result"]')).not.toHaveText('');
  });
});
