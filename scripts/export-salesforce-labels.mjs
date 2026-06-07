#!/usr/bin/env node
/**
 * Exports Salesforce Custom Labels from Translation Workbench and writes
 * per-locale JSON files for react-i18next consumption.
 *
 * Requires: @salesforce/cli installed globally or via npx.
 * Requires: SFDX_AUTH_URL environment variable to be set.
 *
 * Output:
 *   packages/react-uswds/src/locales/<lang>.json    (merges into existing)
 *   packages/gov-components/src/locales/<lang>.json  (merges into existing)
 *
 * Graceful degradation: if SFDX_AUTH_URL is unset, logs a warning and exits 0
 * so that local dev and open-source forks continue to work with committed JSON.
 */

import { execFileSync } from 'child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { promisify } from 'util';
import { parseString } from 'xml2js';

const parseXml = promisify(parseString);
const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const TMP_DIR = '/tmp/sf-labels';
const LABELS_XML = `${TMP_DIR}/main/default/labels/CustomLabels.labels-meta.xml`;

// ── Namespace → key prefix mapping ────────────────────────────────────────────
// Custom Label fullName convention: <Namespace>_<Key>
// e.g.  ReactUswds_validation_required  → react-uswds namespace key validation.required
//       GovComponents_cookieBanner_body → gov-components namespace key cookieBanner.body
const NAMESPACE_PREFIXES = {
  ReactUswds: {
    outputDir: join(ROOT, 'packages/react-uswds/src/locales'),
  },
  GovComponents: {
    outputDir: join(ROOT, 'packages/gov-components/src/locales'),
  },
};

async function main() {
  const authUrl = process.env.SFDX_AUTH_URL;
  if (!authUrl) {
    console.warn(
      '[export-salesforce-labels] SFDX_AUTH_URL not set — skipping label export. ' +
        'Committed en.json files will be used as-is.'
    );
    process.exit(0);
  }

  console.log('[export-salesforce-labels] Authenticating with Salesforce CLI…');
  // Write the auth URL to a temp file to avoid shell injection via env var
  const authFile = '/tmp/sf-auth-url.txt';
  writeFileSync(authFile, authUrl, { mode: 0o600 });
  execFileSync('sf', ['org', 'login', 'sfdx-url', '--sfdx-url-file', authFile, '--set-default'], {
    stdio: 'inherit',
  });

  console.log('[export-salesforce-labels] Retrieving CustomLabels metadata…');
  execFileSync(
    'sf',
    ['project', 'retrieve', 'start', '--metadata', 'CustomLabels', '--output-dir', TMP_DIR],
    { stdio: 'inherit', cwd: ROOT }
  );

  const xml = readFileSync(LABELS_XML, 'utf8');
  const parsed = await parseXml(xml);

  const labels = parsed?.CustomLabels?.labels ?? [];

  // Collect per-namespace, per-locale bundles
  // Structure: { [nsPrefix]: { [lang]: { [dotKey]: value } } }
  const bundles = {};

  for (const label of labels) {
    const fullName = label.fullName?.[0];
    if (!fullName) continue;

    // Match <NamespacePrefix>_<rest_as_dot_key>
    const underscoreIdx = fullName.indexOf('_');
    if (underscoreIdx === -1) continue;
    const nsPrefix = fullName.slice(0, underscoreIdx);
    if (!NAMESPACE_PREFIXES[nsPrefix]) continue;

    const rawKey = fullName.slice(underscoreIdx + 1);
    const dotKey = rawKey.replace(/_/g, '.');

    // Default (English) value
    const defaultValue = label.value?.[0] ?? '';
    bundles[nsPrefix] ??= {};
    bundles[nsPrefix].en ??= {};
    setNested(bundles[nsPrefix].en, dotKey, defaultValue);

    // Per-language translations
    const translations = label.translations ?? [];
    for (const t of translations) {
      const lang = t.language?.[0];
      const translated = t.label?.[0];
      if (!lang || !translated) continue;
      // Normalize BCP-47: SF uses "fr" not "fr-FR" in Translation Workbench
      const bcp47 = lang.replace('_', '-');
      bundles[nsPrefix][bcp47] ??= {};
      setNested(bundles[nsPrefix][bcp47], dotKey, translated);
    }
  }

  // Write output files
  for (const [nsPrefix, locales] of Object.entries(bundles)) {
    const { outputDir } = NAMESPACE_PREFIXES[nsPrefix];
    mkdirSync(outputDir, { recursive: true });

    for (const [lang, keys] of Object.entries(locales)) {
      const outPath = join(outputDir, `${lang}.json`);
      let existing = {};
      try {
        existing = JSON.parse(readFileSync(outPath, 'utf8'));
      } catch {
        // New file — start empty
      }
      const merged = deepMerge(existing, keys);
      writeFileSync(outPath, JSON.stringify(merged, null, 2) + '\n', 'utf8');
      console.log(`[export-salesforce-labels] Wrote ${outPath}`);
    }
  }

  console.log('[export-salesforce-labels] Done.');
}

function setNested(obj, dotKey, value) {
  const parts = dotKey.split('.');
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    cur[parts[i]] ??= {};
    cur = cur[parts[i]];
  }
  cur[parts[parts.length - 1]] = value;
}

function deepMerge(target, source) {
  const out = { ...target };
  for (const [k, v] of Object.entries(source)) {
    if (v && typeof v === 'object' && !Array.isArray(v) && typeof out[k] === 'object') {
      out[k] = deepMerge(out[k], v);
    } else {
      out[k] = v;
    }
  }
  return out;
}

main().catch((err) => {
  console.error('[export-salesforce-labels] Fatal error:', err);
  process.exit(1);
});
