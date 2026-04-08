#!/usr/bin/env bash
set -euo pipefail

./scripts/validate_env.sh

docker compose -f docker/docker-compose.yml --env-file docker/.env up -d --build

echo "Deployment complete."
echo "Health: http://localhost:8080/health"
