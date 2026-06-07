import { cpSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const bundleRoot = resolve(__dirname, '..');

// @uswds/uswds is hoisted to the monorepo root node_modules
const uswdsRoot = resolve(bundleRoot, '../../../../../node_modules/@uswds/uswds/dist');
const publicAssets = resolve(bundleRoot, 'public/uswds-assets');
const srcCss = resolve(bundleRoot, 'src/uswds.min.css');

mkdirSync(publicAssets, { recursive: true });
cpSync(resolve(uswdsRoot, 'fonts'), resolve(publicAssets, 'fonts'), { recursive: true });
cpSync(resolve(uswdsRoot, 'img'), resolve(publicAssets, 'img'), { recursive: true });
cpSync(resolve(uswdsRoot, 'css/uswds.css'), srcCss);

console.log('USWDS assets copied.');
