import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  root: resolve(__dirname),
  plugins: [react()],
  resolve: {
    alias: {
      '@sfgps-ds/react-uswds/agentforce': resolve(__dirname, '../../packages/react-uswds/src/agentforce.ts'),
      '@sfgps-ds/react-uswds': resolve(__dirname, '../../packages/react-uswds/src/index.ts'),
      // Replace the real ACC SDK with a fixture stub — no live Salesforce org needed.
      '@salesforce/agentforce-conversation-client': resolve(
        __dirname,
        'src/mocks/acc-sdk.ts'
      ),
    },
  },
  build: {
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
  },
});
