#!/usr/bin/env bash
# Pull the latest main branch, build the site, and publish it to the nginx dist directory.
# Layout on the server:
#   <blog>/repo   git clone of this project
#   <blog>/dist   files served by nginx
#
# Usage:
#   bash scripts/deploy.sh
#   bash scripts/deploy.sh --if-changed

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_DIR="${REPO_DIR:-$(cd "$SCRIPT_DIR/.." && pwd)}"
SITE_DIR="${SITE_DIR:-$(dirname "$REPO_DIR")/dist}"
BRANCH="${BRANCH:-main}"
LOCK_DIR="${LOCK_DIR:-/tmp/submara-deploy.lock}"
STAMP_FILE="${STAMP_FILE:-$SITE_DIR/.deploy-sha}"
IF_CHANGED=0

if [[ "${1:-}" == "--if-changed" ]]; then
	IF_CHANGED=1
fi

log() {
	printf '[%s] %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$*"
}

if ! mkdir "$LOCK_DIR" 2>/dev/null; then
	log "another deploy is running, skip"
	exit 0
fi
trap 'rmdir "$LOCK_DIR"' EXIT

need() {
	if ! command -v "$1" >/dev/null 2>&1; then
		log "missing command: $1"
		exit 1
	fi
}

use_node_22() {
	export PATH="$HOME/.local/node22/bin:/usr/local/bin:/usr/bin:/bin:$PATH"
	export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
	if [[ -s "$NVM_DIR/nvm.sh" ]]; then
		# nvm is required on this server because the system Node is 18.
		# shellcheck disable=SC1091
		. "$NVM_DIR/nvm.sh"
		nvm use 22 >/dev/null || true
	fi

	local candidate
	for candidate in \
		"$HOME/.nvm/versions/node"/v22*/bin \
		"$HOME/.local/node22/bin" \
		/usr/local/node22/bin \
		/usr/local/bin
	do
		if [[ -x "$candidate/node" && -x "$candidate/npm" ]]; then
			export PATH="$candidate:$PATH"
			break
		fi
	done
}

use_node_22

need git
need npm
need rsync
need node

if [[ ! -d "$REPO_DIR/.git" ]]; then
	log "not a git repo: $REPO_DIR"
	exit 1
fi

cd "$REPO_DIR"

# Allow root to update a repo owned by another user.
git config --global --get-all safe.directory | grep -Fx "$REPO_DIR" >/dev/null 2>&1 \
	|| git config --global --add safe.directory "$REPO_DIR"

log "fetch origin/$BRANCH"
git fetch origin "$BRANCH"

LOCAL_SHA="$(git rev-parse HEAD)"
REMOTE_SHA="$(git rev-parse "origin/$BRANCH")"

DEPLOYED_SHA=""
if [[ -f "$STAMP_FILE" ]]; then
	DEPLOYED_SHA="$(tr -d '[:space:]' < "$STAMP_FILE")"
fi

if [[ "$IF_CHANGED" -eq 1 && "$REMOTE_SHA" == "$DEPLOYED_SHA" && -f "$SITE_DIR/index.html" ]]; then
	exit 0
fi

log "update $LOCAL_SHA -> $REMOTE_SHA"
git checkout "$BRANCH"
git reset --hard "origin/$BRANCH"

NODE_MAJOR="$(node -p "process.versions.node.split('.')[0]" 2>/dev/null || echo 0)"
if [[ "$NODE_MAJOR" -lt 22 ]]; then
	log "Node.js >= 22.12 is required, current: $(node -v 2>/dev/null || echo missing)"
	exit 1
fi

log "install dependencies"
npm ci

log "build"
npm run build

if [[ ! -f "$REPO_DIR/dist/index.html" ]]; then
	log "build did not produce dist/index.html"
	exit 1
fi

mkdir -p "$SITE_DIR"
log "publish to $SITE_DIR"
rsync -a --delete "$REPO_DIR/dist/" "$SITE_DIR/"
git rev-parse HEAD > "$STAMP_FILE"

log "done $(git rev-parse --short HEAD)"
