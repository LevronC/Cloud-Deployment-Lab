# Cloud Deployment Lab - OpsBoard API

A portfolio-quality cloud deployment lab that simulates deploying and securing a realistic application from local development to a cloud-ready environment.

## Project Overview

This project demonstrates how to package, deploy, secure, and operate a small web application responsibly. It is intentionally scoped for internship and entry-level roles while showing practical engineering discipline.

### Why this matters for software and cloud roles

- Shows end-to-end deployment ownership, not just coding.
- Demonstrates security-conscious defaults and configuration hygiene.
- Reflects DevOps practices: reproducibility, validation, and CI checks.
- Communicates operational reliability mindset through health checks, logging, and rollback procedures.

## Chosen Stack and Rationale

- **Application:** Node.js + TypeScript + Express
  - Widely used in production systems and easy to reason about in interviews.
- **Packaging:** Docker
  - Provides consistent runtime behavior across developer and cloud environments.
- **Orchestration (local simulation):** Docker Compose
  - Reproduces multi-service deployment (app + reverse proxy).
- **Reverse proxy:** Nginx
  - Simulates practical network boundaries and hardened request handling.
- **CI:** GitHub Actions
  - Adds automated linting, tests, build checks, and container build simulation.

## Architecture Overview

Text diagram:

`Client -> Nginx (public entrypoint) -> OpsBoard API (internal network)`

- Nginx is the only exposed service.
- App container is internal-only and serves:
  - `GET /health` for liveness
  - `GET /status` for deployment visibility
  - `/api/tasks` endpoints for sample application operations
- Protected write routes require `x-api-key`.

See `docs/architecture.md` for details.

## Repository Structure

- `app/` - TypeScript API source, tests, Dockerfile
- `docker/` - Compose stack, reverse proxy config, `.env.example`
- `scripts/` - deployment, validation, smoke tests, rollback helper
- `docs/` - architecture, security checklist, operations and cloud notes
- `.github/workflows/` - CI pipeline simulation
- `config/` - example app config and logging notes

## Detailed Phased Implementation

For a step-by-step implementation roadmap with objectives, tasks, outputs, validation criteria, and interview talking points, see `docs/implementation-phases.md`.

## Setup Instructions

### Prerequisites

- Node.js 20+
- npm
- Docker + Docker Compose plugin

### Install dependencies for local dev

```bash
cd app
npm install
```

## Local Deployment Instructions

1. Create environment file:

```bash
cp docker/.env.example docker/.env
```

2. Edit `docker/.env` and set a strong `APP_API_KEY`.

3. Deploy:

```bash
./scripts/deploy_local.sh
```

4. Validate:

```bash
./scripts/smoke_test.sh
```

5. Check endpoints:
- `http://localhost:8080/health`
- `http://localhost:8080/status`

## Simulated Cloud Deployment Steps (AWS-oriented)

1. Provision a Linux VM (EC2) with restricted security groups.
2. Install Docker and Docker Compose.
3. Clone repository and create `docker/.env` on host.
4. Run `./scripts/deploy_local.sh`.
5. Add HTTPS with ALB/ACM or Nginx + Let's Encrypt.
6. Configure log shipping and monitoring alerts.

See `docs/deployment-guide.md` and `docs/cloud-deployment-simulation.md`.

## Security Considerations

Implemented:
- API key protection on mutating routes
- Secret handling via environment variables
- Reverse proxy boundary with internal app networking
- Security headers at proxy and app layer
- Checklist-driven security review

Documented next steps:
- HTTPS enforcement
- stronger auth (JWT/OIDC)
- centralized logging and alerting
- vulnerability scanning and patch cadence

See `docs/security-checklist.md`.

## Operational Reliability Notes

- Docker health checks and `/health` endpoint
- restart policy (`unless-stopped`) in Compose
- smoke tests for post-deploy validation
- rollback runbook and script (`scripts/rollback.sh`)
- container-native logging strategy in `config/logging.md`

## Implemented vs Documented

Implemented in this repo:
- working sample API and tests
- Dockerfile + Compose deployment stack
- reverse proxy setup
- scripts for deploy, validation, and smoke tests
- CI workflow for lint/test/build and Docker build simulation

Documented for real cloud productionization:
- IAM least privilege role strategy
- network/firewall hardening details
- HTTPS/TLS configuration options
- autoscaling and HA direction

## Future Cloud Improvements

- Add managed database and migrate from in-memory task storage.
- Add OIDC/JWT auth and role-based authorization.
- Introduce Terraform for infrastructure as code (VPC, compute, security groups, IAM).
- Add autoscaling and multi-instance deployment behind load balancer.
- Add observability stack (metrics, alerts, dashboards, distributed tracing).

## Deployment Checklist

- [ ] `.env` created from template
- [ ] strong `APP_API_KEY` configured
- [ ] local deploy completed
- [ ] smoke tests passed
- [ ] security checklist reviewed
- [ ] rollback procedure validated

## Resume Bullets

- Built and containerized a TypeScript/Express API with Docker, Nginx reverse proxy, environment-based secrets, and protected write endpoints to demonstrate secure deployment fundamentals.
- Designed a reproducible deployment workflow with Bash automation, smoke testing, and rollback runbook to reflect operational ownership and reliability practices.
- Implemented CI validation (lint, tests, build, and container build simulation) using GitHub Actions to enforce deployment quality gates.

## Portfolio Summary

This project demonstrates practical cloud and DevOps readiness by taking a small but real application through packaging, secure configuration, deployment simulation, validation, and operations documentation. It highlights an engineering approach that balances shipping features with responsible security controls, reproducibility, and maintainable deployment practices.

## Disclaimer

This lab is intentionally scoped as a professional learning and portfolio project. It demonstrates strong fundamentals but is not represented as enterprise-grade production security.
