# IAM and Least Privilege Notes (AWS-oriented)

## Principle

Grant only permissions required for deployment and runtime operations.

## Example Role Separation

1. **CI deployment role**
   - Can pull/push container image to registry.
   - Can trigger deployment target updates.
   - Cannot read application secrets directly unless required.

2. **Runtime host role**
   - Can read only required secrets/parameters.
   - Can write logs/metrics.
   - Cannot perform unrelated infrastructure changes.

3. **Human admin users**
   - Use MFA + short-lived credentials.
   - Separate read-only observability access from write-level deploy rights.
