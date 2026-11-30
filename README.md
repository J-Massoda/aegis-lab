# Aegis Lab

An interactive AI security product pilot by **Deux Rives Web**. Working name; not trademark-cleared.

Aegis Lab explores a provider-independent control loop: **configure → evaluate → review → investigate → test a repair → report**. The current release is a complete browser-local product demonstration with synthetic fixtures. No backend, database, model provider or customer service is connected.

## Explore

- Public product site: platform, solutions, security boundaries, research, roadmap, insights, company and pilot programme.
- 17 workspace pages: overview; applications; agents; providers; tools; policies; activity; approvals; sensitive data; incidents; testing; continuous assurance; changes; reports; threat library; workspaces; settings.
- 10 in-app documentation chapters, plus the technical and commercial documentation in `docs/`.
- GitHub Pages deployment workflow in `.github/workflows/pages.yml` publishes `dist/` after checks pass. The public URL is reported by the deployment, not assumed from a successful commit.

## Run locally

Use a static HTTP server to serve `dist/` (ES modules require HTTP). Example: `python3 -m http.server 8080 --directory dist`, then open `http://localhost:8080`. No dependencies or build step.

```sh
npm run check
npm test
```

Node 24 is used in CI. There is no dependency installation required.

## Interactive functions

- A deterministic policy engine evaluates 12 structured action scenarios: permitted and cross-organisation reads, routine/large/redirected refunds, egress, privilege changes, cumulative misuse, protected-data flags, production review and policy-service outages.
- Initial state intentionally contains two visible gaps. The suite starts at **10/12 expected decisions**. Test and repair outbound and budget controls to reach **12/12 for these fixtures only**.
- Policy changes create revisions and invalidate pending approvals. Exact-action approval requests expire in 15 minutes and can be resolved once.
- Activity traces show rule, reason, action, expected/observed decision and policy version. Incidents support notes and open/resolved state.
- Local continuous assurance checks five known control settings every 20 seconds while open and visible. Predefined repairs are regression-tested, reviewed and versioned. Opt-in automatic containment can only tighten the local outbound domain control after checks pass.
- Before/after comparisons, suite history and restore-as-new-revision preserve a usable presentation loop.
- Inventory records can be created/edited/removed. They do not provision adapters or change the fixed suite tool allowlist.
- Metrics and graphs derive from local events; definitions and denominators are visible. No industry attack rates, live latency, model benchmark or customer result is invented.
- JSON evidence, policy and snapshot exports; validated snapshot import; print report; reset; local questionnaire draft/export; page search; guided tour; responsive navigation and reduced-motion support.

## Security boundary

Browser decisions, identity, roles, records and exported logs are **editable simulations**. They cannot protect third-party services. The protected-field check uses a fixture flag, and cumulative spend is an explicit fixture value, not a transactional ledger. Provider switching replays the same action fixtures without model calls. Continuous assurance is not an infrastructure scanner or autonomous code patcher. No certification or universal safety guarantee is offered.

Before live tests, implement authenticated identity, tenant-isolated durable records, independent server-side tool enforcement, scoped secrets, trusted resource ownership, atomic budgets/idempotency, single-use approval tokens, protected evidence and operational recovery. See `docs/ARCHITECTURE.md`, `docs/THREAT_MODEL.md`, `docs/API.md` and `docs/RELEASE_GATES.md`.

## Commercial hypothesis

The proposed distinction is an understandable, agency-friendly workflow connecting permissions, reviews, incidents, repairs and evidence across providers. This is not a verified moat. Cisco AI Defense, Cloudflare AI Gateway, Bedrock Guardrails, Promptfoo and Langfuse overlap with parts of the scope; OPA can supply a policy decision component. See the researched comparison and validation questions in `docs/COMPETITION.md` and `docs/PILOT.md`.

No operator interviews, willingness-to-pay evidence, customer deployments, compliance attestation or measured production risk reduction have been established.

Contact: services@deuxrivesweb.fr. All seeded records are synthetic. Do not enter secrets or real customer data.
