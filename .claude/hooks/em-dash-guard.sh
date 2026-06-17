#!/usr/bin/env bash
# em-dash-guard.sh: runs after every Edit/Write/MultiEdit.
# Reads the edited file path from CLAUDE_TOOL_INPUT (JSON), then scans it
# with find-em-dashes.mjs. If a dash is found, prints the error and exits 2
# so Claude Code surfaces it as a hook failure.

set -euo pipefail

FILE=""
if command -v jq >/dev/null 2>&1; then
  FILE=$(echo "${CLAUDE_TOOL_INPUT:-{}}" | jq -r '.file_path // .path // empty' 2>/dev/null || true)
fi

if [ -z "$FILE" ] || [ ! -f "$FILE" ]; then
  exit 0
fi

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
SCRIPT="$PROJECT_ROOT/scripts/find-em-dashes.mjs"

if [ ! -f "$SCRIPT" ]; then
  exit 0
fi

node "$SCRIPT" "$FILE"
