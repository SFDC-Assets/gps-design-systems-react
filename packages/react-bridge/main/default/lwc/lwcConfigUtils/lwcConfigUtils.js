/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Pure utilities shared between lwcReactConfigLoader (LWC) and Vitest tests.
 * No LWC framework imports — safe to run in Node / jsdom.
 */

// ---------------------------------------------------------------------------
// normalizeApexError
// ---------------------------------------------------------------------------

/**
 * Normalise an Apex error into a plain JS Error with optional code and
 * fieldErrors properties. Handles:
 *   - { body: { message: '...' } }  — standard AuraHandledException shape
 *   - JSON envelopes from CaseController / ContactController
 *   - Plain Error objects (pass-through)
 *   - Anything else (stringified)
 */
export function normalizeApexError(err) {
  if (!err) return new Error('Unknown error');
  const e = err;
  if (e.body) {
    const msg = typeof e.body.message === 'string'
      ? e.body.message
      : JSON.stringify(e.body);
    try {
      const parsed = JSON.parse(msg);
      const out = Object.assign(new Error(parsed.message || msg), {
        code: parsed.code || 'GATEWAY_ERROR',
        fieldErrors: parsed.fieldErrors || null,
      });
      return out;
    } catch {
      // Plain string body — not a JSON envelope; still attach GATEWAY_ERROR code
      return Object.assign(new Error(msg), { code: 'GATEWAY_ERROR', fieldErrors: null });
    }
  }
  if (err instanceof Error) return err;
  return new Error(String(err));
}

// ---------------------------------------------------------------------------
// createFrontdoorScheduler
// ---------------------------------------------------------------------------

/**
 * Factory that creates a frontdoor URL refresh scheduler.
 *
 * Extracted from lwcReactConfigLoader so the timer logic can be tested in
 * Vitest without the LWC framework. The LWC class delegates entirely to this
 * factory, keeping the timer handling out of the untestable LWC class body.
 *
 * Platform constraint: the 15-minute Salesforce frontdoor URL window is
 * not recoverable — if a refresh cycle fails, the scheduler stops and the
 * caller must surface a page-reload prompt to the user.
 *
 * @param {object} opts
 * @param {number} [opts.intervalMs] - Milliseconds between refresh attempts. Default: 720_000 (80% of 15 min).
 * @param {() => Promise<string>} opts.fetchUrl - Called each cycle to fetch a fresh URL. Must return the URL string.
 * @param {(url: string) => void} opts.onRefresh - Called with the fresh URL so the host can merge it into reactProps.
 * @param {(err: unknown) => void} [opts.onError] - Called if fetchUrl rejects. If omitted, the error is logged and the
 *   scheduler stops — the caller must restart it on next page load.
 * @returns {{ start: () => void, stop: () => void }}
 */
export function createFrontdoorScheduler(opts) {
  const intervalMs = opts.intervalMs ?? 720_000;
  let timer = null;

  function stop() {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
  }

  async function tick() {
    try {
      const url = await opts.fetchUrl();
      opts.onRefresh(url);
      // Schedule next cycle only on success — prevents silent expiry after error
      timer = setTimeout(tick, intervalMs);
    } catch (err) {
      timer = null; // stop cycling
      if (opts.onError) {
        opts.onError(err);
      } else {
        // eslint-disable-next-line no-console
        console.error('[FrontdoorScheduler] refresh failed — session will expire:', err);
      }
    }
  }

  function start() {
    // Cancel any existing timer first — prevents double-timer orphan when
    // _tryMount fires twice (wire cache hit + network response).
    stop();
    timer = setTimeout(tick, intervalMs);
  }

  return { start, stop };
}

// ---------------------------------------------------------------------------
// stripProxy
// ---------------------------------------------------------------------------

/**
 * Strip the LWS proxy membrane from a value returned by an Apex @wire adapter
 * or Apex imperative call, and normalize non-JSON-serializable types.
 *
 * Replaces JSON.parse(JSON.stringify()) with explicit handling for:
 *   - Date    → ISO string
 *   - Map     → plain object (entries as key/value pairs)
 *   - Set     → array
 *   - BigInt  → decimal string (no silent data loss)
 *   - undefined/Symbol/Function → stripped from objects (same as JSON)
 *   - Circular references → throws Error with a clear diagnostic message
 *
 * @param {unknown} value
 * @returns {unknown} plain, LWS-membrane-free value safe to pass to React
 */
export function stripProxy(value) {
  const seen = new WeakSet();

  function walk(v) {
    if (v === null) return null;
    if (typeof v === 'bigint') return String(v);
    if (typeof v === 'symbol' || typeof v === 'function' || typeof v === 'undefined') {
      return undefined;
    }
    if (typeof v !== 'object') return v; // string, number, boolean

    if (v instanceof Date) return v.toISOString();
    if (v instanceof Set) return Array.from(v).map(walk);
    if (v instanceof Map) {
      var obj = {};
      v.forEach(function (val, key) { obj[String(key)] = walk(val); });
      return obj;
    }

    if (seen.has(v)) {
      throw new Error(
        '[stripProxy] Circular reference detected in gateway response. ' +
        'Apex handlers and REST adapters must return plain, non-circular objects.'
      );
    }
    seen.add(v);

    var out = Array.isArray(v) ? [] : {};
    var keys = Object.keys(v);
    for (var i = 0; i < keys.length; i++) {
      var walked = walk(v[keys[i]]);
      if (walked !== undefined) out[keys[i]] = walked;
    }
    seen.delete(v);
    return out;
  }

  return walk(value);
}
