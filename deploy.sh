#!/bin/bash
# Build React dashboard and copy to pump-prediction-bot for FastAPI serving
set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
BOT_DIR="$(dirname "$SCRIPT_DIR")/pump-prediction-bot"
TARGET="$BOT_DIR/dashboard-ui"

echo "Building React dashboard..."
cd "$SCRIPT_DIR"
npm run build

echo "Copying to $TARGET..."
rm -rf "$TARGET"
cp -r out "$TARGET"

echo "Done. React dashboard available at http://localhost:8000/ui"
