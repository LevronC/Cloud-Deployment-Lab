# Architecture Overview

## Components

1. **Client** sends requests to a single public endpoint.
2. **Nginx reverse proxy** terminates inbound HTTP and forwards requests to the app container.
3. **OpsBoard API (Node.js + Express)** processes routes:
   - `GET /health` for liveness
   - `GET /status` for deployment visibility
   - `/api/tasks` for sample workload (write access protected by API key)

## Network Design

- Public exposure: Nginx only.
- App service is internal to Docker network (`app_net`) and not published directly.
- In a cloud deployment, equivalent controls map to security groups/firewall rules.

## Security Controls in Scope

- API key required for write operations.
- Secrets loaded from environment variables.
- Secure headers at proxy and app layer.
- Minimal exposed surface area.

## Text Diagram

Client -> Nginx (port 80/8080) -> OpsBoard API (internal 3000)
