#!/usr/bin/env bash

cd "$(dirname "$0")/.." || exit 1

rm -rf node_modules .turbo apps/*/{node_modules,dist,.angular,.turbo,.wrangler} packages/*/{node_modules,.turbo}

echo "Cleanup completed successfully!"
