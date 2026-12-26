#!/usr/bin/env bash
# Run REA browser-scenario captures (launch mode) for the Ziba study.
# Usage: bash tools/rea/capture.sh launch|launch-desktop|launch-mobile|pilot|<slug> [viewport]
# Finished captures are skipped, so re-running resumes an interrupted batch.
set -uo pipefail

cd "$(dirname "$0")/../.." || exit 1
OUT=docs/teardown-evidence
SCEN=tools/rea/scenarios
mkdir -p "$OUT/logs"

finished() {
  [ -f "$1" ] && grep -q '"normalized_result"' "$1"
}

run_one() {
  local slug="$1" vp="$2"
  local file="$SCEN/$slug-$vp.json"
  if [ ! -f "$file" ]; then
    echo "missing scenario: $file"
    return 1
  fi
  local target="$OUT/$slug-$vp.json"
  if finished "$target"; then
    echo "$slug-$vp skip (done)"
    return 0
  fi
  bash tools/rea/rea capture-browser-scenario "$file" --detail complete --json \
    > "$target" 2> "$OUT/logs/$slug-$vp.err"
  local code=$?
  local bytes=0
  [ -f "$target" ] && bytes=$(wc -c < "$target")
  echo "$slug-$vp exit=$code bytes=$bytes"
  if [ "$code" -ne 0 ]; then
    tail -3 "$OUT/logs/$slug-$vp.err"
  fi
  return 0
}

slugs() {
  python - <<'PY' | tr -d '\r'
import pathlib
seen = []
for f in sorted(pathlib.Path("tools/rea/scenarios").glob("*-desktop.json")):
    slug = f.stem[: -len("-desktop")]
    if slug.startswith("pilot"):
        continue
    seen.append(slug)
print("\n".join(seen))
PY
}

mode="${1:-launch}"
case "$mode" in
  pilot)
    run_one pilot-home desktop
    ;;
  launch)
    for slug in $(slugs); do
      run_one "$slug" desktop
      run_one "$slug" mobile
    done
    ;;
  launch-desktop|launch-mobile)
    vp="${mode#launch-}"
    for slug in $(slugs); do run_one "$slug" "$vp"; done
    ;;
  *)
    viewport="${2:-desktop}"
    run_one "$mode" "$viewport"
    ;;
esac

echo "done"
