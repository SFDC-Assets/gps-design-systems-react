#!/usr/bin/env bash
set -e
DIST="$(dirname "$0")/../dist"
fail=0
for f in index.js index.mjs index.d.ts agentforce.js agentforce.mjs styles.css; do
  if [ ! -f "$DIST/$f" ]; then
    echo "MISSING: dist/$f"
    fail=1
  else
    echo "OK: dist/$f"
  fi
done
exit $fail
