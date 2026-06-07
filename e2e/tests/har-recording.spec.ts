// HAR recording spec
//
// Records HAR network traces for all 132 component pages against the local
// component-lab dev server (http://127.0.0.1:4173).
//
// Usage:
//   RECORD_HAR=1 npx playwright test har-recording --project=chromium
//
// HAR files are written to e2e/har/<slug>.har for offline analysis.
// The local server fully exercises component behavior and captures all
// React/USWDS network activity.  LWS compliance is verified separately
// via the unit test suite.

import { test, expect } from '../fixtures/test-base';

const RECORD = !!process.env.RECORD_HAR;
const BASE_URL = process.env.HAR_BASE_URL || 'http://127.0.0.1:4173';

const PAGES: string[] = [
  // USWDS components
  '/uswds/accordion',
  '/uswds/alert',
  '/uswds/banner',
  '/uswds/breadcrumb',
  '/uswds/button',
  '/uswds/button-group',
  '/uswds/card',
  '/uswds/character-count',
  '/uswds/checkbox',
  '/uswds/collection',
  '/uswds/combobox',
  '/uswds/datepicker',
  '/uswds/daterangepicker',
  '/uswds/error-summary',
  '/uswds/file-input',
  '/uswds/footer',
  '/uswds/header',
  '/uswds/hero',
  '/uswds/icon',
  '/uswds/icon-list',
  '/uswds/identifier',
  '/uswds/in-page-nav',
  '/uswds/input',
  '/uswds/input-mask',
  '/uswds/input-prefix-suffix',
  '/uswds/media-block',
  '/uswds/memorable-date',
  '/uswds/modal',
  '/uswds/nav',
  '/uswds/pagination',
  '/uswds/password-toggle',
  '/uswds/process-list',
  '/uswds/prose-block',
  '/uswds/radio',
  '/uswds/range-input',
  '/uswds/search',
  '/uswds/section',
  '/uswds/select',
  '/uswds/side-panel',
  '/uswds/sidenav',
  '/uswds/site-alert',
  '/uswds/skip-nav',
  '/uswds/step-indicator',
  '/uswds/summary-box',
  '/uswds/table',
  '/uswds/tag',
  '/uswds/textarea',
  '/uswds/timepicker',
  '/uswds/tooltip',
  // Gov components
  '/gov/accessibility-control-panel',
  '/gov/application-status-timeline',
  '/gov/article-layout',
  '/gov/avatar',
  '/gov/back-link',
  '/gov/bar-chart',
  '/gov/callout',
  '/gov/card-carousel',
  '/gov/case-card',
  '/gov/compound-search',
  '/gov/confirmation-panel',
  '/gov/contact-timeline',
  '/gov/content-block',
  '/gov/cookie-banner',
  '/gov/critical-alert',
  '/gov/date-modified',
  '/gov/direction-links',
  '/gov/dot-badge',
  '/gov/download',
  '/gov/drawer',
  '/gov/eligibility-filter',
  '/gov/event-calendar',
  '/gov/exit-this-page',
  '/gov/expandable-alert',
  '/gov/external-link-modal',
  '/gov/figure',
  '/gov/filters-panel',
  '/gov/follow',
  '/gov/form-navigation',
  '/gov/gov-banner',
  '/gov/gov-sso-button',
  '/gov/hero-search',
  '/gov/highlight',
  '/gov/hint-expander',
  '/gov/input-mask',
  '/gov/intake-flyout',
  '/gov/interactive-map',
  '/gov/legal-regulation-display',
  '/gov/line-chart',
  '/gov/login-link',
  '/gov/maintenance-banner',
  '/gov/masthead',
  '/gov/multi-channel-contact',
  '/gov/notification-banner',
  '/gov/number-input',
  '/gov/on-this-page',
  '/gov/page-feedback',
  '/gov/participant-display',
  '/gov/password-input',
  '/gov/persona-selector',
  '/gov/phase-banner',
  '/gov/phone-number',
  '/gov/pie-chart',
  '/gov/popover',
  '/gov/prefill-notice',
  '/gov/privacy-agreement',
  '/gov/progress-circle',
  '/gov/quote',
  '/gov/responsive-media',
  '/gov/results-bar',
  '/gov/save-in-progress',
  '/gov/segmented-control',
  '/gov/service-finder-wizard',
  '/gov/service-list-item',
  '/gov/signature-capture',
  '/gov/social-share',
  '/gov/spinner',
  '/gov/stat-tile',
  '/gov/statement-of-truth',
  '/gov/status-badge',
  '/gov/step-progress-bar',
  '/gov/subdomain-language-selector',
  '/gov/summary-list',
  '/gov/support-list',
  '/gov/task-list',
  '/gov/tile',
  '/gov/toast',
  '/gov/toggle-switch',
  '/gov/trending-services',
  '/gov/utility-list',
  '/gov/video-embed',
  '/gov/virtual-queue-entry',
  '/gov/youtube-embed',
];

test.describe('HAR recording', () => {
  test.skip(!RECORD, 'Set RECORD_HAR=1 to enable HAR recording');

  for (const route of PAGES) {
    test(`HAR: ${route}`, async ({ page, context }) => {
      const slug = route.replace(/\//g, '-').replace(/^-/, '');
      const harPath = `e2e/har/${slug}.har`;

      await context.routeFromHAR(harPath, {
        notFound: 'fallback',
        update: true,
      });

      const consoleErrors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });

      const response = await page.goto(`${BASE_URL}${route}`, {
        waitUntil: 'domcontentloaded',
        timeout: 15_000,
      });

      await page.waitForSelector('main#main-content', { timeout: 10_000 });

      // Allow deferred network activity (lazy chunks, fonts, analytics)
      await page.waitForTimeout(1_500);

      expect(response?.status() ?? 200, `HTTP error on ${route}`).toBeLessThan(400);

      if (consoleErrors.length) {
        console.warn(`[HAR] ${route} — ${consoleErrors.length} JS error(s):\n  ${consoleErrors.join('\n  ')}`);
      }
    });
  }
});
