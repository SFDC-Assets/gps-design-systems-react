import { defineConfig, devices } from '@playwright/test';

const liveUrl = process.env.ONTARIO_LIVE_URL;

export default defineConfig({
  testDir: './e2e/tests/showcase',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://127.0.0.1:4174',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] }, testIgnore: ['**/ontario/**'] },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] }, testIgnore: ['**/ontario/**'] },

    // Ontario showcase specs against the local Vite dev server.
    // Uses checkA11y (color-contrast disabled) because Vite dev mode does
    // not compute real CSS contrast values.
    {
      name: 'ontario-showcase-chromium',
      use: { ...devices['Desktop Chrome'], baseURL: 'http://127.0.0.1:4174' },
      testMatch: ['**/showcase/ontario/**/*.spec.ts'],
    },
    {
      name: 'ontario-showcase-firefox',
      use: { ...devices['Desktop Firefox'], baseURL: 'http://127.0.0.1:4174' },
      testMatch: ['**/showcase/ontario/**/*.spec.ts'],
    },

    // Ontario live specs against the deployed Experience Cloud UIBundle.
    // Uses checkA11yFull (color-contrast enabled) because the org serves
    // fully-computed CSS from the built bundle.
    // Skipped when ONTARIO_LIVE_URL is unset.
    ...(liveUrl
      ? [
          {
            name: 'ontario-live-chromium',
            use: { ...devices['Desktop Chrome'], baseURL: liveUrl },
            testMatch: ['**/showcase/ontario/**/*.spec.ts'],
          },
        ]
      : []),
  ],
  webServer: {
    command: 'SF_UIBUNDLE_PORT=4174 npx vite --host 127.0.0.1',
    cwd: 'showcase/main/default/uiBundles/sfGpsDsUsGovShowcase',
    url: 'http://127.0.0.1:4174',
    reuseExistingServer: !process.env.CI,
    stdout: 'ignore',
    stderr: 'pipe',
    timeout: 60_000,
  },
});
