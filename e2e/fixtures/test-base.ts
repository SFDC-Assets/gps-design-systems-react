import { test as base } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

interface CheckA11yOptions {
  disableRules?: string[];
}

export const test = base.extend<{
  checkA11y: (opts?: CheckA11yOptions) => Promise<void>;
  checkA11yFull: (opts?: CheckA11yOptions) => Promise<void>;
}>({
  page: async ({ page }, use) => {
    const errors: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        // Filter 404s for assets not present in the fixture environment
        // (fonts, sprite SVGs) — these are expected in the test harness.
        if (
          msg.text().includes('404') ||
          msg.text().includes('Failed to load resource')
        ) return;
        // Firefox rejects WOFF2 fonts from local dev servers via its font sanitizer.
        // This is a Firefox-specific security restriction, not an app error.
        if (msg.text().includes('downloadable font: rejected by sanitizer')) return;
        errors.push(msg.text());
      }
    });

    await use(page);

    if (errors.length > 0) {
      throw new Error(
        `${errors.length} console error(s) during test:\n${errors.map((e) => `  • ${e}`).join('\n')}`
      );
    }
  },

  checkA11y: async ({ page }, use) => {
    await use(async (opts?: CheckA11yOptions) => {
      // Wait for the page h1, which guarantees React's lazy chunk has loaded
      // and the route component has rendered its content. This is important
      // for React.lazy routes where main#main-content appears before the
      // page component's children are hydrated.
      await page.waitForSelector('main#main-content h1', { timeout: 8000 }).catch(() => {
        // Fallback for pages that legitimately have no h1.
        return page.waitForSelector('main#main-content', { timeout: 2000 }).catch(() => {});
      });

      const disableRules = ['color-contrast', ...(opts?.disableRules ?? [])];

      const results = await new AxeBuilder({ page })
        // Exclude color-contrast: USWDS guarantees it but the Vite dev
        // fixture renders without real computed styles so checks produce
        // false positives.
        .disableRules(disableRules)
        // Exclude Playwright's own error overlay from the scan.
        .exclude('.playwright-error-overlay, pw-error-overlay')
        .analyze();

      const violations = results.violations;
      if (violations.length > 0) {
        const summary = violations
          .map((v) =>
            `[${v.impact}] ${v.id}: ${v.description}\n` +
            v.nodes.slice(0, 2).map((n) => `  • ${n.html}`).join('\n')
          )
          .join('\n\n');
        throw new Error(`${violations.length} axe violation(s):\n\n${summary}`);
      }
    });
  },

  checkA11yFull: async ({ page }, use) => {
    await use(async (opts?: CheckA11yOptions) => {
      await page.waitForSelector('main#main-content h1', { timeout: 8000 }).catch(() => {
        return page.waitForSelector('main#main-content', { timeout: 2000 }).catch(() => {});
      });

      const disableRules = opts?.disableRules ?? [];

      const results = await new AxeBuilder({ page })
        .disableRules(disableRules)
        .exclude('.playwright-error-overlay, pw-error-overlay')
        // Scope to main content — excludes the showcase shell nav which
        // has no ODS obligation.
        .include('main#main-content')
        .analyze();

      const violations = results.violations;
      if (violations.length > 0) {
        const summary = violations
          .map((v) =>
            `[${v.impact}] ${v.id}: ${v.description}\n` +
            v.nodes.slice(0, 2).map((n) => `  • ${n.html}`).join('\n')
          )
          .join('\n\n');
        throw new Error(`${violations.length} axe violation(s):\n\n${summary}`);
      }
    });
  },
});

export { expect } from '@playwright/test';
