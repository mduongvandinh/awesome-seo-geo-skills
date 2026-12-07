#!/usr/bin/env bash
set -euo pipefail

# One-command installer wrapper for awesome-seo-geo-skills (macOS / Linux)
# Examples:
#   ./install.sh --agent all --global
#   ./install.sh --agent claude,codex,gemini --profile geo-ai
#   curl -fsSL https://raw.githubusercontent.com/mduongvandinh/awesome-seo-geo-skills/main/install.sh | bash -s -- --agent all --global

REPO_URL="https://github.com/mduongvandinh/awesome-seo-geo-skills.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]:-$0}")" 2>/dev/null && pwd || true)"

if ! command -v node >/dev/null 2>&1; then
  echo "Error: Node.js (>= 18) is required to run the installer." >&2
  exit 1
fi

if [[ -n "$SCRIPT_DIR" && -f "$SCRIPT_DIR/scripts/install.mjs" ]]; then
  node "$SCRIPT_DIR/scripts/install.mjs" "$@"
else
  TMP_DIR="$(mktemp -d)"
  trap 'rm -rf "$TMP_DIR"' EXIT
  echo "Cloning awesome-seo-geo-skills into temporary directory..."
  git clone --depth 1 "$REPO_URL" "$TMP_DIR/repo" >/dev/null 2>&1
  node "$TMP_DIR/repo/scripts/install.mjs" "$@"
fi
