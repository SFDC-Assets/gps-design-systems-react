// Regression spec: verifies that all component pages in component-lab render
// without React errors. These tests caught prop-contract mismatches between
// the page harnesses and the actual component interfaces.

import { test, expect } from '../fixtures/test-base';

const PAGES = [
  '/gov/filters-panel',
  '/gov/login-link',
  '/gov/multi-channel-contact',
  '/gov/trending-services',
  '/gov/video-embed',
];

test.describe('prop-contract: component pages render without errors', () => {
  for (const route of PAGES) {
    test(route, async ({ page }) => {
      const errors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
      });
      page.on('pageerror', (err) => errors.push(err.message));

      await page.goto(route);
      await page.waitForSelector('main#main-content', { timeout: 10_000 });

      // No React component crashes or prop-shape errors
      const componentErrors = errors.filter(
        (e) => e.includes('above error occurred') || e.includes('Each child in a list')
      );
      expect(componentErrors, `${route} has component errors:\n${componentErrors.join('\n')}`).toHaveLength(0);
    });
  }
});
