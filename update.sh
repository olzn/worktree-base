#!/bin/bash
set -e

cd /volume1/apps/APP_NAME

echo "Pulling latest changes..."
git pull origin main

echo "Installing dependencies..."
npm run setup

echo "Restarting app..."
pm2 restart APP_NAME 2>/dev/null || echo "Note: pm2 restart failed or not using pm2. Restart the app manually if needed."

echo "Update complete!"
