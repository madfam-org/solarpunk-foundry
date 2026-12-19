#!/usr/bin/env bash
# Copy @madfam/scene-tier source into a consumer repo (no private npm required).
#
# Usage:
#   packages/scene-tier/scripts/vendor-scene-tier.sh /path/to/repo/src/vendor/scene-tier
#
# Consumer import (TypeScript, any bundler):
#   import { settleTier, buildSceneTierBootstrap } from '@/vendor/scene-tier';
# A page with no build step imports the plain modules directly:
#   import { settleTier } from './vendor/scene-tier/browser.js';
#
# Writes SOURCE.json next to the files: the package version, the foundry commit
# it was copied from, and a SHA-256 per file, so a consumer test can prove the
# vendored files are unedited. Re-run to update; never edit the copies.

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TARGET="${1:-}"

if [[ -z "$TARGET" ]]; then
  echo "Usage: $0 <target-directory>" >&2
  exit 1
fi

FILES=(core.js core.d.ts browser.js browser.d.ts bootstrap.js sources.generated.ts inline.ts index.ts)

# The embedded text must match the files before they travel.
node "$ROOT/scripts/generate-sources.mjs" >/dev/null
if ! git -C "$ROOT" diff --quiet -- src/sources.generated.ts 2>/dev/null; then
  echo "FATAL: src/sources.generated.ts was stale; commit the regenerated file first." >&2
  exit 1
fi

mkdir -p "$TARGET"
# A re-vendor removes what the previous copy shipped (as its SOURCE.json lists
# it), so a file this version dropped does not linger beside the new ones.
if [[ -f "$TARGET/SOURCE.json" ]]; then
  node -e '
    const { readFileSync, rmSync } = require("node:fs");
    const { join } = require("node:path");
    const dir = process.argv[1];
    for (const name of Object.keys(JSON.parse(readFileSync(join(dir, "SOURCE.json"), "utf8")).files || {})) {
      if (/^[A-Za-z0-9_.-]+$/.test(name)) rmSync(join(dir, name), { force: true });
    }
  ' "$TARGET"
fi
for file in "${FILES[@]}"; do
  cp "$ROOT/src/$file" "$TARGET/$file"
done

version="$(node -p "require('$ROOT/package.json').version")"
commit="$(git -C "$ROOT" rev-parse HEAD 2>/dev/null || echo undetermined)"
dirty="false"
if ! git -C "$ROOT" diff --quiet HEAD -- . 2>/dev/null; then dirty="true"; fi

hash() {
  if command -v sha256sum >/dev/null 2>&1; then sha256sum "$1" | cut -d' ' -f1; else shasum -a 256 "$1" | cut -d' ' -f1; fi
}

{
  printf '{\n  "package": "@madfam/scene-tier",\n  "version": "%s",\n  "commit": "%s",\n  "dirty": %s,\n  "files": {\n' "$version" "$commit" "$dirty"
  last=$(( ${#FILES[@]} - 1 ))
  for i in "${!FILES[@]}"; do
    sep=","
    [[ "$i" -eq "$last" ]] && sep=""
    printf '    "%s": "%s"%s\n' "${FILES[$i]}" "$(hash "$TARGET/${FILES[$i]}")" "$sep"
  done
  printf '  }\n}\n'
} > "$TARGET/SOURCE.json"

echo "Vendored scene-tier ${version} (${commit:0:12}, dirty=${dirty}) to $TARGET: files=${#FILES[@]}"
