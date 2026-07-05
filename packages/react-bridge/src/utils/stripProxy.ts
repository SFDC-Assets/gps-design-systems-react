/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * stripProxy — LWS membrane serializer (TypeScript edition).
 *
 * This is the TypeScript mirror of the same algorithm in
 * packages/react-bridge/main/default/lwc/lwcConfigUtils/lwcConfigUtils.js.
 * It is used by GraphQLGateway (which runs inside the React bundle, not
 * the LWC class) to strip the @salesforce/sdk-data proxy membrane before
 * returning data to TanStack Query.
 *
 * The two implementations must stay in sync. If you change the algorithm
 * here, update lwcConfigUtils.js and its tests.
 *
 * Normalizes:
 *   - Date    → ISO string
 *   - Map     → plain object
 *   - Set     → array
 *   - BigInt  → decimal string
 *   - undefined/Symbol/Function → stripped from objects
 *   - Circular references → throws with a clear diagnostic message
 */

export function stripProxy(value: unknown): unknown {
  const seen = new WeakSet();

  function walk(v: unknown): unknown {
    if (v === null) return null;
    if (typeof v === 'bigint') return String(v);
    if (typeof v === 'symbol' || typeof v === 'function' || typeof v === 'undefined') {
      return undefined;
    }
    if (typeof v !== 'object') return v;

    if (v instanceof Date) return v.toISOString();
    if (v instanceof Set) return [...v].map(walk);
    if (v instanceof Map) {
      const obj: Record<string, unknown> = {};
      v.forEach((val, key) => { obj[String(key)] = walk(val); });
      return obj;
    }

    if (seen.has(v)) {
      throw new Error(
        '[stripProxy] Circular reference detected in gateway response. ' +
        'Apex handlers and REST adapters must return plain, non-circular objects.'
      );
    }
    seen.add(v);

    const out: Record<string, unknown> | unknown[] = Array.isArray(v) ? [] : {};
    for (const key of Object.keys(v as object)) {
      const walked = walk((v as Record<string, unknown>)[key]);
      if (walked !== undefined) (out as Record<string, unknown>)[key] = walked;
    }
    seen.delete(v);
    return out;
  }

  return walk(value);
}
