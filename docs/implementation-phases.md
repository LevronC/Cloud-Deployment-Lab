# Detailed Implementation Phases

This document breaks the Cloud Deployment Lab into practical phases that mirror a real delivery lifecycle. Each phase includes objective, tasks, outputs, validation, and interview talking points.

---

## Phase 0 - Planning and Scope Definition

### Objective
Define a realistic, internship-level cloud deployment problem and choose a stack that demonstrates deployability, security awareness, and operational ownership.

### Tasks
1. Define project goal and constraints:
   - Build a small app that can be deployed and secured.
   - Ensure reproducibility and clear documentation.
   - Avoid overclaiming enterprise-grade controls.
2. Select stack:
   - Node.js + TypeScript + Express for practical backend implementation.
   - Docker for packaging consistency.
   - Nginx as reverse proxy to model production traffic handling.
   - GitHub Actions for CI validation.
3. Define success criteria:
   - App runs in containers.
   - Health/status endpoints available.
   - Protected write operations.
   - Security checklist and rollback notes documented.

### Outputs
- Scope statement in `README.md`
- Initial architecture intent in `docs/architecture.md`

### Validation
- Confirm all mandatory requirements are traceable to planned deliverables.

### Interview Talking Point
"I started by narrowing scope to one complete deployment flow rather than building many disconnected features."

---

## Phase 1 - Application Baseline

### Objective
Create a small but realistic application that can be deployed and tested.

### Tasks
1. Initialize TypeScript API project under `app/`.
2. Implement endpoints:
   - `GET /health` for liveness checks.
   - `GET /status` for deployment visibility.
   - `GET /api/tasks` for sample functionality.
   - Protected mutating routes for task create/update.
3. Add middleware:
   - JSON parsing
   - HTTP logging
   - security headers (helmet)
4. Add environment loader and startup configuration.

### Outputs
- `app/src/server.ts`
- `app/src/app.ts`
- `app/src/routes/*`
- `app/src/middleware/auth.ts`
- `app/src/config/env.ts`

### Validation
- API starts successfully with required environment variables.
- Health endpoint returns HTTP 200.

### Interview Talking Point
"I intentionally included both public monitoring routes and protected write routes to show access-control boundaries."

---

## Phase 2 - Security Foundations

### Objective
Demonstrate practical, right-sized security controls suitable for entry-level cloud/system roles.

### Tasks
1. Enforce secret-driven configuration:
   - No credentials in source code.
   - Validate required env vars on startup.
2. Implement access control:
   - Require `x-api-key` for mutating endpoints.
3. Apply secure defaults:
   - Helmet for application-layer protections.
   - Security headers in Nginx proxy.
4. Document risk posture and mitigation limits.

### Outputs
- `.env`-driven config model (`docker/.env.example`)
- API key middleware
- `docs/security-checklist.md`

### Validation
- Unauthorized writes return `401`.
- Authorized writes succeed with valid key.
- Repo contains no real secret values.

### Interview Talking Point
"I focused on fundamentals: no hardcoded secrets, least exposure, and explicit auth checks on state-changing routes."

---

## Phase 3 - Containerization and Packaging

### Objective
Package the app consistently for local and cloud-like deployment.

### Tasks
1. Create production-ready `Dockerfile`:
   - install deps
   - build TypeScript
   - run minimal runtime image
   - define healthcheck
2. Create multi-service deployment using Compose:
   - app service
   - Nginx reverse proxy service
3. Ensure app is only internally exposed in the Docker network.

### Outputs
- `app/Dockerfile`
- `docker/docker-compose.yml`
- `docker/nginx/default.conf`

### Validation
- `docker compose up -d --build` starts both services.
- `http://localhost:8080/health` is reachable.
- App container port is not directly published.

### Interview Talking Point
"Compose let me model a real two-tier deployment boundary instead of exposing the app directly."

---

## Phase 4 - Deployment Automation and Reliability

### Objective
Add repeatable operational workflows so deployment is not manual guesswork.

### Tasks
1. Write deployment helper script:
   - validate env file
   - build and start stack
2. Add smoke test script:
   - verify health/status endpoints
   - test protected API operation
3. Add rollback guide script:
   - stop current stack
   - outline known-good redeploy flow
4. Define restart strategy and logging behavior.

### Outputs
- `scripts/deploy_local.sh`
- `scripts/validate_env.sh`
- `scripts/smoke_test.sh`
- `scripts/rollback.sh`
- `config/logging.md`
- `docs/operations-runbook.md`

### Validation
- Smoke tests pass after deployment.
- Restart policy is configured in Compose.
- Logs are visible via container log commands.

### Interview Talking Point
"I treated operations as part of development by adding deploy, test, and rollback routines."

---

## Phase 5 - Quality Gates (Testing + CI)

### Objective
Show delivery discipline by enforcing checks before deployment changes are accepted.

### Tasks
1. Add application tests:
   - health endpoint behavior
   - auth enforcement
   - authorized mutation path
2. Add linting for TypeScript code quality.
3. Configure CI workflow:
   - install dependencies
   - lint
   - run tests
   - build app
   - simulate Docker image build

### Outputs
- `app/src/tests/app.test.ts`
- `app/.eslintrc.cjs`
- `.github/workflows/ci.yml`

### Validation
- Local `npm run lint && npm test && npm run build` passes.
- CI executes equivalent checks in pipeline.

### Interview Talking Point
"I added CI gates so deployment artifacts are built only after code-quality checks pass."

---

## Phase 6 - Cloud Readiness Documentation

### Objective
Bridge local simulation to real cloud deployment design without pretending a full production rollout occurred.

### Tasks
1. Document cloud-target deployment flow (AWS-oriented):
   - host provisioning
   - firewall/security group controls
   - env configuration
   - TLS direction
2. Document IAM least privilege model:
   - CI deploy role
   - runtime role
   - human admin access separation
3. Clarify what is implemented vs what is guidance.

### Outputs
- `docs/deployment-guide.md`
- `docs/cloud-deployment-simulation.md`
- `docs/iam-least-privilege-notes.md`

### Validation
- Reader can follow steps to perform deployment simulation.
- Security responsibilities are explicit and role-based.

### Interview Talking Point
"I documented cloud controls in a way that is realistic for junior engineers: clear boundaries and no inflated claims."

---

## Phase 7 - Portfolio Framing and Presentation

### Objective
Package technical work so recruiters and hiring managers can quickly evaluate capability.

### Tasks
1. Build strong README structure:
   - architecture
   - setup and deployment steps
   - security and reliability practices
   - future improvements
2. Add resume bullets and short portfolio summary.
3. Ensure repository is clean and understandable.

### Outputs
- `README.md` with portfolio framing sections

### Validation
- A reviewer can understand project value in under 5 minutes.
- Resume bullets map directly to implemented artifacts.

### Interview Talking Point
"I treated documentation as an engineering deliverable, not an afterthought."

---

## Phase 8 - Optional Productionization Extensions

### Objective
Outline realistic next iterations for stronger cloud/DevOps/security depth.

### Candidate Enhancements
1. Replace API key with JWT/OIDC authentication.
2. Add persistent datastore (PostgreSQL) and migration strategy.
3. Add Terraform for reproducible cloud infrastructure.
4. Add TLS automation and domain routing.
5. Add centralized observability dashboards and alert thresholds.
6. Add autoscaling and high-availability topology.

### Validation
- Each enhancement tied to measurable operational or security outcomes.

### Interview Talking Point
"I can explain exactly what I built now and what I’d prioritize next for production readiness."

---

## Suggested Execution Timeline (Flexible)

- **Day 1:** Phases 0-2 (scope, app baseline, security foundations)
- **Day 2:** Phases 3-4 (containerization, automation, reliability)
- **Day 3:** Phases 5-7 (tests, CI, docs, portfolio polish)
- **Day 4+ (optional):** Phase 8 enhancements

---

## Definition of Done (Project-Level)

- [x] Working sample application with health/status and protected writes
- [x] Dockerized deployment with reverse proxy
- [x] Environment configuration template and validation
- [x] Security checklist and least-privilege notes
- [x] Deployment, smoke test, and rollback scripts
- [x] CI workflow for lint/test/build/image simulation
- [x] Professional documentation and portfolio framing
