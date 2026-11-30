# Validation record — v0.1.0

30 November 2026. This records development checks, not an independent security assessment.

- `npm run check`: ES module syntax checks passed.
- `npm test`: 12 Node tests passed, covering initial measured gaps, both repairs and legitimate utility, stale proposals, exact/expired/single-use/role-scoped approvals, action tampering, policy invalidation, scope and recipient denial, malformed values, rejected invalid policies, rollback exposure, provider label equivalence and malformed snapshot rejection.
- Browser checks: product home and overview rendered; local repair preview showed 10/12 → 11/12 with zero fixture regressions, application created v2 and invalidated older pending approvals; local €280 refund approval became Approved and changed the linked event execution status.
- Browser route rendering: applications, agents, providers, tools, policies, activity, data, incidents, testing, changes, reports, threats, workspaces, settings, research, pilot and self-healing documentation rendered with expected page headings.
- Visual checks: desktop dashboard, plus 390 px embedded viewport for public home and workspace; mobile navigation opened. Review caught and corrected header CTA contrast and mobile menu close affordance. Reduced-motion and print styles included.
- Additional browser checks: a local application record was created successfully; activity filtering returned the expected exfiltration records; public mobile navigation exposed its links; the workspace mobile menu opened and closed using its dedicated controls.
- No live model, external vulnerability scanning, real tool actions, load/performance benchmark or independent penetration test was performed. No production latency, cost or customer risk reduction claim follows from these checks.

GitHub CI passed initial syntax/unit checks. Initial Pages creation failed because the integration could not enable the repository Pages setting. Publication status must be verified independently of a code commit.
