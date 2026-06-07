import { test, expect } from '../fixtures/test-base';

test.describe('Popover', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/gov/popover');
  });

  test('renders trigger element', async ({ page }) => {
    await expect(page.getByRole('button', { name: /info|more|help|popover/i })).toBeVisible();
  });

  test('popover is hidden by default', async ({ page }) => {
    const popover = page.locator('[role="tooltip"], [data-testid="popover-content"], .gov-popover__content');
    const count = await popover.count();
    if (count > 0) {
      await expect(popover.first()).not.toBeVisible();
    }
  });

  test('clicking trigger shows popover', async ({ page }) => {
    const trigger = page.getByRole('button', { name: /info|more|help|popover/i });
    await trigger.click();
    const popover = page.locator('[role="tooltip"], [data-testid="popover-content"], .gov-popover__content');
    await expect(popover.first()).toBeVisible();
  });

  test('popover displays content text', async ({ page }) => {
    const trigger = page.getByRole('button', { name: /info|more|help|popover/i });
    await trigger.click();
    const popover = page.locator('[role="tooltip"], [data-testid="popover-content"], .gov-popover__content');
    const text = await popover.first().textContent();
    expect(text?.trim()).toBeTruthy();
  });

  test('clicking outside closes popover', async ({ page }) => {
    const trigger = page.getByRole('button', { name: /info|more|help|popover/i });
    await trigger.click();
    const popover = page.locator('[role="tooltip"], [data-testid="popover-content"], .gov-popover__content');
    await expect(popover.first()).toBeVisible();
    await page.locator('body').click({ position: { x: 5, y: 5 } });
    await expect(popover.first()).not.toBeVisible();
  });

  test('Escape closes popover', async ({ page }) => {
    const trigger = page.getByRole('button', { name: /info|more|help|popover/i });
    await trigger.click();
    const popover = page.locator('[role="tooltip"], [data-testid="popover-content"], .gov-popover__content');
    await expect(popover.first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(popover.first()).not.toBeVisible();
  });

  test('trigger has aria-expanded state', async ({ page }) => {
    const trigger = page.getByRole('button', { name: /info|more|help|popover/i });
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    const trigger = page.getByRole('button', { name: /info|more|help|popover/i });
    await trigger.click();
    await checkA11y();
  });
});
