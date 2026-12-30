#!/usr/bin/env bash
# Install a cron job that checks GitHub every minute and redeploys when main changes.
# Run this once on the server, from the blog directory or from inside repo:
#   bash repo/scripts/setup-auto-deploy.sh

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
BLOG_ROOT="$(dirname "$REPO_DIR")"
SITE_DIR="${SITE_DIR:-$BLOG_ROOT/dist}"
LOG_FILE="${LOG_FILE:-$BLOG_ROOT/deploy.log}"
CRON_LINE="* * * * * HOME=$HOME PATH=$HOME/.local/node22/bin:/usr/local/bin:/usr/bin:/bin REPO_DIR=$REPO_DIR SITE_DIR=$SITE_DIR /bin/bash $REPO_DIR/scripts/deploy.sh --if-changed >> $LOG_FILE 2>&1"

if [[ "$(basename "$REPO_DIR")" != "repo" ]]; then
	printf 'expected this script to live in <blog>/repo/scripts, current repo: %s\n' "$REPO_DIR" >&2
	exit 1
fi

chmod +x "$REPO_DIR/scripts/deploy.sh" "$REPO_DIR/scripts/setup-auto-deploy.sh"
mkdir -p "$SITE_DIR"
touch "$LOG_FILE"

if ! command -v crontab >/dev/null 2>&1; then
	printf 'crontab is not installed\n' >&2
	exit 1
fi

TMP_CRON="$(mktemp)"
crontab -l 2>/dev/null | grep -Fv "$REPO_DIR/scripts/deploy.sh" >"$TMP_CRON" || true
printf '%s\n' "$CRON_LINE" >>"$TMP_CRON"
crontab "$TMP_CRON"
rm -f "$TMP_CRON"

printf 'auto deploy installed\n'
printf 'repo: %s\n' "$REPO_DIR"
printf 'site: %s\n' "$SITE_DIR"
printf 'log:  %s\n' "$LOG_FILE"
printf 'running the first deploy now...\n'

REPO_DIR="$REPO_DIR" SITE_DIR="$SITE_DIR" /bin/bash "$REPO_DIR/scripts/deploy.sh"
