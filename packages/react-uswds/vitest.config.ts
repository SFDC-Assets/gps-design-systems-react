/// <reference types="vitest" />
import { defineConfig } from 'vitest/config';
import { resolve } from 'path';

export default defineConfig({
  resolve: {
    alias: {
      // @salesforce/sdk-data is a Salesforce platform package not available in
      // Node. Point it at a stub so vi.mock() can intercept it in tests.
      '@salesforce/sdk-data': resolve(__dirname, '__mocks__/fileMock.js'),
      // Resolve react-bridge from local source so tests don't require a built dist.
      '@sfgps-ds/react-bridge': resolve(__dirname, '../react-bridge/src/index.ts'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: ['src/**/__tests__/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
      thresholds: {
        branches: 80,
        functions: 80,
        lines: 80,
        statements: 80,
      },
    },
  },
});
