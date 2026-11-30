# Product requirements and scope

## Problem

Teams need to connect AI to business tools while retaining control over records, recipients, spending and production changes. Security decisions are often hard to explain to reviewers and clients. The product hypothesis links permissions and human review to incident investigation, tested repair and usable evidence.

## Audience

Primary: software teams and agencies deploying AI workflows for customers. Secondary research audience: operations leads and security reviewers. Global scope, with Deux Rives Web as the registered French business context. Not dependent on every model laboratory joining a central authority.

## Experience requirements

Bright, calm and responsive interface; meaningful states and outcomes; plain-language reasons; visible metric definitions and sample sizes; direct links; keyboard-operable controls; mobile navigation; reduced-motion support; no fake connections, customers or industry statistics.

Public surfaces: home, platform, solutions, how it works, security/evidence/limitations, research, documentation, pilot programme/questionnaire, roadmap/changelog, article, company/contact and demo terms.

Console surfaces: overview, applications, agents, providers, tools, policies, activity, approvals, sensitive data, incidents, testing, continuous assurance, changes, reports, threat library, workspaces/access and settings. Details use dialogs or linked pages.

## Acceptance for v0.1

- All routes render and controls have explicit effects, setup walkthroughs or documented prerequisites.
- Seeded 12-case suite starts at 10 expected decisions. Fixing two known gaps yields 12 expected decisions without claiming universal security.
- Exact action/version/expiry approval checks, stale-candidate rejection, invalid policy rejection, history and rollback-as-new-version.
- Activity/incident/filter states are navigable; exported evidence includes scope and current data.
- Local snapshots, reload, reset, questionnaire draft/export and role walkthroughs behave honestly.
- All current versus planned capabilities documented. No customer secrets, backend or external model calls.

## Explicitly deferred enforcement

Live gateways, provider APIs, authentication, multi-tenant storage, signed grants, atomic spend/idempotency, external scanning, code patches, policy exception engine, dependency feeds, protected audit storage, billing and compliance attestations. These are release gates, not production functions hidden behind demo buttons.
