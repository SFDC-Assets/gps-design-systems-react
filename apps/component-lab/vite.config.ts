import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { cpSync, existsSync } from 'fs';

const base = process.env.COMPONENT_LAB_BASE ?? '/';

// Resolve the USWDS dist directory from node_modules (hoisted monorepo).
const uswdsDist = resolve(__dirname, '../../node_modules/@uswds/uswds/dist');

// Vite plugin that copies USWDS assets into public/uswds-assets before the
// build starts (and is a no-op in dev where the assets live at /uswds-assets
// via the vite dev server's static middleware).
function copyUswdsAssets() {
  return {
    name: 'copy-uswds-assets',
    buildStart() {
      const dest = resolve(__dirname, 'public/uswds-assets');
      if (existsSync(uswdsDist)) {
        cpSync(uswdsDist, dest, { recursive: true });
      }
    },
  };
}

export default defineConfig({
  root: resolve(__dirname),
  base,
  plugins: [react(), copyUswdsAssets()],
  resolve: {
    alias: {
      '@sfgps-ds/react-uswds/agentforce': resolve(__dirname, '../../packages/react-uswds/src/agentforce.ts'),
      '@sfgps-ds/react-uswds': resolve(__dirname, '../../packages/react-uswds/src/index.ts'),
      '@gov-ido/gov-components': resolve(__dirname, '../../packages/gov-components/src/index.ts'),
      '@salesforce/agentforce-conversation-client': resolve(__dirname, 'src/mocks/acc-sdk.ts'),
    },
  },
  build: {
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
  },
});
