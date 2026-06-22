import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { existsSync, readdirSync, mkdirSync, copyFileSync, statSync, readFileSync, writeFileSync } from 'fs';
import { extname, join } from 'path';
import salesforce from '@salesforce/vite-plugin-ui-bundle';

const ontarioAssetsSrc = resolve(
  __dirname,
  '../../../../../node_modules/@ongov/ontario-design-system-global-styles/dist',
);
const ontarioThemeSrc = resolve(ontarioAssetsSrc, 'styles/css/compiled/ontario-theme.min.css');
// Generated stripped CSS written at buildStart and aliased below.
const ontarioThemeStripped = resolve(__dirname, 'public/ontario-theme-woff2.css');

// Recursively copy only .woff2 font files from src into dest.
// The UIBundle only needs fonts for Stencil's setAssetPath; everything else (SCSS, compiled CSS,
// favicons, misc) is dead weight that inflates the bundle past the Salesforce deploy size limit.
function copyWoff2Fonts(src: string, dest: string) {
  if (!existsSync(src)) return;
  for (const entry of readdirSync(src)) {
    const srcPath = join(src, entry);
    const destPath = join(dest, entry);
    if (statSync(srcPath).isDirectory()) {
      copyWoff2Fonts(srcPath, destPath);
    } else if (extname(entry) === '.woff2') {
      mkdirSync(dest, { recursive: true });
      copyFileSync(srcPath, destPath);
    }
  }
}

function prepareAssets() {
  return {
    name: 'prepare-assets',
    buildStart() {
      // Ontario: woff2 fonts only (runtime path for Stencil setAssetPath)
      copyWoff2Fonts(
        resolve(ontarioAssetsSrc, 'fonts'),
        resolve(__dirname, 'public/ontario-assets/fonts'),
      );

      // Ontario: stripped CSS with no .otf/.ttf @font-face blocks so Vite doesn't
      // copy legacy font formats into dist/assets/
      if (existsSync(ontarioThemeSrc)) {
        const css = readFileSync(ontarioThemeSrc, 'utf8');
        const stripped = css.replace(
          /@font-face\s*\{[^}]*\}/gs,
          (block) => (block.includes('.woff2') ? block : ''),
        );
        mkdirSync(resolve(__dirname, 'public'), { recursive: true });
        writeFileSync(ontarioThemeStripped, stripped, 'utf8');
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), salesforce(), prepareAssets()],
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
      '@sfgps-ds/react-ontario': resolve(__dirname, '../../../../../packages/react-ontario/src/index.ts'),
      '@ontario-theme-css': ontarioThemeStripped,
      '@salesforce/sdk-data': resolve(__dirname, 'src/mocks/sdk-data.ts'),
      '@lightning-out/application': resolve(__dirname, 'src/mocks/lightning-out.ts'),
    },
    dedupe: ['react', 'react-dom'],
  },
});
