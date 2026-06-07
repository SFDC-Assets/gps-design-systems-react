import { test, expect } from '../fixtures/test-base';

test.describe('Accordion', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/accordion');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders accordion with multiple items', async ({ page }) => {
    const buttons = page.locator('.usa-accordion__button');
    await expect(buttons.first()).toBeVisible();
    const count = await buttons.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('@uswds accordion wrapper has usa-accordion class', async ({ page }) => {
    await expect(page.locator('.usa-accordion').first()).toBeAttached();
  });

  test('@uswds accordion content panels are present', async ({ page }) => {
    const panels = page.locator('.usa-accordion__content');
    await expect(panels.first()).toBeAttached();
  });

  // -- Expand / collapse -------------------------------------------------------

  test('first panel is collapsed by default', async ({ page }) => {
    const firstBtn = page.locator('.usa-accordion__button').first();
    await expect(firstBtn).toHaveAttribute('aria-expanded', 'false');
  });

  test('clicking a button expands its panel', async ({ page, checkA11y }) => {
    const firstBtn = page.locator('.usa-accordion__button').first();
    await firstBtn.click();
    await expect(firstBtn).toHaveAttribute('aria-expanded', 'true');
    const controlsId = await firstBtn.getAttribute('aria-controls');
    await expect(page.locator(`#${controlsId}`)).toBeVisible();
    await checkA11y();
  });

  test('clicking an expanded button collapses its panel', async ({ page }) => {
    const firstBtn = page.locator('.usa-accordion__button').first();
    await firstBtn.click();
    await expect(firstBtn).toHaveAttribute('aria-expanded', 'true');
    await firstBtn.click();
    await expect(firstBtn).toHaveAttribute('aria-expanded', 'false');
  });

  test('only one panel is open at a time (single-select mode)', async ({ page }) => {
    const buttons = page.locator('.usa-accordion__button');
    await buttons.nth(0).click();
    await expect(buttons.nth(0)).toHaveAttribute('aria-expanded', 'true');
    await buttons.nth(1).click();
    await expect(buttons.nth(1)).toHaveAttribute('aria-expanded', 'true');
    await expect(buttons.nth(0)).toHaveAttribute('aria-expanded', 'false');
  });

  // -- ARIA --------------------------------------------------------------------

  test('@uswds buttons have aria-controls pointing to content', async ({ page }) => {
    const firstBtn = page.locator('.usa-accordion__button').first();
    const controlsId = await firstBtn.getAttribute('aria-controls');
    expect(controlsId).toBeTruthy();
    await expect(page.locator(`#${controlsId}`)).toBeAttached();
  });

  test('@uswds buttons have aria-expanded attribute', async ({ page }) => {
    const buttons = page.locator('.usa-accordion__button');
    const count = await buttons.count();
    for (let i = 0; i < count; i++) {
      await expect(buttons.nth(i)).toHaveAttribute('aria-expanded');
    }
  });

  // -- Keyboard ----------------------------------------------------------------

  test('Enter key toggles accordion panel', async ({ page }) => {
    const firstBtn = page.locator('.usa-accordion__button').first();
    await firstBtn.focus();
    await page.keyboard.press('Enter');
    await expect(firstBtn).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Enter');
    await expect(firstBtn).toHaveAttribute('aria-expanded', 'false');
  });

  test('Space key toggles accordion panel', async ({ page }) => {
    const firstBtn = page.locator('.usa-accordion__button').first();
    await firstBtn.focus();
    await page.keyboard.press('Space');
    await expect(firstBtn).toHaveAttribute('aria-expanded', 'true');
  });

  // -- Bordered variant --------------------------------------------------------

  test('@uswds bordered variant has usa-accordion--bordered class', async ({ page }) => {
    const bordered = page.locator('.usa-accordion--bordered');
    await expect(bordered).toBeAttached();
  });
});
