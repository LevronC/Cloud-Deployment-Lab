#!/usr/bin/env bash
set -euo pipefail

ENV_FILE="docker/.env"

if [[ ! -f "$ENV_FILE" ]]; then
  echo "[ERROR] Missing $ENV_FILE. Copy docker/.env.example to docker/.env first."
  exit 1
fi

required_vars=("NODE_ENV" "PORT" "APP_API_KEY")

for key in "${required_vars[@]}"; do
  if ! rg -q "^${key}=" "$ENV_FILE"; then
    echo "[ERROR] Required variable $key missing from $ENV_FILE"
    exit 1
  fi
done

echo "[OK] Environment file validation passed."
