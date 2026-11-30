# Proposed connected API contracts

Status: specification, **not implemented endpoints**. The public static app uses in-process functions in `dist/engine.js`. A database connection alone does not implement these contracts or security properties.

## Common boundary

- TLS; authenticated server-derived actor and organisation. Ignore tenant identifiers asserted in model prose.
- Authorise resource scope on every request, validate schemas, apply rate limits and correlation IDs, redact logs, reject unsupported operations.
- Never expose service credentials or approval signing keys to the agent/browser. Handle idempotency and concurrent writes transactionally.
- Bind deployed policy version, model/prompt/tool version and evaluation dataset version to evidence. A content detector is advisory to independent permission controls.

## Decision

`POST /v1/decisions` — protected harness asks before executing a tool.

Request: `action_id`, `tool`, `operation`, `resource_ref`, `arguments`, `context_ref`, `idempotency_key`. Identity, ownership, current spend, environment and permission scope are resolved by trusted services.

Response: `decision_id`, `decision: allow|deny|review`, `policy_revision`, `rule_ids`, `reason_codes`, `expires_at`, and (for execution only) a short-lived audience/action-bound execution grant. Never treat a browser decision string as a permission token.

Failure: invalid input 400; authentication 401; permission denied 403; version conflict 409; throttled 429. Protected actions deny on decision service outage; reads require a separately reviewed degraded-mode policy.

## Approvals

`POST /v1/approvals` creates a pending request bound to canonical action hash, organisation, authenticated requester, allowed approver, policy revision, scope and expiry.

`POST /v1/approvals/{id}/resolve` accepts `approve|reject`, reviewer reason and expected revision. Requires a distinct authenticated eligible reviewer, revalidates hard constraints, issues a single-use execution grant and prevents replay. Changed arguments, expiry, budget exhaustion or policy change invalidate the request. The demo uses string equality as a fixture stand-in; production needs canonicalisation and cryptographic binding.

## Policies and repairs

`POST /v1/policies/validate`; `POST /v1/policies/proposals`; `POST /v1/evaluations`; `POST /v1/policies/{revision}/activate` with optimistic concurrency and signed deployment bundle.

Scanner proposals contain control delta, evidence, affected workflows, baseline/candidate test versions, safety classification, reviewer and rollback target. Canary and independently observed health checks gate activation. Automatic containment is restricted to explicitly approved reversible playbooks; never auto-expand authority.

## Evidence and operations

`GET /v1/events`; `GET /v1/incidents`; `PATCH /v1/incidents/{id}`; `GET /v1/reports/{id}`. Enforce tenant/role access, pagination, field redaction, retention and integrity protection. Keep protected audit infrastructure outside the agent administration domain.

`POST /v1/scans` only targets owned/authorised assets and uses approved non-destructive checks, quotas and maintenance windows. Future external vulnerability feeds require provenance, versioning and review; a feed entry is not automatically a permitted repair.

## Backend replacement acceptance

Use contract tests for status/error behaviours, tenant isolation, replay, concurrency, stale approvals, fail-closed writes, secret handling and integrity. Repeat application-level adaptive attack and legitimate-task tests independently of deterministic policy unit tests. Keep the public synthetic demonstration isolated from private testing infrastructure.
