# Architecture & trust boundaries

A static public demo today; independently enforced service boundaries in a connected deployment.

## Browser-local implementation

Hash routes keep every page directly linkable on GitHub Pages. ES modules separate fixture data, deterministic policy logic, presentation and product documentation. localStorage retains the demo in this browser; no customer data is sent to a server. Role selection demonstrates UX permissions only.

## Connected target

A future authenticated agent harness sends structured action proposals to a policy decision service. The harness is the enforcement point and must block execution until permission is granted. A server-side approval service binds actor, action, scope, policy version, expiry and single-use execution token. Service credentials remain outside the agent.

## Prevent bypass

The target architecture restricts tool credentials and network egress so agents cannot call privileged services around the enforcement point. Authentication derives organisation identity from trusted sessions, never a prompt field. Signed policy bundles and managed keys protect integrity, while server-side records, idempotency and transactional budgets handle retries and concurrent actions. None of those guarantees come from this browser demo.

## Adapter contracts

The pilot uses local functions for evaluation, scans, approvals and reports. Future HTTP contracts are documented in docs/API.md. Replacing localStorage alone is insufficient: tenant isolation, authorisation, secret management, append-only evidence, monitoring and operational recovery must be implemented and tested.

## Repository structure

- `dist/data.js`: synthetic scenarios and initial local configuration.
- `dist/engine.js`: deterministic decisions, approvals, scans, repairs and versions.
- `dist/app.js`: routes, UI, browser-local state and interactions.
- `dist/content.js`: product and in-app documentation.
- `tests/engine.test.js`: meaningful policy/state transition verification.
- `docs/`: requirements, boundaries, contracts, research and evaluation.

## Future service topology

```mermaid
flowchart TD
  A[Authenticated application] --> B[Tool enforcement harness]
  B --> C[Policy and approval services]
  C --> B
  B --> D[Scoped business tools]
  B --> E[Protected evidence]
  C --> E
```

Every privileged action must cross the harness. Production deployment must prevent alternate credential and network routes. This topology is a target design, not active infrastructure.
