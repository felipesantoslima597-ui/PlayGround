#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BUILT_DIR="$PROJECT_DIR/dist"
PORT="${PORT:-3000}"
DEPLOYMENT_OUTPUT="${DEPLOYMENT_OUTPUT:-/home/runner/work/_temp/omgithub-web/deployment-output.json}"

[[ "$PORT" =~ ^[0-9]+$ ]] && (( PORT >= 1 && PORT <= 65535 )) || { echo "Invalid PORT: $PORT" >&2; exit 1; }

cd "$PROJECT_DIR"
if [[ -f package.json ]]; then
  /usr/bin/time -p npm install --ignore-scripts --no-audit --no-fund
fi

/usr/bin/time -p mkdir -p "$BUILT_DIR"
if [[ -f package.json ]] && /usr/bin/time -p node -e "const p=require('./package.json');process.exit(p.scripts&&p.scripts.build?0:1)"; then
  /usr/bin/time -p npm run build
fi
if [[ ! -f "$BUILT_DIR/index.html" ]]; then
  /usr/bin/time -p cp "$PROJECT_DIR/index.html" "$BUILT_DIR/index.html"
fi

/usr/bin/time -p mkdir -p "$(dirname "$DEPLOYMENT_OUTPUT")"
PROJECT_DIR="$PROJECT_DIR" BUILT_DIR="$BUILT_DIR" DEPLOYMENT_OUTPUT="$DEPLOYMENT_OUTPUT" /usr/bin/time -p node <<'NODE'
const fs = require('node:fs')
const path = require('node:path')
const project = path.resolve(process.env.PROJECT_DIR)
const directory = path.resolve(process.env.BUILT_DIR)
if (!directory.startsWith(project + path.sep)) throw new Error('Built output must be inside PROJECT_DIR')
fs.writeFileSync(process.env.DEPLOYMENT_OUTPUT, JSON.stringify({ project, directory }, null, 2) + '\n')
NODE

exec /usr/bin/time -p python3 -m http.server "$PORT" --bind 0.0.0.0 --directory "$BUILT_DIR"
