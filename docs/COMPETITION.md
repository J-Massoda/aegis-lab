# Research and commercial positioning

Reviewed 30 November 2026 from primary vendor documentation. These are published capability descriptions, not independently validated effectiveness or a complete competitive inventory. Product capabilities change. No claim that Aegis is unique, superior, certified or cheaper is substantiated.

| System | Relevant documented scope | What to study | Aegis hypothesis / overlap |
|---|---|---|---|
| [Cisco AI Defense](https://www.cisco.com/c/en/us/products/collateral/security/ai-defense/ai-defense-ds.html) | Visibility, model validation, runtime protection and AI supply-chain concerns | Enterprise asset-to-validation-to-runtime lifecycle | Substantial overlap; explore an approachable agency/client workflow rather than pretending enterprise controls are missing |
| [Cloudflare AI Gateway](https://developers.cloudflare.com/ai-gateway/features/guardrails/) | Cross-provider model traffic guardrails, logs, content/injection categories | Routing, flag/block semantics, streaming/endpoint limitations | Tool-business permission and reviewer evidence are our focus; gateway could be infrastructure |
| [Amazon Bedrock Guardrails](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-independent-api.html) | ApplyGuardrail independently assesses content | Separate content assessment from model inference | Content verdicts do not replace authenticated business authorisation; possible component |
| [Open Policy Agent](https://www.openpolicyagent.org/docs/agent-tool-calling) | Policy decision service for structured tool calls; harness enforces | Policy semantics, portable bundles, testing | Potential underlying PDP, not a replacement for a product’s harness, workflows and operations |
| [Promptfoo](https://www.promptfoo.dev/docs/red-team/quickstart/) | Adversarial testing, evaluations and broader protection tooling | Adaptive tests, regression depth, findings lifecycle | Major overlap in assurance; local Aegis fixtures are much narrower, not a superior red-team tool |
| [Langfuse](https://langfuse.com/docs/evaluation/overview) | Traces, datasets and evaluations | Trace-to-dataset investigation and quality workflows | Complement/alternative for observability; Aegis explores action permissions and review explanations |

## Proposed selling point to validate

A provider-independent, understandable workflow for agencies and application teams that connects business action authority, reviewer decisions, incidents, tested remediation and customer-readable evidence. Customers keep an independently enforced permission boundary; AI assists investigation without becoming the authority that can rewrite its own restrictions.

Proof required: faster setup, fewer successful unauthorised actions under a defined baseline, acceptable legitimate task completion and false blocks, less reviewer work, and a price that customers actually accept. None is established by a polished demonstration.

## Study work

1. Reproduce a permitted workflow using existing safeguards and one relevant alternative.
2. Compare setup steps, decision explanation, evidence navigation and review work on the same task.
3. Record feature overlap, documented limitations, operating dependencies and price assumptions separately.
4. Interview buyer/reviewer/engineer roles about a recent incident and a budgeted decision.
5. Avoid unverified “no competitor does this” claims. Use existing components when they reduce risk or engineering cost.
