# Operations Runbook

## Health Monitoring

- Liveness endpoint: `GET /health`
- Service status endpoint: `GET /status`
- Container health check defined in Dockerfile

## Common Operations

### Deploy
- `./scripts/deploy_local.sh`

### Validate
- `./scripts/smoke_test.sh`

### View Logs
- `docker compose -f docker/docker-compose.yml logs -f`

### Stop Stack
- `docker compose -f docker/docker-compose.yml down`

## Rollback Procedure

1. Identify last known good commit.
2. Checkout commit.
3. Redeploy with `./scripts/deploy_local.sh`.
4. Verify endpoints and smoke tests.
