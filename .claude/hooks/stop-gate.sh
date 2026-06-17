#!/usr/bin/env bash
# stop-gate.sh: runs on Stop. Scans the whole project for em dashes and
# double-hyphen dashes. If any are found, prints a warning (non-fatal: exit 0
# so the agent can still stop, but the output surfaces in the session log).

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
SCRIPT="$PROJECT_ROOT/scripts/find-em-dashes.mjs"

if [ ! -f "$SCRIPT" ]; then
  exit 0
fi

node "$SCRIPT" "$PROJECT_ROOT" || {
  echo ""
  echo "STOP GATE: em dashes or double-hyphen dashes were found above."
  echo "Run: node scripts/find-em-dashes.mjs"
  echo "Fix all occurrences before submitting."
}

exit 0
