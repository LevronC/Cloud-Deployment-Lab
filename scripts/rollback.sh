#!/usr/bin/env bash
set -euo pipefail

echo "Stopping current deployment..."
docker compose -f docker/docker-compose.yml down

echo "Rollback simulation:"
echo "1) Checkout previous known-good commit"
echo "2) Re-run ./scripts/deploy_local.sh"
echo "3) Verify with ./scripts/smoke_test.sh"
