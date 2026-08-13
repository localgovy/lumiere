#!/usr/bin/env bash
# Export LUMIÈRE as a static SPA into docs/ for GitHub Pages.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/docs"

cd "$ROOT"

rm -rf dist-web
EXPO_PUBLIC_SCREENSHOT_MODE=1 npx expo export --platform web --output-dir dist-web

rm -rf "$OUT"
mkdir -p "$OUT"
rsync -a dist-web/ "$OUT/"
rm -rf dist-web
touch "$OUT/.nojekyll"

python3 "$ROOT/scripts/patch-spa-routing.py" "$OUT"

echo "Export written to $OUT"
echo "Demo: https://localgovy.github.io/lumiere/"
