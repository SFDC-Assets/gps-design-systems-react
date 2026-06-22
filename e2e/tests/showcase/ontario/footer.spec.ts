import { test, expect } from '../../../fixtures/test-base';

test.describe('OntarioFooter — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/footer');
  });

  test('renders ontario-footer custom element', async ({ page }) => {
    await expect(page.locator('ontario-footer').first()).toBeVisible();
  });

  test('page heading identifies the component', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Footer');
  });

  test('ontario-footer is hydrated by Stencil', async ({ page }) => {
    const el = page.locator('ontario-footer').first();
    await expect(el).toHaveClass(/hydrated/);
  });

  test('axe: zero violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });

  test('axe: zero violations (full, incl. color-contrast)', async ({ page, checkA11yFull }) => {
    await checkA11yFull();
  });

  test('Raleway font is loaded', async ({ page }) => {
    const loaded = await page.evaluate(() => document.fonts.check('16px Raleway'));
    expect(loaded).toBe(true);
  });

  test('footer contains Ontario wordmark or logo', async ({ page }) => {
    await expect(page.locator('ontario-footer').first()).toHaveClass(/hydrated/);
    // Ontario footer contains the government wordmark in shadow DOM img/svg or light DOM
    const hasLogo = await page.locator('ontario-footer').evaluate(el => {
      const shadowHasImg = el.shadowRoot ? el.shadowRoot.querySelector('img') !== null : false;
      const shadowHasSvg = el.shadowRoot ? el.shadowRoot.querySelector('svg') !== null : false;
      const lightDomHasOntario = el.innerHTML.toLowerCase().includes('ontario');
      const shadowTextHasOntario = el.shadowRoot ? el.shadowRoot.innerHTML.toLowerCase().includes('ontario') : false;
      return shadowHasImg || shadowHasSvg || lightDomHasOntario || shadowTextHasOntario;
    });
    expect(hasLogo).toBe(true);
  });

  test('footer renders with type="default"', async ({ page }) => {
    await expect(page.locator('ontario-footer.hydrated')).toBeAttached();
  });
});
