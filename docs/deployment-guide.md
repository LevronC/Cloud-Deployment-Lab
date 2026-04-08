# Deployment Guide

## Local Simulation

1. Copy environment template:
   - `cp docker/.env.example docker/.env`
2. Update `APP_API_KEY` with a strong value.
3. Deploy stack:
   - `./scripts/deploy_local.sh`
4. Validate service:
   - `./scripts/smoke_test.sh`

## Cloud-Oriented Steps (AWS example)

1. Provision VM (EC2) in private subnet or tightly scoped public subnet.
2. Restrict inbound traffic (allow only 80/443 from internet, SSH from trusted admin IP).
3. Install Docker and Docker Compose plugin.
4. Pull repository and configure `docker/.env` on host.
5. Run `./scripts/deploy_local.sh`.
6. Add HTTPS (ALB + ACM or Nginx + Let's Encrypt).
7. Ship logs to CloudWatch and configure alerts.
