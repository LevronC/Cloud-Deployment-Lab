# Security Checklist

## Secrets and Config

- [x] No hardcoded credentials in code
- [x] `.env.example` provided with placeholders only
- [x] Runtime secrets expected via environment variables
- [x] `.gitignore` excludes real `.env` files

## Access Control

- [x] Write routes require API key (`x-api-key`)
- [x] Read-only health/status endpoints remain unauthenticated for monitoring
- [ ] Replace API key with stronger auth (OIDC/JWT) for production

## Network Exposure

- [x] Only reverse proxy is externally exposed
- [x] App container remains internal to network
- [ ] Enforce HTTPS in production
- [ ] Restrict admin access by IP/VPN

## Operational Security

- [x] Security headers set at proxy and app layer
- [x] Logs avoid intentional secret output
- [ ] Add centralized log retention + alerting
- [ ] Add automated dependency vulnerability scanning

## Risk Awareness

- API keys can be leaked if mishandled; rotate regularly.
- Single-host deployment is a SPOF; add multi-instance strategy for production.
