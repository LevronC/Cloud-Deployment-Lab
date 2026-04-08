# Logging Strategy

- Application logs are emitted to stdout via morgan (combined format).
- Container logs should be collected by platform tooling (e.g., CloudWatch, Azure Monitor, GCP Logging).
- Avoid logging secrets or full authentication headers.
- Recommended baseline alerts:
  - health check failures
  - repeated 401/403 spikes
  - unexpected 5xx error increases
