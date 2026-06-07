// Global setup for HAR recording against the live Salesforce org.
// Runs in the main Playwright process (not a worker) — sf CLI is available here.
// Generates a frontdoor OTP, navigates the browser to establish a session,
// then saves storageState to e2e/har/sf-session.json for test reuse.

import { chromium } from '@playwright/test';
import { execFileSync } from 'child_process';
import { mkdirSync } from 'fs';

const ORG_ALIAS = process.env.SF_ORG_ALIAS || 'BUILD';
const SF_SITE_PATH = process.env.SF_SITE_PATH || '/prontoappvforcesite';

export default async function globalSetup() {
  if (!process.env.RECORD_HAR) return;

  mkdirSync('e2e/har', { recursive: true });

  // Get instance URL
  const displayRaw = execFileSync(
    'sf',
    ['org', 'display', '--target-org', ORG_ALIAS, '--json'],
    { encoding: 'utf-8', stdio: ['ignore', 'pipe', 'ignore'] }
  );
  const display = JSON.parse(displayRaw.slice(displayRaw.indexOf('{')));
  const instanceUrl: string = display.result.instanceUrl.replace(/\/+$/, '');

  // Generate frontdoor OTP pointing at the site root
  const openRaw = execFileSync(
    'sf',
    ['org', 'open', '--target-org', ORG_ALIAS, '--path', SF_SITE_PATH, '--url-only', '--json'],
    { encoding: 'utf-8', stdio: ['ignore', 'pipe', 'ignore'] }
  );
  const openResult = JSON.parse(openRaw.slice(openRaw.indexOf('{')));
  const frontdoor: string = openResult.result.url;

  // Visit frontdoor to establish authenticated session cookies
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(frontdoor, { waitUntil: 'load', timeout: 60_000 });

  // Save session state (cookies + localStorage) for test workers to reuse
  await context.storageState({ path: 'e2e/har/sf-session.json' });

  // Write instance URL so tests don't need to call sf again
  const { writeFileSync } = await import('fs');
  writeFileSync(
    'e2e/har/sf-config.json',
    JSON.stringify({ instanceUrl, sitePath: SF_SITE_PATH }, null, 2)
  );

  await browser.close();

  console.log(`[global-setup] Authenticated against ${instanceUrl}`);
  console.log(`[global-setup] Session saved to e2e/har/sf-session.json`);
}
