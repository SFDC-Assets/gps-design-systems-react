import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import salesforce from '@salesforce/vite-plugin-ui-bundle';

export default defineConfig({
  base: './',
  plugins: [react(), salesforce()],
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV ?? 'development'),
    'process.env.MOCK_LATENCY_MS': JSON.stringify(process.env.MOCK_LATENCY_MS ?? '0'),
  },
  build: {
    outDir: resolve(__dirname, 'dist'),
    assetsDir: 'assets',
    sourcemap: false,
  },
  resolve: {
    alias: {
      '@gov-ido/gov-components': resolve(__dirname, '../../../../../packages/gov-components/src/index.ts'),
      '@sfgps-ds/react-bridge': resolve(__dirname, '../../../../../packages/react-bridge/src/index.ts'),
      '@salesforce/sdk-data': resolve(__dirname, 'src/mocks/sdk-data.ts'),
      '@lightning-out/application': resolve(__dirname, 'src/mocks/lightning-out.ts'),
    },
    dedupe: ['react', 'react-dom'],
  },
});
