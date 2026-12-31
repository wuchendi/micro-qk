#!/usr/bin/env bash
# Install or upgrade the @cdlab appshell (https://github.com/wuchendi/appshell)
# into apps/base/src/shell. Do not edit that directory by hand.
#
#   bash ./scripts/appshell-sync.sh                      # default items
#   bash ./scripts/appshell-sync.sh @cdlab/shell-menus   # specific items
#
# shadcn replaces every file it ships, components in packages/ui included, so
# review the diff afterwards.
set -euo pipefail

cd "$(dirname "$0")/../apps/base"

ITEMS=("$@")
[ ${#ITEMS[@]} -eq 0 ] && ITEMS=(@cdlab/shell-router-tanstack @cdlab/shell-layout @cdlab/shell-search)

bunx --bun shadcn@latest add "${ITEMS[@]}" --overwrite --yes

# shadcn reindents globals.css.
cd ../..
bunx biome format --write packages/ui/src/styles/globals.css
