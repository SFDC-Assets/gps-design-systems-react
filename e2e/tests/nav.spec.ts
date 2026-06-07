import { test, expect } from '../fixtures/test-base';

test.describe('Nav', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/nav');
  });

  // -- Rendering ---------------------------------------------------------------

  test('@uswds nav element has role "navigation"', async ({ page }) => {
    const navs = page.getByRole('navigation');
    await expect(navs.first()).toBeVisible();
  });

  test('@uswds flat nav renders all items as links', async ({ page }) => {
    const flatNav = page.getByRole('navigation', { name: 'Flat navigation' });
    const links = flatNav.getByRole('link');
    await expect(links).toHaveCount(3);
  });

  test('@uswds flat nav current item has aria-current="page"', async ({ page }) => {
    const flatNav = page.getByRole('navigation', { name: 'Flat navigation' });
    const currentLink = flatNav.locator('[aria-current="page"]');
    await expect(currentLink).toHaveText('Home');
  });

  test('@uswds nav links have usa-nav__link class', async ({ page }) => {
    const flatNav = page.getByRole('navigation', { name: 'Flat navigation' });
    const links = flatNav.locator('.usa-nav__link');
    await expect(links.first()).toBeVisible();
  });

  // -- Submenu -----------------------------------------------------------------

  test('submenu trigger has aria-expanded="false" initially', async ({ page }) => {
    const submenuNav = page.getByRole('navigation', { name: 'Primary navigation' });
    const trigger = submenuNav.getByRole('button', { name: 'Services' });
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  test('clicking submenu trigger expands it', async ({ page }) => {
    const submenuNav = page.getByRole('navigation', { name: 'Primary navigation' });
    const trigger = submenuNav.getByRole('button', { name: 'Services' });
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  });

  test('submenu is visible after trigger click', async ({ page }) => {
    const submenuNav = page.getByRole('navigation', { name: 'Primary navigation' });
    await submenuNav.getByRole('button', { name: 'Services' }).click();
    const submenu = submenuNav.locator('.usa-nav__submenu');
    await expect(submenu).toBeVisible();
  });

  test('submenu items are rendered as links', async ({ page }) => {
    const submenuNav = page.getByRole('navigation', { name: 'Primary navigation' });
    await submenuNav.getByRole('button', { name: 'Services' }).click();
    const submenu = submenuNav.locator('.usa-nav__submenu');
    const links = submenu.getByRole('link');
    await expect(links).toHaveCount(3);
  });

  test('clicking trigger again collapses the submenu', async ({ page }) => {
    const submenuNav = page.getByRole('navigation', { name: 'Primary navigation' });
    const trigger = submenuNav.getByRole('button', { name: 'Services' });
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  // -- Keyboard ----------------------------------------------------------------

  test('Escape closes an open submenu', async ({ page }) => {
    const submenuNav = page.getByRole('navigation', { name: 'Primary navigation' });
    const trigger = submenuNav.getByRole('button', { name: 'Services' });
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  // -- ARIA --------------------------------------------------------------------

  test('@uswds nav has a descriptive aria-label', async ({ page, checkA11y }) => {
    const nav = page.getByRole('navigation', { name: 'Primary navigation' });
    await expect(nav).toHaveAttribute('aria-label', 'Primary navigation');
    await checkA11y();
  });

  test('submenu trigger aria-controls references the submenu id', async ({ page }) => {
    const submenuNav = page.getByRole('navigation', { name: 'Primary navigation' });
    const trigger = submenuNav.getByRole('button', { name: 'Services' });
    const controlsId = await trigger.getAttribute('aria-controls');
    expect(controlsId).toBeTruthy();
    const submenuEl = page.locator(`#${controlsId}`);
    await expect(submenuEl).toBeAttached();
  });

  // -- Mobile toggle -----------------------------------------------------------

  test('isOpen prop adds is-visible class', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: 'Primary navigation' });
    await expect(nav).not.toHaveClass(/is-visible/);
    await page.getByRole('button', { name: 'Toggle mobile nav' }).click();
    await expect(nav).toHaveClass(/is-visible/);
  });
});
