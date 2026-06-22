import { test, expect } from '../../../../fixtures/test-base';

test.describe('Ontario asset path resolution', () => {
  test('Raleway font is served (localhost: from ontario-assets, live: from Salesforce CDN)', async ({ page }) => {
    await page.goto('/ontario/button');
    await page.waitForSelector('ontario-button.hydrated', { timeout: 15000 });

    const loaded = await page.evaluate(() => document.fonts.check('16px Raleway'));
    expect(loaded).toBe(true);
  });

  test('No failed font requests in network', async ({ page }) => {
    const failedFonts: string[] = [];
    page.on('response', r => {
      if (r.url().includes('Raleway') && !r.ok()) failedFonts.push(r.url());
    });

    await page.goto('/ontario/button');
    await page.waitForSelector('ontario-button.hydrated', { timeout: 15000 });

    expect(failedFonts).toHaveLength(0);
  });

  test('Ontario SVG icons resolve (no 404s for SVG requests)', async ({ page }) => {
    const failedSvgs: string[] = [];
    page.on('response', r => {
      if (r.url().endsWith('.svg') && r.status() === 404) failedSvgs.push(r.url());
    });

    await page.goto('/ontario/header');
    await page.waitForSelector('ontario-header.hydrated', { timeout: 15000 });

    expect(failedSvgs).toHaveLength(0);
  });

  test('On live org: asset URLs contain Salesforce static resource path', async ({ page }) => {
    const baseURL = test.info().project.use.baseURL ?? '';
    const isLive = !baseURL.includes('127.0.0.1') && !baseURL.includes('localhost');
    test.skip(!isLive, 'Only meaningful on a deployed Experience Cloud org');

    const fontUrls: string[] = [];
    page.on('request', r => {
      const url = r.url();
      if (url.includes('Raleway') || url.includes('raleway') || url.match(/\.(woff2?|ttf|otf)/i)) {
        fontUrls.push(url);
      }
    });

    await page.goto('/ontario/button');
    await page.waitForSelector('ontario-button.hydrated', { timeout: 15000 });

    const hasSalesforceUrl = fontUrls.some(url => /resource\/|sfdcstatic|staticresource|lwr-gen/i.test(url));
    expect(hasSalesforceUrl).toBe(true);
  });
});
