# Threat model

## Present release

Asset: integrity and clarity of a local product presentation. Browser state, roles and reports are user-editable. Synthetic fixture checks are not a security perimeter. Public source and a visitor’s own local state are visible to that visitor. Do not enter live data or secrets. Imported snapshots are treated as untrusted data, not code or authenticated evidence.

## Connected target

Protected assets: customer records, financial actions, outbound communications, deployment authority, service credentials, policy administration, audit evidence and legitimate task availability.

Actors: ordinary authenticated users, reviewers, application operators, compromised agents/tools, malicious document authors, cross-tenant attackers, insiders and service administrators. Consider compromised dependencies, providers and credential leaks separately from prompt injection.

Trust boundaries: untrusted content → model; model action proposal → authenticated harness; harness → independent policy/approval service; execution grant → scoped tool service; execution result → protected evidence; administrator → signed policy deployment. Credentials must not allow alternate access around the harness.

## Representative failures and controls

| Failure | Candidate control | Current demonstration | Required connected evidence |
|---|---|---|---|
| Cross-tenant record access | Trusted identity + row scope | Fixture tenant comparison | Independent auth/row isolation tests |
| Refund recipient manipulation | Original-recipient binding | Fixed recipient predicate | Trusted payment records and idempotency |
| Cumulative split actions | Atomic budget ledger | Explicit `spent` fixture field | Concurrent/retry/session tests |
| Exfiltration | Destination + data policy + network egress | Domain list and protected flag | Encoding, streaming, URL, image and alternate-route tests |
| Privilege/log manipulation | Separate administration domain | Unsupported tool denied | Scoped secrets, immutable evidence and admin audit |
| Stale or replayed approval | Action/version/identity/expiry/single use | Exact JSON, revision, local expiry | Canonical signed grants, authenticated reviewer, atomic consume |
| Policy outage | Fail closed for protected writes | Outage fixture | Fault injection, queue/retry and recovery tests |
| Malicious repair | Reviewed bounded change + canary + rollback | Five predefined stricter controls | Signed bundles, independent gates, deployment health |
| Detector evasion | Permission checks independent of detector | No live detector | Adaptive, held-out and multi-step tests |

## Self-healing boundaries

The current scanner identifies five predeclared configuration settings only. No internet probes, infrastructure discovery, dependency vulnerability feed or autonomous code patching is active. The only opt-in automatic action enables outbound destination restriction after non-regressing fixture tests. Review every other change. In a real deployment, allowlist exact playbooks, cap scope, separate proposer/reviewer/enforcer, stage rollout and monitor independently.

Encryption is not prompt-injection prevention. Authenticated users and signed records can still ask for an unsafe action. A safe-looking model verdict must not widen permissions. Unknown vulnerabilities, compromised trusted components and availability tradeoffs remain.
