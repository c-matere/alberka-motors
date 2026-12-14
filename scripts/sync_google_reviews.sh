#!/bin/bash
# Nightly scraping wrapper: reads our own public Google Maps listing and writes
# up to 10 reviews into Payload CMS. Credentials come from server env files.
set -u

APP_DIR=/home/ec2-user/alberka-motors
SCRAPER_DIR="$APP_DIR/review-scraper"
BOT_ENV=/home/ec2-user/whatsapp-social-automation/.env
SYNC_ENV="$APP_DIR/cms/.env.sync"
LOG_DIR="$APP_DIR/logs"

mkdir -p "$LOG_DIR"

# CMS write credentials already live in the bot's env file.
if [ -f "$BOT_ENV" ]; then
  set -a
  . "$BOT_ENV"
  set +a
  export PAYLOAD_EMAIL="${ALBERKA_EMAIL:-}"
  export PAYLOAD_PASSWORD="${ALBERKA_PASSWORD:-}"
fi

# Optional overrides: GOOGLE_MAPS_URL, PAYLOAD_API_URL
if [ -f "$SYNC_ENV" ]; then
  set -a
  . "$SYNC_ENV"
  set +a
fi

cd "$SCRAPER_DIR" || exit 1
node "$SCRAPER_DIR/scrape.mjs" >> "$LOG_DIR/google-reviews-sync.log" 2>&1
