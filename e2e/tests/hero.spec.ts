import { test, expect } from '../fixtures/test-base';

test.describe('Hero', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/hero');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders hero section', async ({ page }) => {
    await expect(page.locator('.usa-hero')).toBeVisible();
  });

  test('displays hero heading', async ({ page }) => {
    await expect(page.locator('.usa-hero__heading, .usa-hero h1, .usa-hero h2')).toBeVisible();
  });

  test('displays callout text', async ({ page }) => {
    await expect(page.locator('.usa-hero__callout')).toBeVisible();
  });

  // -- Structure ---------------------------------------------------------------

  test('hero has grid container', async ({ page }) => {
    await expect(page.locator('.usa-hero .grid-container, .usa-hero .usa-grid')).toBeAttached();
  });

  // -- Accessibility -----------------------------------------------------------

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });
});
