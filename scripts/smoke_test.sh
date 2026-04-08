#!/usr/bin/env bash
set -euo pipefail

BASE_URL="http://localhost:8080"
API_KEY=$(rg '^APP_API_KEY=' docker/.env | awk -F'=' '{print $2}')

echo "Running smoke tests against ${BASE_URL}"

curl -fsS "${BASE_URL}/health" >/dev/null
curl -fsS "${BASE_URL}/status" >/dev/null

curl -fsS -X POST "${BASE_URL}/api/tasks" \
  -H "Content-Type: application/json" \
  -H "x-api-key: ${API_KEY}" \
  -d '{"title":"smoke-test-task"}' >/dev/null

echo "[OK] Smoke tests passed."
