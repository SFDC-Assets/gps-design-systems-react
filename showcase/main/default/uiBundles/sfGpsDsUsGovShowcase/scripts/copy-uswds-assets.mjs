import { mkdirSync, readdirSync, copyFileSync, statSync } from 'fs';
import { resolve, dirname, extname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const bundleRoot = resolve(__dirname, '..');

// @uswds/uswds is hoisted to the monorepo root node_modules
const uswdsRoot = resolve(bundleRoot, '../../../../../node_modules/@uswds/uswds/dist');
const publicAssets = resolve(bundleRoot, 'public/uswds-assets');
const srcCss = resolve(bundleRoot, 'src/uswds.min.css');

// Copy only .woff2 fonts — browsers use woff2 exclusively (supported since 2014).
// The USWDS font directory also contains .ttf/.woff; omitting them saves ~3 MB.
// We skip uswds-assets/img entirely: the SVG icon sets (2,400+ files) are not used
// by the showcase SPA and would push the UIBundle past the Salesforce deploy size limit.
function copyWoff2Fonts(src, dest) {
  mkdirSync(dest, { recursive: true });
  for (const entry of readdirSync(src)) {
    const srcPath = join(src, entry);
    const destPath = join(dest, entry);
    if (statSync(srcPath).isDirectory()) {
      copyWoff2Fonts(srcPath, destPath);
    } else if (extname(entry) === '.woff2') {
      copyFileSync(srcPath, destPath);
    }
  }
}

mkdirSync(publicAssets, { recursive: true });
copyWoff2Fonts(resolve(uswdsRoot, 'fonts'), resolve(publicAssets, 'fonts'));
copyFileSync(resolve(uswdsRoot, 'css/uswds.css'), srcCss);

console.log('USWDS assets copied (woff2 fonts only, img skipped).');
