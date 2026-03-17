#!/bin/bash
cd /volume1/apps/APP_NAME

git fetch origin main --quiet

LOCAL=$(git rev-parse HEAD)
REMOTE=$(git rev-parse origin/main)

if [ "$LOCAL" = "$REMOTE" ]; then
  echo "$(date): Up to date"
  exit 0
fi

echo "$(date): New commits found, updating..."
bash /volume1/apps/APP_NAME/update.sh
