import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { cpSync, existsSync } from 'fs';

const base = process.env.ONTARIO_LAB_BASE ?? '/ontario-lab/';

const ontarioAssetsSrc = resolve(
  __dirname,
  '../../node_modules/@ongov/ontario-design-system-global-styles/dist',
);

function copyOntarioAssets() {
  return {
    name: 'copy-ontario-assets',
    buildStart() {
      const dest = resolve(__dirname, 'public/ontario-assets');
      if (existsSync(ontarioAssetsSrc)) {
        cpSync(ontarioAssetsSrc, dest, { recursive: true });
      }
    },
  };
}

export default defineConfig({
  root: resolve(__dirname),
  base,
  plugins: [react(), copyOntarioAssets()],
  resolve: {
    alias: {
      '@sfgps-ds/react-ontario': resolve(__dirname, '../../packages/react-ontario/src/index.ts'),
    },
  },
  build: {
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
  },
});
