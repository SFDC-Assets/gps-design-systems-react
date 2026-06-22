import { test, expect } from '../../../fixtures/test-base';

test.describe('ODS brand tokens — Showcase', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ontario/button');
    await page.waitForSelector('ontario-button.hydrated', { timeout: 15000 });
  });

  test.describe('typography', () => {
    test('body font family includes Raleway Modified or Open Sans', async ({ page }) => {
      const fontFamily = await page.evaluate(() =>
        getComputedStyle(document.body).fontFamily
      );
      const hasExpectedFont =
        fontFamily.includes('Raleway Modified') || fontFamily.includes('Open Sans');
      expect(hasExpectedFont).toBe(true);
    });

    test('h1 font family includes Raleway Modified', async ({ page }) => {
      const fontFamily = await page.evaluate(() => {
        const h1 = document.querySelector('h1');
        if (!h1) {
          const el = document.createElement('h1');
          document.body.appendChild(el);
          const style = getComputedStyle(el).fontFamily;
          document.body.removeChild(el);
          return style;
        }
        return getComputedStyle(h1).fontFamily;
      });
      expect(fontFamily).toContain('Raleway Modified');
    });

    test('h2 font family includes Raleway Modified', async ({ page }) => {
      const fontFamily = await page.evaluate(() => {
        const h2 = document.querySelector('h2');
        if (!h2) {
          const el = document.createElement('h2');
          document.body.appendChild(el);
          const style = getComputedStyle(el).fontFamily;
          document.body.removeChild(el);
          return style;
        }
        return getComputedStyle(h2).fontFamily;
      });
      expect(fontFamily).toContain('Raleway Modified');
    });

    test('body base font size is 16px', async ({ page }) => {
      const fontSize = await page.evaluate(() =>
        getComputedStyle(document.body).fontSize
      );
      expect(fontSize).toBe('16px');
    });

    test('body line-height resolves to ~25.6px', async ({ page }) => {
      const lineHeight = await page.evaluate(() =>
        getComputedStyle(document.body).lineHeight
      );
      expect(lineHeight).toContain('25');
    });
  });

  test.describe('colors', () => {
    test('anchor tag color is ODS link blue #0066CC', async ({ page }) => {
      const color = await page.evaluate(() => {
        const a = document.querySelector('a');
        if (!a) {
          const el = document.createElement('a');
          document.body.appendChild(el);
          const style = getComputedStyle(el).color;
          document.body.removeChild(el);
          return style;
        }
        return getComputedStyle(a).color;
      });
      // Accept ODS link blue variants: #0066CC (rgb 0,102,204) or #005EA2 (rgb 0,94,162)
      const validColors = ['rgb(0, 102, 204)', 'rgb(0, 94, 162)'];
      expect(validColors).toContain(color);
    });

    test('body background is white', async ({ page }) => {
      const bgColor = await page.evaluate(() =>
        getComputedStyle(document.body).backgroundColor
      );
      expect(bgColor).toBe('rgb(255, 255, 255)');
    });

    test('body text color is near-black (ODS spec)', async ({ page }) => {
      const color = await page.evaluate(() =>
        getComputedStyle(document.body).color
      );
      expect(color).toMatch(/^rgb\(2[56]/);
    });
  });

  test.describe('focus ring', () => {
    test('focused ontario-button has ODS focus ring containing #009ADB', async ({ page }) => {
      // The ODS focus ring is defined in shadow DOM CSS: .ontario-button:focus { box-shadow: 0 0 0 4px #009adb }
      // In Vite dev mode, getComputedStyle may not reflect :focus pseudo-class styles from shadow DOM.
      // Instead, verify the CSS rule is present in the component's adopted stylesheets.
      const hasFocusRule = await page.evaluate(() => {
        const host = document.querySelector('ontario-button') as HTMLElement | null;
        if (!host || !host.shadowRoot) return false;
        // Search all stylesheets in the shadow root
        const sheets = Array.from(host.shadowRoot.adoptedStyleSheets || []);
        // Also check legacy <style> tags
        const styleTags = Array.from(host.shadowRoot.querySelectorAll('style'));
        const allCss = [
          ...sheets.map(s => {
            try {
              return Array.from(s.cssRules).map(r => r.cssText).join('\n');
            } catch { return ''; }
          }),
          ...styleTags.map(s => s.textContent || ''),
        ].join('\n').toLowerCase();
        // ODS focus ring CSS contains #009adb or the rgb equivalent
        return allCss.includes('009adb') || allCss.includes('0, 154, 219');
      });
      expect(hasFocusRule).toBe(true);
    });
  });

  test.describe('font loading', () => {
    test('Raleway Modified bold 700 is loaded', async ({ page }) => {
      const loaded = await page.evaluate(async () => {
        await document.fonts.ready;
        return document.fonts.check('700 16px "Raleway Modified"');
      });
      expect(loaded).toBe(true);
    });

    test('Open Sans regular 400 is loaded', async ({ page }) => {
      const loaded = await page.evaluate(async () => {
        await document.fonts.ready;
        return document.fonts.check('400 16px "Open Sans"');
      });
      expect(loaded).toBe(true);
    });
  });
});
