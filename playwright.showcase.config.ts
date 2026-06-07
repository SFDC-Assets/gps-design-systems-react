import { defineConfig, devices } from '@playwright/test';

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
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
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
