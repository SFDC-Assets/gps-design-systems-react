import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e/tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
      testMatch: [
        '**/banner.spec.ts',
        '**/nav.spec.ts',
        '**/modal.spec.ts',
        '**/side-panel.spec.ts',
        '**/language-selector.spec.ts',
      ],
    },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 12'] },
      testMatch: [
        '**/banner.spec.ts',
        '**/nav.spec.ts',
        '**/modal.spec.ts',
        '**/side-panel.spec.ts',
        '**/language-selector.spec.ts',
      ],
    },
    // Ontario lab — runs on port 4174, Ontario specs only
    {
      name: 'ontario-chromium',
      use: { ...devices['Desktop Chrome'], baseURL: 'http://127.0.0.1:4174' },
      testMatch: ['**/ontario/**/*.spec.ts'],
    },
    {
      name: 'ontario-firefox',
      use: { ...devices['Desktop Firefox'], baseURL: 'http://127.0.0.1:4174' },
      testMatch: ['**/ontario/**/*.spec.ts'],
    },
  ],
  webServer: [
    {
      command: 'npx vite --config apps/component-lab/vite.config.ts --port 4173 --host 127.0.0.1',
      url: 'http://127.0.0.1:4173',
      reuseExistingServer: !process.env.CI,
      stdout: 'ignore',
      stderr: 'pipe',
    },
    {
      command: 'npx vite --config apps/ontario-lab/vite.config.ts --port 4174 --host 127.0.0.1',
      url: 'http://127.0.0.1:4174',
      reuseExistingServer: !process.env.CI,
      stdout: 'ignore',
      stderr: 'pipe',
    },
  ],
});
