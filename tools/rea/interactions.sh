#!/usr/bin/env bash
# Run targeted interaction scenarios (launch mode). Skips completed runs.
set -uo pipefail
cd "$(dirname "$0")/../.." || exit 1
OUT=docs/teardown-evidence
SCEN=tools/rea/scenarios
mkdir -p "$OUT/logs"

for file in "$SCEN"/ix-*.json; do
  name=$(basename "$file" .json)
  target="$OUT/$name.json"
  if [ -f "$target" ] && grep -q '"normalized_result"' "$target"; then
    echo "$name skip (done)"
    continue
  fi
  bash tools/rea/rea capture-browser-scenario "$file" --detail complete --json \
    > "$target" 2> "$OUT/logs/$name.err"
  code=$?
  echo "$name exit=$code bytes=$(wc -c < "$target")"
  if [ "$code" -ne 0 ]; then
    tail -4 "$OUT/logs/$name.err"
    head -c 400 "$target"; echo
  fi
done
echo "done"
