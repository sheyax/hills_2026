#!/usr/bin/env bash
# Diagnose connect mode (inspect) and test launch-mode scenarios.
set -uo pipefail
cd "$(dirname "$0")/../.." || exit 1
OUT=docs/teardown-evidence
mkdir -p "$OUT/logs"

echo "== attach inspect (connect mode) =="
bash tools/rea/rea inspect-web-page http://127.0.0.1:9222 5FD8AAE579832FD5288D9BF12BBBD745 \
  --observation-ms 1500 --json > "$OUT/home-inspect.json" 2> "$OUT/logs/home-inspect.err"
echo "inspect exit=$? bytes=$(wc -c < "$OUT/home-inspect.json")"
head -c 300 "$OUT/home-inspect.json"; echo

echo "== launch-mode pilot =="
bash tools/rea/rea capture-browser-scenario tools/rea/scenarios/pilot-home-desktop-launch.json \
  --detail complete --json > "$OUT/pilot-home-desktop-launch.json" 2> "$OUT/logs/pilot-launch.err"
echo "launch pilot exit=$? bytes=$(wc -c < "$OUT/pilot-home-desktop-launch.json")"
head -c 400 "$OUT/pilot-home-desktop-launch.json"; echo
